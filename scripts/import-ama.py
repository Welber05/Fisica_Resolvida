#!/usr/bin/env python3
"""Importa as questões de Física da Avaliação Diagnóstica (AMA/SEDU-ES).

Lê os cadernos oficiais do Ensino Médio Regular Diurno de 2025 e 2026
(baixados de https://sedu.es.gov.br/avaliacao-diagnostica) de uma pasta
irmã do repositório chamada "ama questões" (ou "ama-questoes", ou o
caminho em AMA_SOURCE_DIR) e gera app/ama-questions.ts no padrão do
acervo, com as páginas-fonte renderizadas em public/sources/ama-*/.

São 4 questões de Física por série/ano: 24 no total.
"""
from __future__ import annotations

import base64
import io
import json
import os
import re
import subprocess
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
OUT_TS = ROOT / "app" / "ama-questions.ts"
OUT_IMAGES = ROOT / "public" / "sources"


def source_dir() -> Path:
    candidates = [
        os.environ.get("AMA_SOURCE_DIR"),
        ROOT.parent / "ama questões",
        ROOT.parent / "ama-questoes",
        Path.home() / "workspace" / "ama-questoes",
    ]
    for candidate in candidates:
        if candidate and Path(candidate).is_dir():
            return Path(candidate)
    raise SystemExit("Pasta dos PDFs da AMA não encontrada (ama questões/ama-questoes).")


SPECS = [
    (2025, 1, "[Diagnóstica 2025] CADERNO EM REGULAR DIURNO.pdf", [15, 16], 29),
    (2025, 2, "[Diagnóstica 2025] CADERNO EM REGULAR DIURNO.pdf", [39, 40], 29),
    (2025, 3, "[Diagnóstica 2025] CADERNO EM REGULAR DIURNO.pdf", [62, 63], 29),
    (2026, 1, "[Diagnóstica 2026] CADERNO EM REGULAR DIURNO- C1001-1ª SÉRIE.pdf", [12, 13, 14], 21),
    (2026, 2, "[Diagnóstica 2026] CADERNO EM REGULAR DIURNO - C1101-2ª SÉRIE.pdf", [14, 15], 21),
    (2026, 3, "[Diagnóstica 2026] CADERNO EM REGULAR DIURNO - C1201-3ª SÉRIE.pdf", [11, 12], 21),
]

KEYS = {
    (2025, 1): "DBEC", (2025, 2): "ABEA", (2025, 3): "EACB",
    (2026, 1): "BCEA", (2026, 2): "BABA", (2026, 3): "AEDB",
}
DESCRIPTORS = {
    (2025, 1): ["D045_CN", "D044_CN", "D056_CN", "D060_CN"],
    (2025, 2): ["D074_F", "D097_F", "D194_F", "D051_CN"],
    (2025, 3): ["D195_F", "D056_CN", "D061_CN", "D075_F"],
    (2026, 1): ["D045_CN", "D044_CN", "D056_CN", "D054_CN"],
    (2026, 2): ["D074_F", "D194_F", "D097_F", "D051_CN"],
    (2026, 3): ["D111_CN", "D056_CN", "D061_CN", "D199_F"],
}
TOPICS = {
    "D045_CN": "Mecânica", "D044_CN": "Mecânica", "D056_CN": "Eletricidade",
    "D060_CN": "Eletricidade", "D074_F": "Física moderna", "D097_F": "Mecânica",
    "D194_F": "Óptica", "D051_CN": "Termologia", "D195_F": "Física moderna",
    "D061_CN": "Eletricidade", "D075_F": "Mecânica", "D054_CN": "Eletricidade",
    "D111_CN": "Termologia", "D199_F": "Mecânica",
}
BNCC = {
    "D045_CN": "EM13CNT201", "D044_CN": "EM13CNT201", "D056_CN": "EM13CNT106",
    "D060_CN": "EM13CNT106", "D074_F": "EM13CNT103", "D097_F": "EM13CNT201",
    "D194_F": "EM13CNT103", "D051_CN": "EM13CNT101", "D195_F": "EM13CNT103",
    "D061_CN": "EM13CNT106", "D075_F": "EM13CNT101", "D054_CN": "EM13CNT106",
    "D111_CN": "EM13CNT101", "D199_F": "EM13CNT101",
}
TITLES = {
    (2025, 1): ["Evolução das ideias sobre força e movimento", "Força resultante e estado de movimento", "Transformações de energia em aparelho eletrônico", "Fonte de energia de uma usina"],
    (2025, 2): ["Teoria sobre a origem do Universo", "Ação e reação em uma atividade física", "Cor de um objeto sob iluminação", "Calor e equilíbrio térmico da água"],
    (2025, 3): ["Tecnologia do motor elétrico", "Transformação de energia em dispositivo residencial", "Conversão de energia em usina termoelétrica", "Conservação da energia mecânica"],
    (2026, 1): ["Evolução das teorias de força e movimento", "Força e variação da velocidade", "Transformação de energia em aparelho doméstico", "Classificação de uma fonte de energia"],
    (2026, 2): ["Teoria das cordas e estrutura do Universo", "Cor da luz incidente em um objeto", "Aceleração de um bloco", "Condutividade e sensação térmica"],
    (2026, 3): ["Isolamento térmico de bolsas", "Energia em uma fritadeira elétrica", "Conversão de energia em usina fotovoltaica", "Eficiência energética de combustível"],
}


