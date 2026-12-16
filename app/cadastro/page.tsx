import { redirect } from 'next/navigation';
import AuthShell from '@/app/auth-shell';
import {
  getCurrentIdentity,
  getOrCreateUser,
  hasRedeemedInvite,
  isOwnerEmail,
  safeUser,
} from '@/lib/user-service';
import OnboardingForm from './onboarding-form';
import RegisterForm from './register-form';

export const dynamic = 'force-dynamic';

export default async function RegistrationPage({
  searchParams,
}: {
  searchParams: Promise<{ setup?: string }>;
}) {
  const params = await searchParams;
  const identity = await getCurrentIdentity().catch(() => null);

  if (identity && identity.userId !== 'local-preview-admin') {
    const user = await getOrCreateUser(identity).catch(() => null);
    if (user) {
      if (user.profileComplete) {
        redirect(user.role === 'admin' || user.role === 'manager' ? '/painel' : '/acervo');
      }
      const requiresInvite =
        user.role === 'user' &&
        !isOwnerEmail(user.email) &&
        !(await hasRedeemedInvite(user.id).catch(() => false));
      return <OnboardingForm initialUser={safeUser(user)} requiresInvite={requiresInvite} />;
    }
  }

  return (
    <AuthShell
      eyebrow="CRIAR CONTA"
      title="Comece a estudar."
      description="Crie sua conta com e-mail e senha. Depois você completa o perfil e, se tiver, usa o código de acesso da sua turma ou escola."
    >
      <RegisterForm showSetupToken={params.setup === '1'} />
    </AuthShell>
  );
}
