import { NextResponse } from 'next/server';
import { safeReturnPath } from '@/app/chatgpt-auth';
import { clientIp, LOCAL_SESSION_COOKIE, sessionCookieOptions } from '@/lib/local-auth';
import { loginWithPassword } from '@/lib/password-auth';
import { assertSameOrigin, jsonError } from '@/lib/validation';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const body = (await request.json()) as Record<string, unknown>;
    const result = await loginWithPassword(body.email, body.password, clientIp(request));
    const response = NextResponse.json({
      ok: true,
      returnTo: body.returnTo ? safeReturnPath(String(body.returnTo), result.returnTo) : result.returnTo,
    });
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
