"""Extração bruta das objetivas do Simuladão a partir do PDF do livro.

Atenção: o arquivo app/simuladao-questions.ts do repositório é a versão
curada (objetivas + discursivas de treino, KaTeX, correções manuais).
Rodar este script sobrescreve esse arquivo só com a extração bruta das
677 objetivas; use para conferir gabaritos/alternativas, não como deploy.
"""
import json
import re
from pathlib import Path

import pdfplumber
import pypdfium2 as pdfium
from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT.parent / "1000 questões" / "Quase-1000-problemas-resolvidos.pdf"
OUT_TS = ROOT / "app" / "simuladao-questions.ts"
OUT_IMAGES = ROOT / "public" / "sources" / "simuladao-fisica"

QUESTION_PAGE_START = 2
QUESTION_PAGE_END = 155  # PDF p.156 é divisória; questões vão até a p.155
SOLUTION_PAGE_START = 157  # resoluções começam na p.157 do PDF (impressa 159)

TOPIC_RANGES = [
    (1, 90, "Cinemática"),
    (91, 236, "Dinâmica"),
    (237, 266, "Estática"),
    (267, 306, "Hidrostática"),
    (307, 314, "Hidrodinâmica"),
    (315, 439, "Termologia"),
    (440, 530, "Óptica Geométrica"),
    (531, 609, "Ondulatória"),
    (610, 720, "Eletrostática"),
    (721, 843, "Eletrodinâmica"),
    (844, 919, "Eletromagnetismo"),
]

ANSWER_LABELS = {"a": 0, "b": 1, "c": 2, "d": 3, "e": 4}
CID_REPLACEMENTS = {
    "(cid:1)": "-",
    "(cid:2)": "=",
    "(cid:3)": ">",  # na fonte do livro, cid:3 é ">" e cid:13 é "<"
    "(cid:4)": "x",
    "(cid:5)": "x",
    "(cid:6)": "+",
    "(cid:7)": "Delta",
    "(cid:8)": "theta",
    "(cid:9)": "pi",
    "(cid:10)": "lambda",
    "(cid:11)": "mu",
    "(cid:12)": "+",
    "(cid:13)": "<",
    "(cid:14)": "Delta",
    "(cid:15)": "ohm",
    "(cid:16)": "alpha",
    "(cid:17)": "beta",
    "(cid:18)": "gamma",
    "(cid:19)": "rho",
    "(cid:20)": "sigma",
    "(cid:21)": "ohm",
    "(cid:22)": "phi",
    "(cid:23)": "omega",
    "(cid:24)": "sqrt",
    "(cid:25)": "infinito",
    "(cid:26)": "aprox.",
    "(cid:27)": "graus",
    "(cid:28)": "vetor",
    "(cid:29)": "",
    "(cid:30)": "",
    "(cid:31)": "",
}


def clean_text(value: str) -> str:
    for source, target in CID_REPLACEMENTS.items():
        value = value.replace(source, target)
    value = value.replace("ﬁ", "fi").replace("ﬂ", "fl")
    value = value.replace("000421 (", "000\n421 (")
    value = value.replace("L441 (", "L\n441 (")
    value = re.sub(r"([A-Za-zÁÉÍÓÚÂÊÔÃÕÇáéíóúâêôãõç])(\d{2,3})(\s*\()", r"\1\n\2\3", value)
    value = re.sub(r"(\d{3})(\d{3})(\s*\()", r"\1\n\2\3", value)
    value = re.sub(r"[ \t]+", " ", value)
    value = re.sub(r"000\s*421\s*\(", "000\n421 (", value)
    value = re.sub(r"L\s*441\s*\(", "L\n441 (", value)
    value = re.sub(r" ?-\n ?", "", value)
    value = re.sub(r"\n{3,}", "\n\n", value)
    return value.strip()


def topic_for(number: int) -> str:
    for start, end, topic in TOPIC_RANGES:
        if start <= number <= end:
            return topic
    return "Física geral"


def extract_columns(page) -> list[str]:
    width = page.width
    height = page.height
    boxes = [
        (35, 48, width / 2 - 8, height - 42),
        (width / 2 + 8, 48, width - 35, height - 42),
    ]
    chunks = []
    for box in boxes:
        text = page.crop(box).extract_text(x_tolerance=1, y_tolerance=3) or ""
        text = clean_text(text)
        text = re.sub(r"\bSIMULADÃO\b.*", "", text)
        if text:
            chunks.append(text)
    return chunks


