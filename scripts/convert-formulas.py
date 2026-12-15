#!/usr/bin/env python3
"""Converte fórmulas achatadas (Unicode/texto) do acervo para LaTeX $...$.

Regras conservadoras, só de notação (não inventa conteúdo):
- Alternativa que é fórmula pura (curta, sem palavras de frase) vira $...$
  inteira, com frações a/b -> \\frac, √ -> \\sqrt, super/subscritos
  Unicode -> ^{}/_{}, gregas -> comandos, sen/tg -> \\operatorname.
- Em enunciados e alternativas-frase, só padrões inequívocos são
  envolvidos em $...$: "N x 10<exp>" (ex.: 6,0 x 10-6, 3,0 x 108),
  √(...), √número, token com super/subscrito Unicode (v², P₀),
  f_d, a^(3/2), letra grega isolada.
- "R$" (moeda) nunca é tocado. Casos ambíguos ficam como estão e são
  listados no relatório (stdout em JSON).

Uso: python3 scripts/convert-formulas.py [--dry-run]
"""
import json
import re
import sys
from collections import Counter

FILES = ["app/questions.ts", "app/enem-questions.ts", "app/simuladao-questions.ts", "app/kuadro-physics-questions.ts", "app/ama-questions.ts"]

GREEK = {
    "α": r"\alpha", "β": r"\beta", "γ": r"\gamma", "δ": r"\delta",
    "ε": r"\varepsilon", "ζ": r"\zeta", "η": r"\eta", "θ": r"\theta",
    "λ": r"\lambda", "μ": r"\mu", "µ": r"\mu", "π": r"\pi",
    "ρ": r"\rho", "σ": r"\sigma", "τ": r"\tau", "φ": r"\phi",
    "ω": r"\omega", "Δ": r"\Delta", "Ω": r"\Omega", "Φ": r"\Phi",
    "ℓ": r"\ell", "∞": r"\infty",
}
SUPER = dict(zip("⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ᴺ", "0123456789-+N"))
SUB = dict(zip("₀₁₂₃₄₅₆₇₈₉", "0123456789"))
ALLOWED_WORDS = {
    "sen", "cos", "tg", "tan", "log", "ln", "exp", "arcsen", "arccos",
    "arctan", "arcsin", "lim", "min", "max", "km", "min", "mol",
}
MATH_HINT = re.compile(r"[√²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉θρΔλμπωαβγφεΩℓ≤≥≠·½¼¾^_]|=|/|\bx\s*10")


