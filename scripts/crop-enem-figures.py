"""Recorta figuras das páginas-fonte do ENEM (public/sources/enem-*/page-*.png).

Localiza o cabeçalho "QUESTÃO N" por OCR (RapidOCR), delimita o bloco da
questão na coluna e detecta faixas de figura por componentes conectados
grandes (gráficos, diagramas, tabelas), que se distinguem das linhas de
texto. Cada faixa vira um SVG com o recorte PNG embutido em base64 (formato
aceito pelo envio ao GitHub), em public/sources/enem-AAAA/figures/.

Uso: PYTHONPATH=~/.local/lib/python3.12/site-packages python3 scripts/crop-enem-figures.py
Requer: rapidocr-onnxruntime, opencv-python-headless, pillow, numpy.
Saída: scripts/enem-figure-crops.json com {id: [caminhos]} e relatório.
"""
from __future__ import annotations

import base64
import io
import json
import os
import re
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image
from rapidocr_onnxruntime import RapidOCR

ROOT = Path(__file__).resolve().parents[1]
VISUAL = re.compile(
    r"\b(figura|imagem|gráfico|grafico|diagrama|esquema|ilustra|tabela|quadro|tirinha|fotografia|mapa)\b",
    re.I,
)
SHARD = os.environ.get("SHARD", "0/1")
CACHE = Path(f"/tmp/enem-ocr-headings-{SHARD.replace(chr(47), chr(45))}.json")
engine = RapidOCR()


def load_questions(name: str):
    text = (ROOT / "app" / name).read_text(encoding="utf-8")
    return json.loads(text[text.index("= [") + 2 : text.rindex("];") + 1])


def headings(path: Path, cache: dict):
    """Localiza cabeçalhos pela barra cinza do título + OCR só da faixa.

    O OCR completo da página é lento; a barra cinza ao lado de
    "QUESTÃO N" é detectável por componentes e a faixa do título é
    lida com reconhecimento direto. Sem barra (layout antigo), cai
    para o OCR completo reduzido.
    """
    key = str(path.relative_to(ROOT))
    if key in cache:
        return [tuple(h) for h in cache[key]]
    image = Image.open(path).convert("RGB")
    rgb = np.array(image).astype(int)
    gray = rgb.mean(axis=2)
    # Barra do título: cinza ou amarelo-claro, nem branca nem preta.
    mask = ((gray > 90) & (255 - rgb.min(axis=2) > 28)).astype("uint8")
    count, _lab, stats, _cents = cv2.connectedComponentsWithStats(mask, 8)
    found = []
    for i in range(1, count):
        x, y, w, h, area = (int(v) for v in stats[i])
        if not (100 < w < 520 and 4 <= h <= 24 and area > 240):
            continue
        strip = image.crop((max(0, x - 175), max(0, y - 7), x + 5, y + h + 14))
        result, _ = engine(np.array(strip), use_det=False, use_cls=False)
        text = result[0][0].upper() if result else ""
        match = re.search(r"QUEST\w*\s*(\d{2,3})", text)
        if match:
            found.append((int(match.group(1)), max(0, x - 175), y - 4, x, y + h + 6))
    if not found:
        scale = 750 / image.width
        small = image.resize((750, int(image.height * scale)))
        result, _ = engine(np.array(small))
        for box, txt, _conf in result or []:
            match = re.search(r"QUEST\w*\s*(\d{2,3})", txt.upper())
            if match:
                xs = [p[0] / scale for p in box]
                ys = [p[1] / scale for p in box]
                found.append((int(match.group(1)), min(xs), min(ys), max(xs), max(ys)))
    found.sort(key=lambda h: (h[2], h[1]))
    cache[key] = found
    CACHE.write_text(json.dumps(cache), encoding="utf-8")
    return found


