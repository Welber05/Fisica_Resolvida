#!/usr/bin/env python3
"""Importa questões públicas de Física do índice antigo do Kuadro.

O processo é incremental: respostas ficam em cache, questões são deduplicadas
pelo ID de origem e o arquivo TypeScript final é substituído somente ao término.
"""

from __future__ import annotations

import argparse
import html
import json
import re
import time
import urllib.error
import urllib.parse
import urllib.request
import http.client
import requests
from concurrent.futures import ThreadPoolExecutor, as_completed
from dataclasses import dataclass
from html.parser import HTMLParser
from pathlib import Path
from typing import Any


BASE_URL = "https://old.kuadro.com.br"
NEXT_BUILD_ID = "s9kpRsAuskp_3oyZPVc2u"
PROJECT_ROOT = Path(__file__).resolve().parents[1]
OUTPUT_FILE = PROJECT_ROOT / "app" / "kuadro-physics-questions.ts"
CACHE_DIR = PROJECT_ROOT / ".cache" / "kuadro-physics"
ASSET_DIR = PROJECT_ROOT / "public" / "sources" / "kuadro"
SUMMARY_FILE = CACHE_DIR / "summary.json"

# ITA e IME não entram: essas provas já existem no acervo local a partir das
# fontes oficiais. ENEM e suas modalidades são deliberadamente excluídos.
INSTITUTIONS: dict[str, str] = {
    "afa": "Academia da Força Aérea",
    "eear": "Escola de Especialistas de Aeronáutica",
    "espcex": "Escola Preparatória de Cadetes do Exército",
    "escola-naval": "Escola Naval",
    "efomm": "Escola de Formação de Oficiais da Marinha Mercante",
    "ifal": "Instituto Federal de Alagoas",
    "ifba": "Instituto Federal da Bahia",
    "ifc": "Instituto Federal Catarinense",
    "ifce": "Instituto Federal do Ceará",
    "ifma": "Instituto Federal do Maranhão",
    "ifmg": "Instituto Federal de Minas Gerais",
    "ifnmg": "Instituto Federal do Norte de Minas Gerais",
    "ifpb": "Instituto Federal da Paraíba",
    "ifpe": "Instituto Federal de Pernambuco",
    "ifsc": "Instituto Federal de Santa Catarina",
    "ifsp": "Instituto Federal de São Paulo",
    "ufpr": "Universidade Federal do Paraná",
    "ufrgs": "Universidade Federal do Rio Grande do Sul",
    "ufmg": "Universidade Federal de Minas Gerais",
    "ufsc": "Universidade Federal de Santa Catarina",
    "ufpe": "Universidade Federal de Pernambuco",
    "ufrj": "Universidade Federal do Rio de Janeiro",
    "ufu": "Universidade Federal de Uberlândia",
    "ufv": "Universidade Federal de Viçosa",
    "puc": "Pontifícia Universidade Católica",
    "mackenzie": "Universidade Presbiteriana Mackenzie",
    "fgv": "Fundação Getulio Vargas",
    "albert-einstein": "Faculdade Israelita de Ciências da Saúde Albert Einstein",
    "santa-casa": "Faculdade de Ciências Médicas da Santa Casa",
    "famema": "Faculdade de Medicina de Marília",
    "famerp": "Faculdade de Medicina de São José do Rio Preto",
    "insper": "Insper",
    "fuvest": "FUVEST",
    "unicamp": "Universidade Estadual de Campinas",
    "unesp": "Universidade Estadual Paulista",
    "uerj": "Universidade do Estado do Rio de Janeiro",
    "uel": "Universidade Estadual de Londrina",
    "uem": "Universidade Estadual de Maringá",
    "uepg": "Universidade Estadual de Ponta Grossa",
    "uece": "Universidade Estadual do Ceará",
}

EXCLUDED_SLUGS = {"enem", "enem-digital", "enem-ppl", "enem-libras", "ita", "ime"}
HARD_INSTITUTIONS = {"afa", "eear", "espcex", "escola-naval", "efomm", "fuvest", "unicamp"}


class NextDataParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.in_next_data = False
        self.parts: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        if tag == "script" and values.get("id") == "__NEXT_DATA__":
            self.in_next_data = True

    def handle_endtag(self, tag: str) -> None:
        if tag == "script" and self.in_next_data:
            self.in_next_data = False

    def handle_data(self, data: str) -> None:
        if self.in_next_data:
            self.parts.append(data)


