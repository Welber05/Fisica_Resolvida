import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import {
  LOCAL_SESSION_COOKIE,
  sessionCookieOptions,
  sessionIdFromCookie,
} from '@/lib/local-auth';
import { changePassword } from '@/lib/password-auth';
import { requireApiUser } from '@/lib/user-service';
import { assertSameOrigin, jsonError } from '@/lib/validation';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const { user } = await requireApiUser({ allowIncomplete: true });
    const body = (await request.json()) as Record<string, unknown>;
    if (body.newPassword !== body.newPasswordConfirmation) {
      return NextResponse.json(
        { error: 'A confirmação da nova senha não confere.' },
        { status: 400 },
      );
    }
    const cookieStore = await cookies();
    const currentSessionId = sessionIdFromCookie(cookieStore.get(LOCAL_SESSION_COOKIE)?.value);
    const { session, hadPassword } = await changePassword(
      user.id,
      body.currentPassword,
      body.newPassword,
      currentSessionId,
    );
    const response = NextResponse.json({
      ok: true,
      message: hadPassword ? 'Senha alterada.' : 'Senha definida para a sua conta.',
    });
    if (session) {
      response.cookies.set(
        LOCAL_SESSION_COOKIE,
        session.cookieValue,
        sessionCookieOptions(request, session.expiresAt),
      );
    }
    return response;
  } catch (error) {
    return jsonError(error);
  }
}
