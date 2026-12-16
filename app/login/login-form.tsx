'use client';

import { useState } from 'react';

export default function LoginForm({
  returnTo,
  chatGPTSignInHref,
}: {
  returnTo: string;
  chatGPTSignInHref: string | null;
}) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage('');
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          email: form.get('email'),
          password: form.get('password'),
          returnTo,
        }),
      });
      const data = (await response.json()) as { returnTo?: string; error?: string };
      if (!response.ok) throw new Error(data.error || 'Não foi possível entrar.');
      window.location.href = data.returnTo || '/acervo';
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Ocorreu um erro inesperado.');
      setBusy(false);
    }
  }

  return (
    <>
      <form className="email-login-form" onSubmit={submit}>
        <label>
          E-mail
          <input name="email" type="email" required autoComplete="email" placeholder="voce@exemplo.com" />
        </label>
        <label>
          Senha
          <input
            name="password"
            type="password"
            required
            autoComplete="current-password"
            placeholder="Sua senha"
          />
        </label>
        {message && <p className="form-message error">{message}</p>}
        <button className="auth-cta" disabled={busy}>
          {busy ? 'Entrando...' : 'Entrar'} <span>→</span>
        </button>
      </form>
      <div className="auth-links">
        <a href="/esqueci-senha">Esqueci minha senha</a>
        <a href="/cadastro">Criar conta</a>
      </div>
      {chatGPTSignInHref && (
        <>
          <div className="login-divider">
            <span>ou</span>
          </div>
          <a className="auth-cta secondary" href={chatGPTSignInHref}>
            Entrar com ChatGPT <span>→</span>
          </a>
        </>
      )}
      <small>
        O acervo continua público: você pode estudar sem conta. A conta guarda
        seu progresso, escolas e permissões.
      </small>
    </>
  );
}
