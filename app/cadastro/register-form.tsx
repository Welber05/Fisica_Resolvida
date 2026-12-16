'use client';

import { useState } from 'react';

export default function RegisterForm({ showSetupToken }: { showSetupToken: boolean }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage('');
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          fullName: form.get('fullName'),
          email: form.get('email'),
          password: form.get('password'),
          passwordConfirmation: form.get('passwordConfirmation'),
          inviteCode: form.get('inviteCode'),
          setupToken: form.get('setupToken'),
        }),
      });
      const data = (await response.json()) as {
        returnTo?: string;
        inviteError?: string | null;
        error?: string;
      };
      if (!response.ok) throw new Error(data.error || 'Não foi possível criar a conta.');
      if (data.inviteError) {
        setMessage(`Conta criada, mas o código de acesso não foi aplicado: ${data.inviteError}`);
        window.setTimeout(() => {
          window.location.href = data.returnTo || '/cadastro';
        }, 2500);
        return;
      }
      window.location.href = data.returnTo || '/cadastro';
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Ocorreu um erro inesperado.');
      setBusy(false);
    }
  }

  return (
    <>
      <form className="email-login-form" onSubmit={submit}>
        <label>
          Nome completo
          <input name="fullName" required minLength={3} autoComplete="name" placeholder="Seu nome" />
        </label>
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
            minLength={8}
            autoComplete="new-password"
            placeholder="Pelo menos 8 caracteres"
          />
        </label>
        <label>
          Confirmar senha
          <input
            name="passwordConfirmation"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            placeholder="Repita a senha"
          />
        </label>
        <label>
          Código de acesso (se tiver)
          <input name="inviteCode" autoComplete="off" placeholder="Ex.: FR-XXXXXXXXXXXXXXXX" />
        </label>
        {showSetupToken && (
          <label>
            Token de configuração inicial
            <input name="setupToken" autoComplete="off" placeholder="Somente para o administrador inicial" />
          </label>
        )}
        {message && <p className="form-message error">{message}</p>}
        <button className="auth-cta" disabled={busy}>
          {busy ? 'Criando conta...' : 'Criar conta'} <span>→</span>
        </button>
      </form>
      <div className="auth-links">
        <a href="/login">Já tenho conta</a>
        <a href="/acervo">Explorar sem conta</a>
      </div>
      <small>
        Toda conta nova começa como aluno. Papéis de professor, gerente e
        administrador são liberados por código de acesso ou pela gestão.
      </small>
    </>
  );
}
