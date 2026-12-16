import { NextResponse } from 'next/server';
import { clientIp } from '@/lib/local-auth';
import { requestPasswordReset } from '@/lib/password-auth';
import { assertSameOrigin, jsonError } from '@/lib/validation';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const body = (await request.json()) as Record<string, unknown>;
    const { devResetPath } = await requestPasswordReset(body.email, clientIp(request), request);
    // Generic answer either way: never reveal whether the e-mail exists.
    return NextResponse.json({
      ok: true,
      message:
        'Se existir uma conta com esse e-mail, enviaremos um link para redefinir a senha.',
      ...(devResetPath ? { devResetPath } : {}),
    });
  } catch (error) {
    return jsonError(error);
  }
}
