#!/usr/bin/env python3
"""Classificação determinística do acervo Kuadro em matrizes educacionais."""

from __future__ import annotations

import json
import re
import unicodedata
from collections import Counter
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "app" / "kuadro-physics-questions.ts"


def normalized(value: str) -> str:
    value = unicodedata.normalize("NFKD", value.casefold())
    return "".join(char for char in value if not unicodedata.combining(char))


def has(text: str, *terms: str) -> bool:
    return any(normalized(term) in text for term in terms)


def classify(question: dict) -> None:
    topic = normalized(str(question.get("topic") or ""))
    text = normalized(" ".join(str(question.get(key) or "") for key in ("title", "text", "topic")))

    waves = has(topic, "onda", "ondulatoria", "acustica", "mhs", "oscil", "interferencia", "difracao", "doppler")
    optics = has(topic, "optica", "luz", "espelho", "lente", "refracao", "cor", "prisma", "fotograf")
    radiation = has(topic, "fisica moderna", "quant", "fotoeletrico", "radiacao", "radioativ", "atomo", "relatividade")
    electricity = has(topic, "eletr", "circuit", "corrente", "resistor", "capacitor", "gerador", "ohm")
    magnetism = has(topic, "magnet", "inducao", "eletromagnet", "eletroima")
    thermal = has(topic, "calor", "term", "gas", "dilatacao", "carnot", "mudancas de fase", "clapeyron")
    mechanics = has(topic, "cinemat", "dinam", "movimento", "newton", "forca", "gravita", "colis", "impulso", "quantidade de movimento", "estatica", "equilibrio", "lancamento", "velocidade", "aceleracao")
    energy = has(topic, "energia", "trabalho", "potencia", "rendimento") or has(text, "conservacao da energia", "energia mecanica")
    fluids = has(topic, "hidro", "fluido", "pressao", "arquimedes", "bernoulli")
    graph_data = has(topic, "analise grafica", "media", "funcao") or has(text, "grafico", "tabela", "dados experimentais")
    experimental = has(text, "experimento", "laboratorio", "medida", "medicao", "incerteza", "procedimento experimental")
    technology = has(text, "tecnologia", "dispositivo", "aparelho", "sensor", "equipamento", "sistema tecnologico")
    computing = has(text, "computador", "software", "algoritmo", "programa computacional", "simulacao", "dados digitais", "robo", "robotica", "inteligencia artificial")

    bncc: list[str] = []
    if energy or thermal or mechanics or fluids:
        bncc.append("EM13CNT101")
    if waves or optics or radiation:
        bncc.append("EM13CNT103")
    if electricity or magnetism:
        bncc.append("EM13CNT106")
    if graph_data or mechanics or has(topic, "fisica geral", "analise dimensional"):
        bncc.append("EM13CNT201")
    if experimental:
        bncc.append("EM13CNT301")
    question["bnccCodes"] = list(dict.fromkeys(bncc))[:2] or ["EM13CNT201"]

    computer_codes: list[str] = []
    if computing and has(text, "simulacao", "modelo computacional", "previsao"):
        computer_codes.append("EM13CO11")
    if computing and graph_data:
        computer_codes.extend(["EM13CO12", "EM13CO13"])
    if has(text, "robo", "robotica", "microcontrolador", "sensor"):
        computer_codes.append("EM13CO16")
    if computing and technology:
        computer_codes.append("EM13CO09")
    if has(text, "inteligencia artificial"):
        computer_codes.append("EM13CO10")
    question["computingSkillCodes"] = list(dict.fromkeys(computer_codes))[:2]

    enem: list[str] = []
    if waves:
        enem.append("CN-H1")
    if electricity:
        enem.append("CN-H5")
    if has(text, "manual", "instalacao", "instrucoes"):
        enem.append("CN-H6")
    if experimental:
        enem.append("CN-H19")
    if graph_data:
        enem.append("CN-H17")
    if mechanics or fluids:
        enem.append("CN-H20")
    if thermal or magnetism or electricity:
        enem.append("CN-H21")
    if radiation or optics:
        enem.append("CN-H22")
    if energy:
        enem.append("CN-H23")
    if technology and not enem:
        enem.append("CN-H2")
    question["enemDescriptorCodes"] = list(dict.fromkeys(enem))[:2] or ["CN-H17"]

    paebes: list[str] = []
    if mechanics and has(topic, "newton", "dinam", "forca", "atrito"):
        paebes.append("F_790D")
    if energy:
        paebes.append("F_570D")
    if has(topic, "cor", "cores", "dispersao luminosa") or has(text, "cor da luz", "cores dos objetos"):
        paebes.append("F_491D")
    if has(topic, "gravita", "kepler") and has(text, "universo", "cosmolog", "origem"):
        paebes.append("F_470D")
    if technology and has(text, "impacto", "consequencia", "ambiente", "sociedade"):
        paebes.append("F_591D")
    question["paebesDescriptorCodes"] = list(dict.fromkeys(paebes))[:2]


def main() -> None:
    content = SOURCE.read_text(encoding="utf-8")
    match = re.search(r"export const kuadroPhysicsQuestions: Question\[\] = (\[.*\]);\s*$", content, re.DOTALL)
    if not match:
        raise SystemExit("Acervo gerado não encontrado")
    questions = json.loads(match.group(1))
    for question in questions:
        classify(question)
    payload = json.dumps(questions, ensure_ascii=False, indent=2)
    SOURCE.write_text(
        "import type { Question } from './questions';\n\n"
        "// Gerado e classificado pelos scripts de importação. Não edite manualmente.\n"
        f"export const kuadroPhysicsQuestions: Question[] = {payload};\n",
        encoding="utf-8",
    )
    print(json.dumps({
        "questions": len(questions),
        "bncc": dict(Counter(code for q in questions for code in q["bnccCodes"])),
        "computing": dict(Counter(code for q in questions for code in q["computingSkillCodes"])),
        "enem": dict(Counter(code for q in questions for code in q["enemDescriptorCodes"])),
        "paebes": dict(Counter(code for q in questions for code in q["paebesDescriptorCodes"])),
    }, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
