import AuthShell from '@/app/auth-shell';
import { requirePageUser } from '@/lib/user-service';
import PasswordForm from './password-form';

export const dynamic = 'force-dynamic';

export default async function ChangePasswordPage() {
  const { user } = await requirePageUser('/conta/senha', { allowIncomplete: true });
  return (
    <AuthShell
      eyebrow="MINHA CONTA"
      title="Senha da conta."
      description={`Defina ou troque a senha de ${user.email}. Se a conta ainda não tinha senha, deixe o campo de senha atual em branco.`}
    >
      <PasswordForm />
      <div className="auth-links">
        <a href="/conta">Voltar para minha conta</a>
        <a href="/acervo">Acervo</a>
      </div>
    </AuthShell>
  );
}