def clean(text: str) -> str:
    text = text.replace("\u00ad", "").replace("‑", "-").replace("ﬁ", "fi").replace("ﬂ", "fl")
    text = re.sub(r"\s+", " ", text)
    return text.strip()


def page_text(pdf_path: Path, page: int) -> str:
    result = subprocess.run(
        ["pdftotext", "-f", str(page), "-l", str(page), str(pdf_path), "-"],
        capture_output=True, text=True, check=True,
    )
    return result.stdout


def parse_questions(text: str, first_number: int) -> list[dict]:
    text = re.sub(r"BL01[A-Z]\d+", " ", text)
    text = re.sub(r"ATENÇÃO!\s*Agora, você vai responder a questões de Física\.", " ", text)
    text = re.sub(r"(?m)^C\d{4}\s*$", " ", text)
    matches = list(re.finditer(r"(?<!\d)(\d{2})\)\s*\((F[^)]+)\)\s*", text))
    results = []
    for index, match in enumerate(matches):
        number = int(match.group(1))
        if not first_number <= number <= first_number + 3:
            continue
        end = matches[index + 1].start() if index + 1 < len(matches) else len(text)
        block = text[match.end():end].strip()
        option_matches = list(re.finditer(r"(?<!\w)([A-E])\)\s*", block))
        if len(option_matches) != 5:
            raise ValueError(f"Questão {number}: esperadas 5 alternativas, encontradas {len(option_matches)}")
        statement = clean(block[:option_matches[0].start()])
        options = []
        for option_index, option_match in enumerate(option_matches):
            option_end = option_matches[option_index + 1].start() if option_index + 1 < 5 else len(block)
            option = clean(block[option_match.end():option_end])
            option = re.sub(r"\.\s+\d{1,2}$", "", option)  # número da página impressa
            option = option.replace("condutibilidade", "condutividade")
            option = re.sub(r"^(\d+(?:,\d+)?) m/s2\.?$", r"$\1\\ \\mathrm{m/s^2}$", option)
            options.append(option.rstrip("."))
        results.append({"number": number, "itemCode": match.group(2), "statement": statement, "options": options})
    if len(results) != 4:
        raise ValueError(f"Esperadas 4 questões desde {first_number}; encontradas {len(results)}")
    return results


