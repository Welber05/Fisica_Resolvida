import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { LOCAL_SESSION_COOKIE, revokeLocalSession } from '@/lib/local-auth';
import { assertSameOrigin, jsonError } from '@/lib/validation';

export const dynamic = 'force-dynamic';

/**
 * Logout is POST-only (same-origin) and revokes the session server-side,
 * so the cookie stops working even if copied. GET is intentionally not
 * supported, avoiding forced logout via third-party links/images.
 */
export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const cookieStore = await cookies();
    await revokeLocalSession(cookieStore.get(LOCAL_SESSION_COOKIE)?.value).catch(
      () => undefined,
    );
    const acceptsHtml = (request.headers.get('accept') ?? '').includes('text/html');
    const response = acceptsHtml
      ? NextResponse.redirect(new URL('/login', request.url), { status: 303 })
      : NextResponse.json({ ok: true });
    response.cookies.set(LOCAL_SESSION_COOKIE, '', {
      httpOnly: true,
      sameSite: 'lax',
      secure:
        new URL(request.url).protocol === 'https:' ||
        process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 0,
      expires: new Date(0),
    });
    return response;
  } catch (error) {
    return jsonError(error);
  }
}
