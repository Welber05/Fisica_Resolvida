#!/usr/bin/env python3
"""Recupera as discursivas do Kuadro do lote bruto para o acervo.

Lê ~/workspace/kuadro-raw-2489.ts (lote bruto da importação), seleciona as
questões sem alternativas, audita duplicatas contra o acervo atual, baixa as
figuras do cache da fonte, converte LaTeX cru para $...$ (KaTeX), classifica
BNCC e mescla em app/kuadro-physics-questions.ts com status "Discursiva"
(sem gabarito objetivo). Idempotente: rodar de novo substitui o lote.
"""
from __future__ import annotations

import base64
import concurrent.futures
import io
import json
import re
import sys
import unicodedata
import urllib.parse
from collections import Counter, defaultdict
from pathlib import Path

import requests
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
RAW = Path.home() / "workspace" / "kuadro-raw-2489.ts"
TARGET = ROOT / "app" / "kuadro-physics-questions.ts"
DISC_TARGET = ROOT / "app" / "kuadro-discursive-questions.ts"
CACHE = ROOT / ".cache" / "kuadro-physics"
ASSETS = ROOT / "public" / "sources" / "kuadro"


def load_module(name: str, filename: str):
    import importlib.util

    spec = importlib.util.spec_from_file_location(name, ROOT / "scripts" / filename)
    module = importlib.util.module_from_spec(spec)
    sys.modules[name] = module
    spec.loader.exec_module(module)
    return module


imp = load_module("import_kuadro", "import-kuadro-physics.py")
classifier = load_module("classify_questions", "classify-physics-questions.py")
converter = load_module("convert_formulas", "convert-formulas.py")


def load_questions(path: Path) -> list[dict]:
    content = path.read_text(encoding="utf-8")
    match = re.search(r"= (\[.*\]);\s*$", content, re.DOTALL)
    if not match:
        raise SystemExit(f"Lista de questões não encontrada em {path}")
    return json.loads(match.group(1))


def normalized_text(text: str) -> str:
    value = unicodedata.normalize("NFKD", text.casefold())
    value = "".join(c for c in value if not unicodedata.combining(c))
    value = re.sub(r"\([^)]*-\s*\d{4}\)", "", value)
    value = re.sub(r"[^a-z0-9]+", " ", value)
    return " ".join(value.split())


# ---------- conversão de LaTeX cru para $...$ ----------

COMMAND = re.compile(r"\\([a-zA-Z]+|.)", re.DOTALL)
GREEK_TITLE = {
    "gamma": "γ", "beta": "β", "theta": "θ", "Phi": "Φ", "phi": "φ",
    "alpha": "α", "lambda": "λ", "mu": "μ", "omega": "ω", "pi": "π",
    "Delta": "Δ", "Omega": "Ω", "rho": "ρ", "sigma": "σ",
}


def brace_end(text: str, start: int) -> int:
    """Índice logo após o } que fecha o { em start (ou fim do texto)."""
    depth = 0
    for i in range(start, len(text)):
        if text[i] == "{":
            depth += 1
        elif text[i] == "}":
            depth -= 1
            if depth == 0:
                return i + 1
    return len(text)


def command_end(text: str, start: int) -> int:
    match = COMMAND.match(text, start)
    if not match:
        return start + 1
    name, end = match.group(1), match.end()
    if name == " ":
        # "\ m", "\ kg": unidade após espaço escapado
        unit = re.match(r"\s*[A-Za-zµ°][A-Za-z0-9°/]*(\^\{[^}]*\}|\^\d+)?", text[end:])
        return end + (unit.end() if unit else 0)
    if name in ("left", "right"):
        delim = re.match(r"\s*(\\[a-zA-Z]+|.)", text[end:], re.DOTALL)
        end = end + (delim.end() if delim else 0)
        if name == "left":
            right = text.find(r"\right", end)
            if right != -1 and "\n" not in text[end:right]:
                return command_end(text, right)
        return end
    groups = 2 if name in ("frac", "dfrac", "tfrac", "underset", "overset") else 1
    for _ in range(groups):
        probe = end
        while probe < len(text) and text[probe] == " ":
            probe += 1
        if probe < len(text) and text[probe] == "[":
            close = text.find("]", probe)
            if close != -1:
                probe = close + 1
                while probe < len(text) and text[probe] == " ":
                    probe += 1
        if probe < len(text) and text[probe] == "{":
            end = brace_end(text, probe)
        else:
            break
    # sub/sobrescritos colados: \omega_A, \mu_{p}, \overrightarrow{V}_{T}
    while True:
        sub = re.match(r"\s*[_^]\s*(\{[^{}]*\}|[A-Za-z0-9])", text[end:])
        if not sub:
            break
        end += sub.end()
    return end


