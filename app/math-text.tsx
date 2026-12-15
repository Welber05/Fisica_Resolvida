'use client';

import katex from 'katex';
import { Fragment, useMemo } from 'react';

/**
 * Renderiza texto com fórmulas LaTeX inline delimitadas por $...$.
 * - Texto sem $ é exibido exatamente como está.
 * - "R$" (moeda) nunca é interpretado como início de fórmula.
 * - Fórmula inválida ou $ sem fechamento cai para o texto original,
 *   sem quebrar a página.
 */
export function MathText({ text }: { text: string }) {
  const parts = useMemo(() => splitMath(text), [text]);
  return (
    <>
      {parts.map((part, index) =>
        part.math ? (
          <span
            key={index}
            dangerouslySetInnerHTML={{ __html: part.html }}
          />
        ) : (
          <Fragment key={index}>{part.text}</Fragment>
        ),
      )}
    </>
  );
}

type Part = { math: false; text: string } | { math: true; html: string };

function splitMath(text: string): Part[] {
  if (!text.includes('$')) return [{ math: false, text }];
  const parts: Part[] = [];
  let rest = text;
  while (rest.length > 0) {
    const start = findMathStart(rest);
    if (start === -1) {
      parts.push({ math: false, text: rest });
      break;
    }
    const end = rest.indexOf('$', start + 1);
    if (end === -1) {
      parts.push({ math: false, text: rest });
      break;
    }
    const tex = rest.slice(start + 1, end);
    if (!tex.trim() || tex.includes('\n')) {
      // $ vazio ou multilinha: não é fórmula, trata como texto.
      parts.push({ math: false, text: rest.slice(0, start + 1) });
      rest = rest.slice(start + 1);
      continue;
    }
    let html: string | null = null;
    try {
      html = katex.renderToString(tex, {
        throwOnError: true,
        strict: 'ignore',
      });
    } catch {
      html = null;
    }
    if (html === null) {
      parts.push({ math: false, text: rest.slice(0, end + 1) });
    } else {
      if (start > 0) parts.push({ math: false, text: rest.slice(0, start) });
      parts.push({ math: true, html });
    }
    rest = rest.slice(end + 1);
  }
  return parts;
}

/** Índice do próximo $ que pode abrir fórmula (ignora "R$" de moeda). */
function findMathStart(text: string): number {
  let index = text.indexOf('$');
  while (index !== -1) {
    const before = index > 0 ? text[index - 1] : '';
    const after = text[index + 1] ?? '';
    // R$ 100, R$100: moeda, não fórmula.
    if (before === 'R' && /[\s\d]/.test(after)) {
      index = text.indexOf('$', index + 1);
      continue;
    }
    return index;
  }
  return -1;
}
