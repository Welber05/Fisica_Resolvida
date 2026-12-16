import { redirect } from 'next/navigation';
import AuthShell from '@/app/auth-shell';
import {
  chatGPTSignInPath,
  safeReturnPath,
  trustsChatGPTAuthHeaders,
} from '@/app/chatgpt-auth';
import { getCurrentIdentity } from '@/lib/user-service';
import LoginForm from './login-form';

export const dynamic = 'force-dynamic';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ return_to?: string }>;
}) {
  const params = await searchParams;
  const returnTo = safeReturnPath(params.return_to, '/acervo');
  const identity = await getCurrentIdentity().catch(() => null);
  if (identity && identity.userId !== 'local-preview-admin') redirect(returnTo);
  return (
    <AuthShell
      eyebrow="ENTRAR"
      title="Bem-vindo de volta."
      description="Entre com seu e-mail e senha para guardar progresso, escolas e permissões."
    >
      <LoginForm
        returnTo={returnTo}
        chatGPTSignInHref={trustsChatGPTAuthHeaders() ? chatGPTSignInPath(returnTo) : null}
      />
    </AuthShell>
  );
}
