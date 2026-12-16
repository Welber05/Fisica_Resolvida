'use client';

import { useState } from 'react';

export default function ForgotForm() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [devResetPath, setDevResetPath] = useState<string | null>(null);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage('');
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email: form.get('email') }),
      });
      const data = (await response.json()) as {
        message?: string;
        devResetPath?: string;
        error?: string;
      };
      if (!response.ok) throw new Error(data.error || 'Não foi possível enviar o pedido.');
      setMessage(data.message || 'Pedido registrado.');
      setDevResetPath(data.devResetPath ?? null);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Ocorreu um erro inesperado.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <form className="email-login-form" onSubmit={submit}>
        <label>
          E-mail da conta
          <input name="email" type="email" required autoComplete="email" placeholder="voce@exemplo.com" />
        </label>
        {message && <p className="form-message success">{message}</p>}
        {devResetPath && (
          <p className="form-message success">
            Ambiente de desenvolvimento: <a href={devResetPath}>abrir link de redefinição</a>
          </p>
        )}
        <button className="auth-cta" disabled={busy}>
          {busy ? 'Enviando...' : 'Enviar link de redefinição'} <span>→</span>
        </button>
      </form>
      <div className="auth-links">
        <a href="/login">Voltar para entrar</a>
        <a href="/cadastro">Criar conta</a>
      </div>
    </>
  );
}