MATH_TOKEN = re.compile(
    r"\s*(?:\d+(?:[.,]\d+)?(?:\^\{[^}]*\}|\^\d+|_\{[^}]*\}|_[A-Za-z0-9])?"
    r"|[A-Za-z](?:\^\{[^}]*\}|\^\d+|_\{[^}]*\}|_[A-Za-z0-9])?"
    r"|\([^()]*\))"
)
OPERATOR = re.compile(r"\s*(?:=|\+|-|<|>|\\times|\\cdot|\\approx|\\simeq|\\cong|\\le|\\ge|\\ne|/)")


def expand_span(text: str, start: int, end: int) -> tuple[int, int]:
    # direita: cadeias "comando = valor", "valor \times 10^{...} unidade"
    while True:
        op = OPERATOR.match(text, end)
        if not op:
            break
        probe = op.end()
        cmd = COMMAND.match(text, probe) if probe < len(text) and text[probe] == "\\" else None
        tok = MATH_TOKEN.match(text, probe)
        if cmd and cmd.group(1).isalpha():
            end = command_end(text, probe)
        elif tok and tok.end() > probe:
            end = tok.end()
        else:
            break
    # unidade solta após número/comando: "11000 \ kg" já entra pelo comando;
    # "6,0 \cdot 10^6 \ m^2" idem.
    # esquerda: "E = - \frac", "R=r\frac", "m_{H}\simeq", "d = 25,6 \ m"
    before = text[:start]
    left = re.search(
        r"([A-Za-z](?:_\{[^}]*\}|_[A-Za-z0-9])?\s*=\s*-?\s*"
        r"|[A-Za-z](?:_\{[^}]*\}|_[A-Za-z0-9])"
        r"|\d+(?:[.,]\d+)?\s*=\s*-?\s*"
        r"|[A-Za-z]\s*=\s*\d+(?:[.,]\d+)?\s*)$",
        before,
    )
    if left:
        start = left.start(1)
    elif re.search(r"[A-Za-z0-9]$", before) and text[start] == "\\":
        # variável colada no comando: r\frac{L}{A}
        start -= 1
    return start, end


def clean_math(tex: str) -> str:
    tex = tex.strip()
    tex = tex.replace(r"\large", "").replace(r"\!", "")
    tex = re.sub(r"\\sen\b", r"\\operatorname{sen}", tex)
    tex = re.sub(r"(\d),(\d)", r"\1{,}\2", tex)
    tex = re.sub(r"\s+", " ", tex)
    tex = re.sub(r"\\[,;:]\s*$", "", tex.strip())
    return tex.rstrip("\\").strip(" ;")


def wrap_raw_latex(text: str) -> str:
    # protege fórmulas já delimitadas e R$
    segments = re.split(r"(\$[^$\n]*\$|R\$)", text)
    out = []
    for segment in segments:
        if segment.startswith("$") or segment == "R$":
            out.append(segment)
            continue
        spans: list[tuple[int, int]] = []
        for match in COMMAND.finditer(segment):
            if match.group(1) in ("n",):  # não deve ocorrer; segurança
                continue
            end = command_end(segment, match.start())
            spans.append(expand_span(segment, match.start(), end))
        # variáveis com sub/sobrescrito em chaves, sem comando: m_{H}, v^{2}
        for match in re.finditer(r"[A-Za-z0-9](?:_\{[^{}]*\}|\^\{[^{}]*\})+", segment):
            spans.append(expand_span(segment, match.start(), match.end()))
        if not spans:
            out.append(segment)
            continue
        spans.sort()
        merged: list[list[int]] = []
        for start, end in spans:
            if merged and start <= merged[-1][1]:
                merged[-1][1] = max(merged[-1][1], end)
            else:
                merged.append([start, end])
        pieces, pos = [], 0
        for start, end in merged:
            pieces.append(segment[pos:start])
            cleaned = clean_math(segment[start:end])
            pieces.append(" " if cleaned in ("", "\\") else "$" + cleaned + "$")
            pos = end
        pieces.append(segment[pos:])
        out.append("".join(pieces))
    return "".join(out)