def extract_question_blocks(pdf) -> list[dict]:
    # Fluxo em ordem de leitura (página, coluna esquerda, coluna direita),
    # para não perder continuações de enunciado/alternativas na coluna seguinte.
    segments = []
    for page_number in range(QUESTION_PAGE_START, QUESTION_PAGE_END + 1):
        for column_text in extract_columns(pdf.pages[page_number - 1]):
            segments.append((page_number, column_text))
    stream = ""
    offsets = []
    for page_number, column_text in segments:
        offsets.append((len(stream), page_number))
        stream += column_text + "\n"

    def page_at(pos: int) -> int:
        page = QUESTION_PAGE_START
        for offset, page_number in offsets:
            if offset <= pos:
                page = page_number
            else:
                break
        return page

    pattern = re.compile(r"(?m)^(\d{1,3})\s*(?=\(|[A-ZÁÉÍÓÚÂÊÔÃÕÇ])")
    candidates = [(int(m.group(1)), m.start()) for m in pattern.finditer(stream)]
    selected = {}
    pos = -1
    for expected in range(1, 920):
        found = next((p for n, p in candidates if p > pos and n == expected), None)
        if found is not None:
            selected[expected] = found
            pos = found
    blocks = {}
    numbers = sorted(selected)
    for index, number in enumerate(numbers):
        start = selected[number]
        end = selected[numbers[index + 1]] if index + 1 < len(numbers) else len(stream)
        blocks[number] = {"number": number, "page": page_at(start), "raw": clean_text(stream[start:end])}
    # Cabeçalhos embutidos no fim do bloco anterior / número impresso errado:
    if 421 not in blocks and "421 (MACK-SP)" in blocks[420]["raw"]:
        head, tail = blocks[420]["raw"].split("421 (MACK-SP)", 1)
        blocks[420]["raw"] = head.rstrip()
        blocks[421] = {"number": 421, "page": blocks[420]["page"], "raw": "421 (MACK-SP)" + tail}
    if 441 not in blocks and "441 (Fuvest-SP)" in blocks[440]["raw"]:
        head, tail = blocks[440]["raw"].split("441 (Fuvest-SP)", 1)
        blocks[440]["raw"] = head.rstrip()
        blocks[441] = {"number": 441, "page": blocks[440]["page"], "raw": "441 (Fuvest-SP)" + tail}
    if 659 not in blocks and "650 (UFJF-MG)" in blocks[658]["raw"]:
        head, tail = blocks[658]["raw"].split("650 (UFJF-MG)", 1)
        blocks[658]["raw"] = head.rstrip()
        blocks[659] = {"number": 659, "page": blocks[658]["page"], "raw": "659 (UFJF-MG)" + tail}
    return [blocks[n] for n in sorted(blocks)]


def extract_answers(pdf) -> dict[int, str]:
    # Ler por colunas (esquerda, depois direita): a página inteira entrelaça
    # as duas colunas e perde cabeçalhos "N Alternativa x" (era o falso 645).
    chunks = []
    for i in range(SOLUTION_PAGE_START - 1, 270):
        chunks.extend(extract_columns(pdf.pages[i]))
    text = "\n".join(chunks)
    answers = {}
    previous = 0
    pattern = re.compile(r"(?<!\d)(\d{1,3})\s+(?:I\s*[–-]\s*)?Alterna[td]iva\s+([a-e])\b", re.I)
    for match in pattern.finditer(text):
        number = int(match.group(1))
        if not 1 <= number <= 919:
            continue
        if number == previous and answers.get(number) == match.group(2).lower():
            continue  # resolução duplicada no livro (Q858)
        if number <= previous:
            number = previous + 1  # Q891 impressa/extraída como "289"
        answers[number] = match.group(2).lower()
        previous = number
    # Correções conferidas no conteúdo da resolução (cabeçalho errado no livro):
    answers[881] = "e"  # cabeçalho "d", conteúdo: plano xy
    answers[900] = "e"  # cabeçalho "d", conteúdo: 1,6 x 10-3 Wb
    answers.pop(817, None)  # discursiva a-d; "Alternativa d" é erro do livro
    # Objetivas sem cabeçalho "Alternativa" na resolução, gabarito pelo conteúdo:
    answers.update({29: "b", 314: "b", 359: "a", 674: "e", 846: "e"})
    return answers


