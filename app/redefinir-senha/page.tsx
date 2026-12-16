import AuthShell from '@/app/auth-shell';
import ResetForm from './reset-form';

export const dynamic = 'force-dynamic';

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const params = await searchParams;
  return (
    <AuthShell
      eyebrow="NOVA SENHA"
      title="Defina sua senha."
      description="Crie uma senha nova para a sua conta. Se a conta ainda não tinha senha, este link também serve para definir a primeira."
    >
      <ResetForm token={params.token ?? ''} />
    </AuthShell>
  );
}