def convert_text(text: str) -> str:
    protected = text.replace("R$", "\u0001")
    # espaço escapado do LaTeX cru vira espaço comum (unidade fica em texto)
    protected = protected.replace("\\ ", " ")
    # primeiro o LaTeX cru; depois a notação achatada, só fora das fórmulas
    converted = wrap_raw_latex(protected)
    ambiguous: list = []
    segments = re.split(r"(\$[^$\n]*\$)", converted)
    converted = "".join(
        segment if segment.startswith("$") else converter.convert_inline(segment, ambiguous)
        for segment in segments
    )
    return converted.replace("\u0001", "R$")


def clean_title(title: str) -> str:
    def repl(match: re.Match) -> str:
        return GREEK_TITLE.get(match.group(1), match.group(1))

    title = re.sub(r"\\mathit\{\\([a-zA-Z]+)\s*\}", repl, title)
    title = re.sub(r"\\([a-zA-Z]+)", repl, title)
    return title.replace("{", "").replace("}", "")


# ---------- figuras ----------

def image_urls(question: dict) -> list[str]:
    ref_id = question["id"] - 800_000_000
    cache_file = CACHE / f"question-v2-{ref_id}.html"
    if not cache_file.exists():
        return []
    document = cache_file.read_text(encoding="utf-8")
    query = imp.next_data(document).get("props", {}).get("pageProps", {}).get("query", {})
    body = str((query.get("question") or {}).get("body") or "")
    _, images = imp.parse_html(body)
    urls: list[str] = []
    for url, _alt in images:
        if "latex.codecogs.com" not in url and url not in urls:
            urls.append(url)
    return urls


def slug_of(question: dict) -> str:
    parts = urllib.parse.urlparse(question["sourceFile"]).path.strip("/").split("/")
    return parts[1] if len(parts) > 1 else question["institution"].lower()


def download_svg(url: str, destination: Path) -> bool:
    if destination.exists() and destination.stat().st_size > 0:
        return True
    try:
        response = requests.get(
            url,
            headers={"User-Agent": "Mozilla/5.0 FisicaResolvidaImporter/1.0"},
            timeout=(10, 20),
        )
        response.raise_for_status()
        data = response.content
        with Image.open(io.BytesIO(data)) as image:
            width, height = image.size
            mime = Image.MIME.get(image.format, "image/png")
    except Exception:
        return False
    encoded = base64.b64encode(data).decode("ascii")
    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" '
        f'viewBox="0 0 {width} {height}"><image width="{width}" height="{height}" '
        f'href="data:{mime};base64,{encoded}"/></svg>\n'
    )
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_text(svg, encoding="utf-8")
    return True