def render_page_svg(pdf_path: Path, year: int, series: int, page: int) -> str:
    """Renderiza a página-fonte como SVG com JPEG embutido (padrão do acervo)."""
    target = OUT_IMAGES / f"ama-{year}" / f"serie-{series}"
    target.mkdir(parents=True, exist_ok=True)
    output = target / f"page-{page:02d}.svg"
    with tempfile.TemporaryDirectory() as tmp:
        prefix = str(Path(tmp) / "page")
        subprocess.run(
            ["pdftoppm", "-jpeg", "-r", "110", "-f", str(page), "-l", str(page), str(pdf_path), prefix],
            check=True, capture_output=True,
        )
        rendered = sorted(Path(tmp).glob("page-*.jpg"))
        if not rendered:
            raise RuntimeError(f"pdftoppm não renderizou {pdf_path} p.{page}")
        image = Image.open(rendered[0]).convert("RGB")
    image.thumbnail((900, 1273), Image.Resampling.LANCZOS)
    buffer = io.BytesIO()
    image.save(buffer, "JPEG", quality=72, optimize=True)
    encoded = base64.b64encode(buffer.getvalue()).decode()
    width, height = image.size
    output.write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" '
        f'viewBox="0 0 {width} {height}"><image width="{width}" height="{height}" '
        f'href="data:image/jpeg;base64,{encoded}"/></svg>\n',
        encoding="utf-8",
    )
    return f"/sources/ama-{year}/serie-{series}/page-{page:02d}.svg"


def main() -> None:
    source = source_dir()
    questions = []
    for year, series, filename, pages, first_number in SPECS:
        pdf_path = source / filename
        if not pdf_path.exists():
            raise SystemExit(f"PDF não encontrado: {pdf_path}")
        texts = {page: page_text(pdf_path, page) for page in pages}
        parsed = parse_questions("\n".join(texts.values()), first_number)
        images = {page: render_page_svg(pdf_path, year, series, page) for page in pages}
        for offset, question in enumerate(parsed):
            descriptor = DESCRIPTORS[(year, series)][offset]
            answer_label = KEYS[(year, series)][offset]
            source_page = pages[0]
            for page in pages:
                if re.search(rf"(?<!\d){question['number']}\)\s*\(", texts[page]):
                    source_page = page
                    break
            statement = question["statement"].replace("FR = m · a", "$F_R = m \\cdot a$")
            questions.append({
                "id": 90000000 + year * 1000 + series * 100 + question["number"],
                "code": f"AMA {year} · {series}ª série · Q{question['number']}",
                "institution": "AMA",
                "institutionName": "Avaliação de Monitoramento da Aprendizagem - Espírito Santo",
                "edition": f"Diagnóstica {year}",
                "phase": f"{series}ª série · Ensino Médio Regular Diurno",
                "year": year,
                "number": question["number"],
                "topic": TOPICS[descriptor],
                "level": "Médio",
                "title": TITLES[(year, series)][offset],
                "text": statement,
                "options": question["options"],
                "answer": ord(answer_label) - 65,
                "answerLabel": answer_label,
                "status": "Importada",
                "video": "",
                "scriptStatus": "Pendente",
                "sourcePage": source_page,
                "sourceFile": filename,
                "sourceImage": images[source_page],
                "essentialFigure": bool(re.search(r"imagem|figura|gráfico|tabela|quadro|esquema", statement, re.I)),
                "bnccCodes": [BNCC[descriptor]],
                "computingSkillCodes": [],
                "enemDescriptorCodes": [],
                "paebesDescriptorCodes": [descriptor],
                "curationNotes": f"Item CAEd {question['itemCode']} · descritor {descriptor}",
            })
    serialized = json.dumps(questions, ensure_ascii=False, indent=2)
    OUT_TS.write_text(
        "import type { Question } from './questions';\n\n"
        "// Gerado por scripts/import-ama.py a partir dos cadernos oficiais SEDU/ES. Não edite manualmente.\n"
        f"export const amaQuestions: Question[] = {serialized};\n",
        encoding="utf-8",
    )
    print(json.dumps({
        "questions": len(questions),
        "years": sorted({q["year"] for q in questions}),
        "images": len(list(OUT_IMAGES.glob("ama-*/*/page-*.svg"))),
    }, ensure_ascii=False))


if __name__ == "__main__":
    main()
