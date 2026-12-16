import { NextResponse } from 'next/server';
import { clientIp, LOCAL_SESSION_COOKIE, sessionCookieOptions } from '@/lib/local-auth';
import { resetPassword } from '@/lib/password-auth';
import { assertSameOrigin, jsonError } from '@/lib/validation';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const body = (await request.json()) as Record<string, unknown>;
    if (body.password !== body.passwordConfirmation) {
      return NextResponse.json(
        { error: 'A confirmação de senha não confere.' },
        { status: 400 },
      );
    }
    const result = await resetPassword(body.token, body.password, clientIp(request));
    const response = NextResponse.json({ ok: true, returnTo: result.returnTo });
    response.cookies.set(
      LOCAL_SESSION_COOKIE,
      result.cookieValue,
      sessionCookieOptions(request, result.expiresAt),
    );
    return response;
  } catch (error) {
    return jsonError(error);
  }
}
