'use client';

import { useState } from 'react';

export default function ResetForm({ token }: { token: string }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage('');
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          token,
          password: form.get('password'),
          passwordConfirmation: form.get('passwordConfirmation'),
        }),
      });
      const data = (await response.json()) as { returnTo?: string; error?: string };
      if (!response.ok) throw new Error(data.error || 'Não foi possível redefinir a senha.');
      window.location.href = data.returnTo || '/acervo';
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Ocorreu um erro inesperado.');
      setBusy(false);
    }
  }

  if (!token) {
    return (
      <>
        <p className="form-message error">Link incompleto. Solicite um novo link de redefinição.</p>
        <div className="auth-links">
          <a href="/esqueci-senha">Solicitar novo link</a>
          <a href="/login">Entrar</a>
        </div>
      </>
    );
  }

  return (
    <>
      <form className="email-login-form" onSubmit={submit}>
        <label>
          Nova senha
          <input
            name="password"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            placeholder="Pelo menos 8 caracteres"
          />
        </label>
        <label>
          Confirmar nova senha
          <input
            name="passwordConfirmation"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            placeholder="Repita a nova senha"
          />
        </label>
        {message && <p className="form-message error">{message}</p>}
        <button className="auth-cta" disabled={busy}>
          {busy ? 'Salvando...' : 'Definir nova senha'} <span>→</span>
        </button>
      </form>
      <small>O link vale por 1 hora e só pode ser usado uma vez. Ao concluir, você já entra na conta.</small>
    </>
  );
}
