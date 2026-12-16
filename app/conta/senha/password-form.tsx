'use client';

import { useState } from 'react';

export default function PasswordForm() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage('');
    setSuccess(false);
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          currentPassword: form.get('currentPassword'),
          newPassword: form.get('newPassword'),
          newPasswordConfirmation: form.get('newPasswordConfirmation'),
        }),
      });
      const data = (await response.json()) as { message?: string; error?: string };
      if (!response.ok) throw new Error(data.error || 'Não foi possível alterar a senha.');
      setSuccess(true);
      setMessage(data.message || 'Senha alterada.');
      event.currentTarget.reset();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Ocorreu um erro inesperado.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="email-login-form" onSubmit={submit}>
      <label>
        Senha atual (se já tiver uma)
        <input name="currentPassword" type="password" autoComplete="current-password" />
      </label>
      <label>
        Nova senha
        <input
          name="newPassword"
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
          name="newPasswordConfirmation"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
        />
      </label>
      {message && (
        <p className={`form-message ${success ? 'success' : 'error'}`}>{message}</p>
      )}
      <button className="auth-cta" disabled={busy}>
        {busy ? 'Salvando...' : 'Salvar nova senha'} <span>→</span>
      </button>
      <small>Ao trocar a senha, as outras sessões da conta são encerradas.</small>
    </form>
  );
}