def figure_bands(path: Path, qnum: int, cache: dict):
    image = Image.open(path).convert("L")
    width, height = image.size
    heads = headings(path, cache)
    current = [h for h in heads if h[0] == qnum or h[0] + 100 == qnum]
    if not current:
        # Reserva: OCR completo da página (layouts sem barra no título).
        key = str(path.relative_to(ROOT)) + "#full"
        if key in cache:
            heads = [tuple(h) for h in cache[key]]
        else:
            scale = 750 / width
            small = Image.open(path).convert("RGB").resize(
                (750, int(height * scale))
            )
            result, _ = engine(np.array(small))
            heads = []
            for box, txt, _conf in result or []:
                match = re.search(r"QUEST\w*\s*(\d{2,3})", txt.upper())
                if match:
                    xs = [pt[0] / scale for pt in box]
                    ys = [pt[1] / scale for pt in box]
                    heads.append(
                        (int(match.group(1)), min(xs), min(ys), max(xs), max(ys))
                    )
            cache[key] = heads
            CACHE.write_text(json.dumps(cache), encoding="utf-8")
        current = [h for h in heads if h[0] == qnum or h[0] + 100 == qnum]
    if not current:
        return [], "cabeçalho não localizado por OCR"
    _, hx, hy, _, hy2 = current[0]
    left = hx < width * 0.45
    right_heads = [h for h in heads if h[1] >= width * 0.45]
    if not right_heads and left:
        x0, x1 = int(width * 0.04), int(width * 0.96)
    elif left:
        x0, x1 = int(width * 0.04), int(width * 0.495)
    else:
        x0, x1 = int(width * 0.505), int(width * 0.96)
    below = [
        h[2] for h in heads
        if h[0] != qnum and (h[1] < width * 0.45) == left and h[2] > hy + 10
    ]
    y0 = int(hy2 + 4)
    y1 = int(min(below) if below else height * 0.955)
    ink = np.array(image) < 180
    sub = ink[y0:y1, x0:x1]
    count, _lab, stats, _cents = cv2.connectedComponentsWithStats(
        sub.astype("uint8"), 8
    )
    fig_rows = np.zeros(sub.shape[0], bool)
    for i in range(1, count):
        _x, y, w, h, area = (int(v) for v in stats[i])
        # Moldura/divisória da página: fina, altíssima e encostada na borda.
        if w <= 2 and h > 200:
            continue
        if w < 8 and h > 200 and (_x <= 14 or _x + w >= sub.shape[1] - 14):
            continue
        if h <= 6 and w > 200:
            continue
        # Barra sólida da margem (identificação do caderno).
        if area > 0.9 * w * h and h > 70 and (_x < 30 or _x + w > sub.shape[1] - 30):
            continue
        if (h >= 26 or w >= 90 or area >= 900) and not (
            w > sub.shape[1] * 0.75 and h < 8
        ):
            fig_rows[y : y + h] = True
    def cluster(gap):
        out, start, last = [], None, None
        for y, value in enumerate(fig_rows):
            if value:
                if start is None:
                    start = last = y
                elif y - last <= gap:
                    last = y
                else:
                    out.append((start, last))
                    start = last = y
        if start is not None:
            out.append((start, last))
        return out

    clusters = cluster(20)
    if clusters and max(e - s for s, e in clusters) > 0.92 * (y1 - y0):
        clusters = cluster(7)
    bands = []
    for start, end in clusters:
        if end - start < 35:
            continue
        s2, e2 = max(0, start - 8), min(sub.shape[0], end + 9)
        band = sub[s2:e2]
        cols = np.where(band.any(axis=0))[0]
        if len(cols) == 0 or band.sum() < 250:
            continue
        bx0 = max(0, int(cols.min()) - 8)
        bx1 = min(sub.shape[1], int(cols.max()) + 9)
        bands.append((x0 + bx0, y0 + s2, x0 + bx1, y0 + e2))
    # Faixa que cobre quase todo o bloco é a página disfarçada: rejeita.
    bands = [b for b in bands if b[3] - b[1] < 0.92 * (y1 - y0)]
    if not bands:
        return [], "nenhuma faixa de figura detectada"
    return bands, ""


def save_svg(crop: Image.Image, target: Path):
    buffer = io.BytesIO()
    crop.save(buffer, "PNG", optimize=True)
    encoded = base64.b64encode(buffer.getvalue()).decode()
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{crop.width}" '
        f'height="{crop.height}" viewBox="0 0 {crop.width} {crop.height}">'
        f'<image width="{crop.width}" height="{crop.height}" '
        f'href="data:image/png;base64,{encoded}"/></svg>',
        encoding="utf-8",
    )


def main():
    cache = json.loads(CACHE.read_text()) if CACHE.exists() else {}
    questions = load_questions("enem-questions.ts")
    targets = [
        q for q in questions
        if q["essentialFigure"]
        or VISUAL.search(q["text"])
        or any(o.startswith("[") for o in q["options"])
    ]
    shard_index, shard_total = (int(v) for v in SHARD.split("/"))
    targets = [q for i, q in enumerate(targets) if i % shard_total == shard_index]
    mapping, failures = {}, []
    for q in targets:
        source = ROOT / "public" / q["sourceImage"].lstrip("/")
        if not source.exists():
            failures.append((q["code"], "página-fonte ausente"))
            continue
        existing = sorted(
            (ROOT / "public" / "sources" / f"enem-{q['year']}" / "figures").glob(
                f"q-{q['number']:03d}*.svg"
            )
        )
        if existing:
            mapping[str(q["id"])] = [
                "/" + e.relative_to(ROOT / "public").as_posix() for e in existing
            ]
            continue
        bands, reason = figure_bands(source, q["number"], cache)
        if not bands:
            failures.append((q["code"], reason))
            continue
        page = Image.open(source).convert("RGB")
        paths = []
        for index, band in enumerate(bands, 1):
            suffix = "" if len(bands) == 1 else f"-{index}"
            target = (
                ROOT / "public" / "sources" / f"enem-{q['year']}" / "figures"
                / f"q-{q['number']:03d}{suffix}.svg"
            )
            save_svg(page.crop(band), target)
            paths.append("/" + target.relative_to(ROOT / "public").as_posix())
        mapping[str(q["id"])] = paths
        print(q["code"], len(paths), "recorte(s)", flush=True)
    (ROOT / "scripts" / "enem-figure-crops.json" if SHARD == "0/1" else f"enem-figure-crops-{SHARD.replace(chr(47), chr(45))}.json").write_text(
        json.dumps(mapping, ensure_ascii=False, indent=1), encoding="utf-8"
    )
    print(f"\n{len(mapping)} de {len(targets)} questões visuais com recorte.")
    for code, reason in failures:
        print("SEM RECORTE:", code, "-", reason)


if __name__ == "__main__":
    main()
