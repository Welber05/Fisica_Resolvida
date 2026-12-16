import AuthShell from '@/app/auth-shell';
import ForgotForm from './forgot-form';

export const dynamic = 'force-dynamic';

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      eyebrow="RECUPERAR ACESSO"
      title="Esqueci minha senha."
      description="Informe o e-mail da conta e enviaremos um link para criar uma nova senha."
    >
      <ForgotForm />
    </AuthShell>
  );
}