class TextExtractor(HTMLParser):
    BLOCKS = {"p", "div", "li", "tr", "br", "table", "ul", "ol"}

    def __init__(self) -> None:
        super().__init__()
        self.parts: list[str] = []
        self.images: list[tuple[str, str]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        if tag in self.BLOCKS:
            self.parts.append("\n")
        if tag == "img":
            src = values.get("src") or ""
            alt = html.unescape(values.get("alt") or "").strip()
            if "latex.codecogs.com" in src and alt:
                self.parts.append(f" {alt} ")
            elif src:
                self.images.append((src, alt))
                if alt:
                    self.parts.append(f" [{alt}] ")

    def handle_endtag(self, tag: str) -> None:
        if tag in self.BLOCKS:
            self.parts.append("\n")

    def handle_data(self, data: str) -> None:
        self.parts.append(html.unescape(data))

    def text(self) -> str:
        value = "".join(self.parts).replace("\xa0", " ")
        value = re.sub(r"[ \t]+", " ", value)
        value = re.sub(r"\n\s*\n+", "\n\n", value)
        return value.strip()


@dataclass(frozen=True)
class QuestionRef:
    slug: str
    institution_label: str
    id: int
    year: int
    number: int
    friendly_url: str

    @property
    def url(self) -> str:
        return f"{BASE_URL}/gabarito/{self.slug}/{self.year}/fisica/{self.friendly_url}/{self.id}"

    @property
    def data_url(self) -> str:
        # Endpoint público carregado pela própria página Next.js. Ao contrário
        # da URL visual, ele não é confundido com a rota promocional atual.
        return (
            f"{BASE_URL}/novo/_next/data/{NEXT_BUILD_ID}/gabarito/{self.slug}/"
            f"{self.year}/fisica/{self.friendly_url}/{self.id}.json"
        )


def fetch(url: str, cache_key: str, retries: int = 2) -> str:
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    cache_path = CACHE_DIR / f"{cache_key}.html"
    if cache_path.exists():
        return cache_path.read_text(encoding="utf-8")

    request = urllib.request.Request(
        url,
        headers={
            "User-Agent": (
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36 "
                "FisicaResolvidaImporter/1.0"
            ),
            "Accept": "text/html,application/xhtml+xml",
            "Accept-Encoding": "identity",
        },
    )
    headers = dict(request.headers)
    for attempt in range(retries):
        try:
            deadline = time.time() + 20
            with requests.get(url, headers=headers, timeout=(10, 15), stream=True) as response:
                response.raise_for_status()
                chunks = []
                for chunk in response.iter_content(262144):
                    if time.time() > deadline:
                        raise TimeoutError("prazo total excedido")
                    chunks.append(chunk)
            body = b"".join(chunks).decode("utf-8", errors="replace")
            cache_path.write_text(body, encoding="utf-8")
            return body
        except Exception:
            if attempt == retries - 1:
                raise
            time.sleep(1.5 * (attempt + 1))
    raise RuntimeError(f"Falha inesperada ao obter {url}")


def next_data(document: str) -> dict[str, Any]:
    parser = NextDataParser()
    parser.feed(document)
    if not parser.parts:
        raise ValueError("Página sem __NEXT_DATA__")
    return json.loads("".join(parser.parts))


def listing_payload(data: dict[str, Any]) -> dict[str, Any]:
    return data.get("props", {}).get("pageProps", {}).get("query", {}).get("questions", {})


def discover_refs(slug: str, institution_label: str, max_pages: int | None) -> list[QuestionRef]:
    refs: dict[int, QuestionRef] = {}
    page = 0
    total = None
    total_pages = None
    while total_pages is None or page < total_pages:
        if max_pages is not None and page >= max_pages:
            break
        suffix = "" if page == 0 else f"?page={page}"
        listing_url = (
            f"{BASE_URL}/novo/_next/data/{NEXT_BUILD_ID}/gabarito/"
            f"{slug}/fisica.json{suffix}"
        )
        document = fetch(listing_url, f"list-v2-{slug}-{page}")
        payload = listing_payload(next_data(document))
        questions = payload.get("questions") or []
        total = int(payload.get("total") or len(questions))
        if not questions:
            break
        if total_pages is None:
            total_pages = max(1, (total + len(questions) - 1) // len(questions))
        for item in questions:
            subjects = {subject.get("name", "").casefold() for subject in item.get("subjects") or []}
            if "física" not in subjects and "fisica" not in subjects:
                continue
            question_id = int(item["id"])
            refs[question_id] = QuestionRef(
                slug=slug,
                institution_label=institution_label,
                id=question_id,
                year=int(item.get("year") or 0),
                number=int(item.get("number") or 0),
                friendly_url=str(item.get("friendlyUrl") or "questao"),
            )
        page += 1
        time.sleep(0.18)
    return list(refs.values())


def parse_html(value: str) -> tuple[str, list[tuple[str, str]]]:
    parser = TextExtractor()
    parser.feed(value or "")
    return parser.text(), parser.images


def download_primary_image(ref: QuestionRef, images: list[tuple[str, str]]) -> str:
    candidates = [item for item in images if "latex.codecogs.com" not in item[0]]
    if not candidates:
        return ""
    url, _ = candidates[0]
    parsed = urllib.parse.urlparse(url)
    extension = Path(parsed.path).suffix.lower()
    if extension not in {".png", ".jpg", ".jpeg", ".webp", ".gif"}:
        extension = ".png"
    destination_dir = ASSET_DIR / ref.slug
    destination_dir.mkdir(parents=True, exist_ok=True)
    destination = destination_dir / f"{ref.id}{extension}"
    if not destination.exists():
        try:
            deadline = time.time() + 20
            with requests.get(url, headers={"User-Agent": "Mozilla/5.0 FisicaResolvidaImporter/1.0"}, timeout=(10, 15), stream=True) as response:
                response.raise_for_status()
                chunks = []
                for chunk in response.iter_content(65536):
                    if time.time() > deadline:
                        return ""
                    chunks.append(chunk)
            destination.write_bytes(b"".join(chunks))
        except Exception:
            return ""
    return f"/sources/kuadro/{ref.slug}/{destination.name}"


def title_from_text(text: str, ref: QuestionRef) -> str:
    cleaned = re.sub(r"^\([^)]+\)\s*", "", text).strip()
    sentence = re.split(r"(?<=[.!?])\s+", cleaned, maxsplit=1)[0]
    words = sentence.split()
    if len(words) > 12:
        sentence = " ".join(words[:12]) + "…"
    return sentence[:110] or f"Questão {ref.number} de {ref.institution_label}"


def normalize_topic(question: dict[str, Any]) -> str:
    topics = question.get("contentTopics") or []
    if topics:
        name = str(topics[0].get("name") or "").strip()
        if name:
            return name[:80].capitalize()
    return "Física geral"


def parse_question(ref: QuestionRef, download_images: bool) -> dict[str, Any]:
    document = fetch(ref.data_url, f"question-v2-{ref.id}")
    query = next_data(document).get("props", {}).get("pageProps", {}).get("query", {})
    question = query.get("question") or {}
    if int(question.get("id") or 0) != ref.id:
        raise ValueError(f"ID inesperado na página {ref.url}")
    subjects = {subject.get("name", "").casefold() for subject in question.get("subjects") or []}
    if "física" not in subjects and "fisica" not in subjects:
        raise ValueError(f"Questão {ref.id} não está marcada como Física")

    statement, images = parse_html(str(question.get("body") or ""))
    alternatives = question.get("alternatives") or []
    options: list[str] = []
    correct_index = None
    for index, alternative in enumerate(alternatives):
        option_text, option_images = parse_html(str(alternative.get("body") or ""))
        images.extend(option_images)
        options.append(option_text)
        if alternative.get("isCorrect") is True:
            correct_index = index

    institution_code = str(question.get("entranceExam") or ref.slug.upper()).strip()
    source_image = download_primary_image(ref, images) if download_images else ""
    return {
        "id": 800_000_000 + ref.id,
        "code": f"{institution_code} {ref.year} · Q{ref.number}",
        "institution": institution_code,
        "institutionName": ref.institution_label,
        "edition": str(ref.year),
        "phase": "Prova objetiva",
        "year": ref.year,
        "number": ref.number,
        "topic": normalize_topic(question),
        "level": "Difícil" if ref.slug in HARD_INSTITUTIONS else "Médio",
        "title": title_from_text(statement, ref),
        "text": statement,
        "options": options,
        "answer": correct_index,
        "answerLabel": chr(65 + correct_index) if correct_index is not None else None,
        "status": "Importada",
        "video": str(question.get("videoSolution") or ""),
        "scriptStatus": "Pendente",
        "sourcePage": 0,
        "sourceFile": ref.url,
        "sourceImage": source_image,
        "essentialFigure": bool(images),
    }


def write_typescript(questions: list[dict[str, Any]]) -> None:
    questions.sort(key=lambda item: (item["institution"], -item["year"], item["number"], item["id"]))
    serialized = json.dumps(questions, ensure_ascii=False, indent=2)
    content = (
        "import type { Question } from './questions';\n\n"
        "// Gerado por scripts/import-kuadro-physics.py. Não edite manualmente.\n"
        f"export const kuadroPhysicsQuestions: Question[] = {serialized};\n"
    )
    temporary = OUTPUT_FILE.with_suffix(".ts.tmp")
    temporary.write_text(content, encoding="utf-8")
    temporary.replace(OUTPUT_FILE)


def read_existing_questions() -> list[dict[str, Any]]:
    if not OUTPUT_FILE.exists():
        return []
    content = OUTPUT_FILE.read_text(encoding="utf-8")
    match = re.search(
        r"export const kuadroPhysicsQuestions: Question\[\] = (\[.*\]);\s*$",
        content,
        flags=re.DOTALL,
    )
    if not match:
        return []
    try:
        value = json.loads(match.group(1))
        return value if isinstance(value, list) else []
    except json.JSONDecodeError:
        return []


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--institutions", nargs="*", help="Slugs específicos; o padrão usa toda a lista aprovada")
    parser.add_argument("--max-pages", type=int, help="Limita páginas por instituição para testes")
    parser.add_argument("--workers", type=int, default=4)
    parser.add_argument("--skip-images", action="store_true")
    args = parser.parse_args()

    selected = args.institutions or list(INSTITUTIONS)
    invalid = [slug for slug in selected if slug not in INSTITUTIONS or slug in EXCLUDED_SLUGS]
    if invalid:
        raise SystemExit(f"Instituições inválidas ou excluídas: {', '.join(invalid)}")

    all_refs: dict[int, QuestionRef] = {}
    institution_counts: dict[str, int] = {}
    discovery_failures: list[dict[str, str]] = []
    for slug in selected:
        print(f"Consultando {slug}...", flush=True)
        try:
            refs = discover_refs(slug, INSTITUTIONS[slug], args.max_pages)
        except Exception as error:
            institution_counts[slug] = 0
            discovery_failures.append({"institution": slug, "error": str(error)})
            print(f"{slug}: indisponível ({error})", flush=True)
            continue
        institution_counts[slug] = len(refs)
        for ref in refs:
            all_refs.setdefault(ref.id, ref)
        print(f"{slug}: {len(refs)} questões encontradas", flush=True)

    imported: list[dict[str, Any]] = []
    failures: list[dict[str, Any]] = []
    with ThreadPoolExecutor(max_workers=max(1, min(args.workers, 6))) as executor:
        futures = {
            executor.submit(parse_question, ref, not args.skip_images): ref
            for ref in all_refs.values()
        }
        for completed, future in enumerate(as_completed(futures), start=1):
            ref = futures[future]
            try:
                imported.append(future.result())
            except Exception as error:  # Mantém a coleta incremental e auditável.
                failures.append({"id": ref.id, "url": ref.url, "error": str(error)})
            if completed % 50 == 0 or completed == len(futures):
                print(f"Detalhes: {completed}/{len(futures)}", flush=True)

    existing = read_existing_questions()
    merged = {int(item["id"]): item for item in existing}
    merged.update({int(item["id"]): item for item in imported})
    write_typescript(list(merged.values()))
    summary = {
        "institutions": institution_counts,
        "uniqueQuestions": len(all_refs),
        "importedQuestions": len(imported),
        "totalQuestionsInOutput": len(merged),
        "discoveryFailures": discovery_failures,
        "failedQuestions": failures,
        "output": str(OUTPUT_FILE),
    }
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    SUMMARY_FILE.write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(summary, ensure_ascii=False, indent=2))
    if failures or discovery_failures:
        raise SystemExit(2)


if __name__ == "__main__":
    main()