def convert_inside(tex: str) -> str:
    """Converte notação achatada para LaTeX (sem os $)."""
    s = tex.strip()
    s = s.replace("½", r"\frac{1}{2}").replace("¼", r"\frac{1}{4}")
    s = s.replace("¾", r"\frac{3}{4}")
    # expoente achatado: 6,0 x 10-6 / 3,0 x 108 / 2 x 1015
    s = re.sub(r"(\d+(?:,\d+)?)\s*x\s*10(-?\d{1,2})(?!\d)",
               lambda m: f"{m.group(1)} \\times 10^{{{m.group(2)}}}", s)
    s = re.sub(r"\bx\s*10(-?\d{1,2})(?!\d)",
               lambda m: rf"\times 10^{{{m.group(1)}}}", s)
    # raiz com parênteses/chaves balanceados
    s = convert_sqrt(s)
    # a^(3/2) -> a^{3/2}
    s = re.sub(r"\^\(([^()]*)\)", r"^{\1}", s)
    # ~r -> \tilde{r}
    s = re.sub(r"~([A-Za-z])", r"\\tilde{\1}", s)
    # super/subscritos Unicode
    s = re.sub(r"[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ᴺ]+",
               lambda m: "^{" + "".join(SUPER[c] for c in m.group()) + "}", s)
    s = re.sub(r"[₀₁₂₃₄₅₆₇₈₉]+",
               lambda m: "_{" + "".join(SUB[c] for c in m.group()) + "}", s)
    # frações simples token/token (repete p/ casos encadeados simples)
    for _ in range(3):
        new = re.sub(
            r"(\([^()]*\)(?:\^\{[^}]*\})?|[A-Za-z0-9]+(?:\^\{[^}]*\}|_\{[^}]*\})?|[A-Za-z]+)"
            r"\s*/\s*"
            r"(\([^()]*\)(?:\^\{[^}]*\})?|[A-Za-z0-9]+(?:\^\{[^}]*\}|_\{[^}]*\})?)",
            lambda m: r"\frac{" + strip_parens(m.group(1)) + "}{"
                      + strip_parens(m.group(2)) + "}",
            s)
        if new == s:
            break
        s = new
    # funções trigonométricas em português
    s = re.sub(r"\barcsen\b", r"\\operatorname{arcsen}", s)
    s = re.sub(r"\barccos\b", r"\\arccos", s)
    s = re.sub(r"\bsen\b", r"\\operatorname{sen}", s)
    s = re.sub(r"\btg\b", r"\\operatorname{tg}", s)
    s = re.sub(r"\bcos\b", r"\\cos", s)
    s = re.sub(r"\btan\b", r"\\tan", s)
    s = re.sub(r"\blog\b", r"\\log", s)
    for ch, cmd in GREEK.items():
        s = s.replace(ch, cmd + " ")
    s = s.replace("−", "-").replace("–", "-").replace("·", r"\cdot ")
    s = s.replace("≤", r"\le ").replace("≥", r"\ge ").replace("≠", r"\ne ")
    s = re.sub(r"°C(?:-1|\^\{-1\})", lambda m: r"{}^\circ\mathrm{C}^{-1}", s)
    s = s.replace("°", r"^{\circ}").replace("%", r"\%")
    s = s.replace("×", r"\times ")
    s = re.sub(r"_(\\frac\{[^{}]*\}\{[^{}]*\})",
               lambda m: "_{" + m.group(1) + "}", s)
    s = re.sub(r"\s+", " ", s).strip()
    # espaço desnecessário antes de ^ _ } )
    s = re.sub(r"\s+([\^_}\)])", r"\1", s)
    s = re.sub(r"([\(\{])\s+", r"\1", s)
    return s


def strip_parens(tok: str) -> str:
    tok = tok.strip()
    if tok.startswith("(") and tok.endswith(")"):
        return tok[1:-1]
    return tok


def convert_sqrt(s: str) -> str:
    out, i = [], 0
    while i < len(s):
        if s[i] == "√":
            j = i + 1
            while j < len(s) and s[j] == " ":
                j += 1
            if j < len(s) and s[j] in "({":
                close = ")" if s[j] == "(" else "}"
                depth, k = 0, j
                while k < len(s):
                    if s[k] == s[j]:
                        depth += 1
                    elif s[k] == close:
                        depth -= 1
                        if depth == 0:
                            break
                    k += 1
                if k < len(s):
                    inner = convert_inside(s[j + 1:k])
                    out.append(r"\sqrt{" + inner + "}")
                    i = k + 1
                    continue
            m = re.match(r"\d+(?:,\d+)?", s[j:])
            if m:
                out.append(r"\sqrt{" + m.group() + "}")
                i = j + m.end()
                continue
            out.append("√")
            i += 1
        else:
            out.append(s[i])
            i += 1
    return "".join(out)


def is_pure_formula(text: str) -> bool:
    t = text.strip().rstrip(".")
    if not t or len(t) > 70 or "$" in t:
        return False
    if not MATH_HINT.search(t):
        return False
    words = re.findall(r"[A-Za-zÀ-ÿ]{3,}", t)
    return all(w.lower() in ALLOWED_WORDS for w in words)


def wrap(tex: str) -> str:
    return "$" + convert_inside(tex) + "$"