def split_question(raw: str, number: int) -> tuple[str, str, list[str]]:
    text = re.sub(rf"^{number}\s+", "", raw).strip()
    title = f"Problema {number} de {topic_for(number)}"
    source_match = re.match(r"^\(([^)]+)\)\s*(.*)", text, re.S)
    if source_match:
        title = f"{source_match.group(1).strip()} - problema {number}"
        text = source_match.group(2).strip()
    option_matches = list(re.finditer(r"(?<!\w)([a-e])\)\s*", text, re.I))
    if len(option_matches) >= 2:
        statement = text[: option_matches[0].start()].strip()
        options_by_label = {}
        for index, option_match in enumerate(option_matches):
            label = option_match.group(1).lower()
            end = option_matches[index + 1].start() if index + 1 < len(option_matches) else len(text)
            option = text[option_match.end() : end].strip(" .\n")
            option = re.sub(r"\s+", " ", option)
            if option:
                options_by_label[label] = option
        labels = "abcd" if sorted(options_by_label) == ["a", "b", "c", "d"] else "abcde"
        options = [
            options_by_label.get(label, f"Alternativa {label.upper()} conforme a figura/página original.")
            for label in labels
        ]
    else:
        statement = text
        options = [f"Alternativa {label} conforme a figura/página original." for label in "ABCDE"]
    statement = clean_text(statement)
    if len(statement) < 30:
        statement = clean_text(text)
    return title, statement, options


def render_source_pages() -> None:
    OUT_IMAGES.mkdir(parents=True, exist_ok=True)
    pdf = pdfium.PdfDocument(str(SOURCE))
    for page_number in range(QUESTION_PAGE_START, QUESTION_PAGE_END + 1):
        output = OUT_IMAGES / f"page-{page_number:03d}.jpg"
        if output.exists():
            continue
        page = pdf[page_number - 1]
        bitmap = page.render(scale=1.6, rotation=0)
        image = bitmap.to_pil().convert("RGB")
        image.thumbnail((1000, 1400), Image.Resampling.LANCZOS)
        image.save(output, "JPEG", quality=68, optimize=True, progressive=True)


def build_questions() -> list[dict]:
    with pdfplumber.open(SOURCE) as pdf:
        blocks = extract_question_blocks(pdf)
        answers = extract_answers(pdf)

    questions = []
    for block in blocks:
        number = block["number"]
        title, statement, options = split_question(block["raw"], number)
        answer_label = answers.get(number)
        # O livro identifica as objetivas pela expressão "Alternativa X" na resolução.
        # Itens sem esse marcador são discursivos e não entram no acervo.
        if answer_label not in ANSWER_LABELS:
            continue
        answer = ANSWER_LABELS[answer_label]
        status = (
            "Objetiva incompleta"
            if any("conforme a figura/página original" in option for option in options)
            else "Importada"
        )
        questions.append(
            {
                "id": 80000000 + number,
                "code": f"Simuladão Física · Q{number}",
                "institution": "FTD",
                "institutionName": "Editora FTD",
                "edition": "Quase 2000 Problemas Resolvidos",
                "phase": "Livro de problemas resolvidos - Física",
                "year": 0,
                "number": number,
                "topic": topic_for(number),
                "level": "Médio",
                "title": title,
                "text": statement,
                "options": options,
                "answer": answer,
                "answerLabel": answer_label.upper() if answer is not None and answer_label else None,
                "status": status,
                "video": "",
                "scriptStatus": "Pendente",
                "sourcePage": block["page"],
                "sourceFile": "Simuladão: Quase 2000 Problemas Resolvidos de Física e Química - Física, José Carlos Alvarenga e Benigno Barreto Filho, Editora FTD",
                "sourceImage": f"/sources/simuladao-fisica/page-{block['page']:03d}.jpg",
                "essentialFigure": bool(re.search(r"\b(figura|gráfico|mapa|esquema|representa|mostra|abaixo|ao lado)\b", statement, re.I)),
            }
        )
    return questions


def write_typescript(questions: list[dict]) -> None:
    payload = json.dumps(questions, ensure_ascii=False, indent=2)
    OUT_TS.write_text(
        "import type { Question } from './questions';\n\n"
        "// Questões extraídas do volume de Física do Simuladão, com fonte original vinculada por página.\n"
        f"export const simuladaoQuestions: Question[] = {payload};\n",
        encoding="utf-8",
    )


def main() -> None:
    if not SOURCE.exists():
        raise FileNotFoundError(SOURCE)
    render_source_pages()
    questions = build_questions()
    if len(questions) != 677:
        raise RuntimeError(f"Esperadas 677 questões objetivas identificadas pelo gabarito; extraídas: {len(questions)}")
    write_typescript(questions)
    option_counts = {}
    for item in questions:
        option_counts[len(item["options"])] = option_counts.get(len(item["options"]), 0) + 1
    print(json.dumps({
        "questions": len(questions),
        "with_answer": sum(1 for item in questions if item["answer"] is not None),
        "without_answer": sum(1 for item in questions if item["answer"] is None),
        "option_counts": option_counts,
        "images": len(list(OUT_IMAGES.glob("page-*.jpg"))),
    }, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