def main() -> None:
    raw = load_questions(RAW)
    current = load_questions(TARGET)
    discursive = [q for q in raw if not q.get("options")]
    discursive_ids = {q["id"] for q in discursive}

    # base: acervo Kuadro atual sem um lote discursivo anterior (idempotência)
    base = [q for q in current if q["id"] not in discursive_ids]
    others: list[dict] = []
    for filename in ("enem-questions.ts", "simuladao-questions.ts"):
        others += load_questions(ROOT / "app" / filename)
    # textos inline de questions.ts (ITA/IME)
    questions_ts = (ROOT / "app" / "questions.ts").read_text(encoding="utf-8")
    inline_texts = {
        normalized_text(json.loads('"' + m.group(1) + '"'))
        for m in re.finditer(r'"text":\s*"((?:[^"\\]|\\.)*)"', questions_ts)
    }
    known_texts = {normalized_text(q["text"]) for q in base + others} | inline_texts

    kept, dropped = [], []
    seen: dict[str, dict] = {}
    for question in discursive:
        key = normalized_text(question["text"])
        if key in seen:
            dropped.append((question, f"duplicata interna de {seen[key]['code']}"))
            continue
        if key in known_texts:
            dropped.append((question, "duplicata de questão já no acervo"))
            continue
        if len(question["text"].strip()) < 50:
            dropped.append((question, "texto vazio/curto demais"))
            continue
        seen[key] = question
        kept.append(dict(question))

    # figuras: baixa em paralelo e converte para SVG embutido (padrão do lote objetivo)
    jobs: list[tuple[str, Path, dict, int]] = []
    for question in kept:
        urls = image_urls(question)
        question["_urls"] = urls
        ref_id = question["id"] - 800_000_000
        for index, url in enumerate(urls):
            suffix = "" if index == 0 else f"-{index + 1}"
            destination = ASSETS / slug_of(question) / f"{ref_id}{suffix}.svg"
            jobs.append((url, destination, question, index))
    results: dict[tuple[int, int], bool] = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        futures = {
            pool.submit(download_svg, url, destination): (question["id"], index)
            for url, destination, question, index in jobs
        }
        for future in concurrent.futures.as_completed(futures):
            results[futures[future]] = bool(future.result())

    stats = Counter()
    for question in kept:
        ref_id = question["id"] - 800_000_000
        paths = []
        urls = question.pop("_urls")
        for index, _url in enumerate(urls):
            if results.get((question["id"], index)):
                suffix = "" if index == 0 else f"-{index + 1}"
                paths.append(f"/sources/kuadro/{slug_of(question)}/{ref_id}{suffix}.svg")
        question["sourceImage"] = paths[0] if paths else ""
        if len(paths) > 1:
            question["sourceImages"] = paths
        else:
            question.pop("sourceImages", None)
        question["essentialFigure"] = bool(paths)
        stats["com_figura" if paths else "sem_figura"] += 1
        stats["figuras_baixadas"] += len(paths)
        stats["figuras_falharam"] += len(urls) - len(paths)
        if re.search(r"\b(figura|gr[aá]fico|tabela|imagem|esquema|diagrama)\b", question["text"], re.I) and not paths:
            stats["cita_figura_sem_imagem"] += 1

        annulled = "anulad" in (question["title"] + question["text"][:40]).casefold()
        question["status"] = "Discursiva anulada" if annulled else "Discursiva"
        question["phase"] = "Prova discursiva"
        question["answer"] = None
        question["answerLabel"] = None
        if question["number"] == 0:
            question["code"] = f"{question['institution']} {question['year']}"
            stats["q0_corrigidos"] += 1
        if question["topic"] == "Comunicação com o aluno":
            question["topic"] = "Física geral"
            stats["topico_inutil"] += 1
        question["title"] = clean_title(question["title"])
        question["text"] = convert_text(question["text"])
        if annulled:
            stats["anuladas_marcadas"] += 1
            question["curationNotes"] = (
                "Questão discursiva anulada pela banca; mantida marcada para curadoria, "
                "sem gabarito. Não validada como adaptada por faltarem dados/figura da fonte."
            )
        classifier.classify(question)

    merged = base + kept
    kept.sort(key=lambda q: (q["institution"], -q["year"], q["number"], q["id"]))
    payload = json.dumps(kept, ensure_ascii=False, indent=2)
    DISC_TARGET.write_text(
        "import type { Question } from './questions';\n\n"
        "// Discursivas do Kuadro recuperadas por scripts/recover-kuadro-discursive.py.\n"
        "// Sem gabarito objetivo: material de treino. Não edite manualmente.\n"
        f"export const kuadroDiscursiveQuestions: Question[] = {payload};\n",
        encoding="utf-8",
    )
    # restaura o arquivo das objetivas sem o lote discursivo
    base_payload = json.dumps(base, ensure_ascii=False, indent=2)
    TARGET.write_text(
        "import type { Question } from './questions';\n\n"
        "// Gerado e classificado pelos scripts de importação. Não edite manualmente.\n"
        f"export const kuadroPhysicsQuestions: Question[] = {base_payload};\n",
        encoding="utf-8",
    )
    residual = sum(
        1 for q in kept if re.search(r"\\[a-zA-Z]+", re.sub(r"\$[^$\n]*\$", "", q["text"]))
    )
    print(json.dumps({
        "brutas_discursivas": len(discursive),
        "entraram": len(kept),
        "fora": [{"code": q["code"], "id": q["id"], "motivo": motivo} for q, motivo in dropped],
        "kuadro_total": len(merged),
        "instituicoes": dict(Counter(q["institution"] for q in kept).most_common()),
        "bncc": dict(Counter(c for q in kept for c in q["bnccCodes"])),
        "latex_residual_fora_de_formula": residual,
        **dict(stats),
    }, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
