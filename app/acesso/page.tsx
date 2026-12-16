import Link from 'next/link';
import { getCurrentIdentity, getOrCreateUser } from '@/lib/user-service';
import { roleLabels, statusLabels } from '@/lib/user-types';

export const dynamic = 'force-dynamic';

export default async function AccessStatusPage() {
  const identity = await getCurrentIdentity().catch(() => null);
  const user =
    identity && identity.userId !== 'local-preview-admin'
      ? await getOrCreateUser(identity).catch(() => null)
      : null;
  return (
    <main className="status-page">
      <section className="status-card">
        <div className="status-symbol" aria-hidden="true">φ</div>
        <p className="eyebrow">ACESSO</p>
        {user ? (
          <>
            <h1>Sua conta</h1>
            <p>
              {user.fullName || user.email} · {roleLabels[user.role]} ·{' '}
              {statusLabels[user.status]}
              {user.profileComplete ? '' : ' · cadastro incompleto'}
            </p>
            <strong>{user.email}</strong>
            <Link className="auth-cta" href={user.profileComplete ? '/acervo' : '/cadastro'}>
              {user.profileComplete ? 'Ir para o acervo' : 'Completar cadastro'} <span>→</span>
            </Link>
            <div className="auth-links">
              <Link href="/conta">Minha conta</Link>
              <Link href="/conta/senha">Trocar senha</Link>
            </div>
          </>
        ) : (
          <>
            <h1>Você não está conectado.</h1>
            <p>
              Entre com e-mail e senha, crie uma conta ou explore o acervo
              público sem conta.
            </p>
            <Link className="auth-cta" href="/login">
              Entrar <span>→</span>
            </Link>
            <div className="auth-links">
              <Link href="/cadastro">Criar conta</Link>
              <Link href="/acervo">Acervo público</Link>
            </div>
          </>
        )}
      </section>
    </main>
  );
}