def convert_inline(text: str, ambiguous: list) -> str:
    """Envolve só padrões inequívocos dentro de texto corrido."""
    if "$" in text:
        return text
    s = text
    # N x 10<exp>
    s = re.sub(r"\d+(?:,\d+)?\s*x\s*10\s*-\s*\d{1,2}(?!\d)",
               lambda m: wrap(re.sub(r"10\s*-\s*", "10-", m.group())), s)
    s = re.sub(r"\d+(?:,\d+)?\s*x\s*10-?\d{1,2}(?!\d)",
               lambda m: wrap(m.group()), s)
    # √( ... ) balanceado e √número
    s = wrap_balanced_sqrt(s)
    s = re.sub(r"√\s*\d+(?:,\d+)?", lambda m: wrap(m.group()), s)
    s = re.sub(r"√\s*[A-Za-zα-ωΑ-Ωµμ]\b", lambda m: wrap(m.group()), s)
    if "√" in s:
        ambiguous.append(("raiz-sem-parenteses", text[:100]))
    # token com super/subscrito Unicode: v², P₀, 10⁻⁶, A²
    s = re.sub(r"\b[A-Za-z]{1,3}[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ᴺ]+|\b\d+[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ᴺ]+|\)[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ᴺ]+",
               lambda m: wrap(m.group()), s)
    s = re.sub(r"\b[A-Za-z]{1,2}[₀₁₂₃₄₅₆₇₈₉]+",
               lambda m: wrap(m.group()), s)
    # f_d, a^(3/2)
    s = re.sub(r"\b[A-Za-z]_[A-Za-z0-9]\b", lambda m: wrap(m.group()), s)
    s = re.sub(r"\b[A-Za-z]\^\([^()]*\)", lambda m: wrap(m.group()), s)
    # letra grega isolada
    s = re.sub(r"(?<=[\s(])[" + "".join(GREEK) + r"](?=[\s,.;:)])",
               lambda m: wrap(m.group()), s)
    if re.search(r"\bx\s*10(?![-\d])", s):
        ambiguous.append(("x-10-sem-expoente", text[:100]))
    return s


def wrap_balanced_sqrt(s: str) -> str:
    out, i = [], 0
    while i < len(s):
        if s[i] == "√":
            j = i + 1
            while j < len(s) and s[j] == " ":
                j += 1
            if j < len(s) and s[j] == "(":
                depth, k = 0, j
                while k < len(s):
                    if s[k] == "(":
                        depth += 1
                    elif s[k] == ")":
                        depth -= 1
                        if depth == 0:
                            break
                    k += 1
                if k < len(s):
                    out.append(wrap(s[i:k + 1]))
                    i = k + 1
                    continue
        out.append(s[i])
        i += 1
    return "".join(out)


def convert_field(text: str, is_option: bool, ambiguous: list) -> str:
    if "$" in text or "R$" in text and not MATH_HINT.search(text.replace("R$", "")):
        # com R$ e sem outra matemática: não toca; com matemática, inline
        # protege o R$ porque nenhum padrão casa com ele.
        if "$" in text:
            return text
    if is_option and is_pure_formula(text):
        suffix = "." if text.rstrip().endswith(".") else ""
        return wrap(text.rstrip().rstrip(".")) + suffix
    return convert_inline(text, ambiguous)


def process(path: str, dry: bool):
    src = open(path, encoding="utf-8").read()
    stats = Counter()
    examples, ambiguous = [], []

    def handle(raw: str, is_option: bool) -> str:
        text = json.loads('"' + raw + '"')
        new = convert_field(text, is_option, ambiguous)
        if new != text:
            stats["options" if is_option else "texts"] += 1
            if len(examples) < 8:
                examples.append([text[:110], new[:140]])
        return json.dumps(new, ensure_ascii=False)

    # enunciados
    src = re.sub(r'("text":\s*)"((?:[^"\\]|\\.)*)"',
                 lambda m: m.group(1) + handle(m.group(2), False), src)
    # alternativas
    def options_block(m):
        inner = re.sub(r'"((?:[^"\\]|\\.)*)"',
                       lambda mm: handle(mm.group(1), True), m.group(1))
        return '"options": [' + inner + "]"
    src = re.sub(r'"options":\s*\[(.*?)\]', options_block, src, flags=re.S)
    if not dry:
        open(path, "w", encoding="utf-8").write(src)
    return {"file": path, "changed": dict(stats), "examples": examples,
            "ambiguous_count": len(ambiguous),
            "ambiguous_sample": ambiguous[:10]}


if __name__ == "__main__":
    dry = "--dry-run" in sys.argv
    print(json.dumps([process(f, dry) for f in FILES],
                     ensure_ascii=False, indent=1))
