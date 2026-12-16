import 'server-only';

import { ensureSchema, getD1 } from '@/db';
import { ApiAccessError } from '@/lib/api-error';

export const LOCAL_SESSION_COOKIE = 'fr_session';
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 14;
const RESET_TOKEN_TTL_MS = 1000 * 60 * 60;
/**
 * PBKDF2-HMAC-SHA256 iteration count. OWASP recommends 600,000, but the
 * Cloudflare Workers WebCrypto runtime caps PBKDF2 at 100,000 iterations and
 * rejects anything higher, which would break login in production. 100,000 is
 * therefore the strongest setting this runtime accepts; each password also
 * gets a unique 16-byte random salt. Revisit if the runtime raises the cap
 * or gains Argon2id/scrypt.
 */
const HASH_ITERATIONS = 100_000;
const HASH_ALGORITHM = 'SHA-256';
// Precomputed-format dummy hash so login attempts for unknown e-mails (or
// accounts without a password) cost the same PBKDF2 work as real ones.
const DUMMY_HASH =
  'pbkdf2:SHA-256:100000:00000000000000000000000000000000:' +
  '0000000000000000000000000000000000000000000000000000000000000000';

const COMMON_PASSWORDS = new Set([
  '12345678', '123456789', '1234567890', 'password', 'password1', 'senha123',
  '12345678a', 'qwerty123', 'abc12345', '11111111', '00000000', 'iloveyou',
  'admin123', 'fisica123', '1234abcd', 'abcd1234', 'mudar123', 'trocar123',
  'bemvindo', 'welcome1', 'letmein1', 'football', 'baseball', 'sunshine',
  'princess', 'superman', 'starwars', 'computer', 'internet', 'whatever',
]);

export type LocalIdentity = {
  userId: string;
  displayName: string;
  email: string;
  fullName: string | null;
};

type SessionRow = {
  id: string;
  user_id: string;
  token_hash: string;
  expires_at: number;
  revoked_at: number | null;
  last_seen_at: number;
  email: string;
  full_name: string;
  status: string;
  suspended_until: number | null;
};

export async function createPasswordHash(password: string) {
  assertPassword(password);
  const salt = randomHex(16);
  const hash = await pbkdf2(password, salt);
  return `pbkdf2:${HASH_ALGORITHM}:${HASH_ITERATIONS}:${salt}:${hash}`;
}

export async function verifyPassword(password: string, storedHash: string | null) {
  const candidate = storedHash ?? DUMMY_HASH;
  const [kind, algorithm, iterationsText, salt, hash] = candidate.split(':');
  if (kind !== 'pbkdf2' || algorithm !== HASH_ALGORITHM || !salt || !hash) {
    await pbkdf2(password, 'dummy-salt');
    return false;
  }
  const iterations = Number(iterationsText);
  if (!Number.isInteger(iterations) || iterations < 100_000) {
    await pbkdf2(password, 'dummy-salt');
    return false;
  }
  let derived: string;
  try {
    derived = await pbkdf2(password, salt, iterations);
  } catch {
    // Stored hash above the runtime iteration cap cannot be verified here.
    return false;
  }
  return storedHash !== null && timingSafeEqual(derived, hash);
}

export function passwordHashNeedsUpgrade(storedHash: string | null) {
  if (!storedHash) return false;
  const iterations = Number(storedHash.split(':')[2]);
  return Number.isInteger(iterations) && iterations < HASH_ITERATIONS;
}

export function assertPassword(password: string, email?: string) {
  if (typeof password !== 'string' || password.length < 8) {
    throw new ApiAccessError(400, 'A senha deve ter pelo menos 8 caracteres.');
  }
  if (password.length > 128) {
    throw new ApiAccessError(400, 'A senha é muito longa.');
  }
  const normalized = password.trim().toLowerCase();
  if (
    COMMON_PASSWORDS.has(normalized) ||
    /^(\S)\1+$/.test(normalized) ||
    (email && normalized === email.trim().toLowerCase().split('@')[0])
  ) {
    throw new ApiAccessError(400, 'Escolha uma senha menos previsível.');
  }
}

export async function createSessionForUser(userId: string) {
  await ensureSchema();
  const id = crypto.randomUUID();
  const secret = randomHex(32);
  const tokenHash = await sha256Hex(secret);
  const now = Date.now();
  const expiresAt = now + SESSION_TTL_MS;
  await getD1()
    .prepare(
      `INSERT INTO local_auth_sessions (id, user_id, token_hash, expires_at, created_at, last_seen_at)
       VALUES (?, ?, ?, ?, ?, ?)`,
    )
    .bind(id, userId, tokenHash, expiresAt, now, now)
    .run();
  // Opportunistic cleanup of long-expired sessions.
  await getD1()
    .prepare('DELETE FROM local_auth_sessions WHERE expires_at < ?')
    .bind(now - SESSION_TTL_MS)
    .run()
    .catch(() => undefined);
  return { cookieValue: `${id}.${secret}`, expiresAt, sessionId: id };
}

export async function getLocalSessionIdentity(
  cookieValue: string | undefined,
): Promise<LocalIdentity | null> {
  if (!cookieValue) return null;
  const [id, secret] = cookieValue.split('.');
  if (!id || !secret) return null;
  await ensureSchema();
  const db = getD1();
  const row = await db
    .prepare(
      `SELECT s.id, s.user_id, s.token_hash, s.expires_at, s.revoked_at, s.last_seen_at,
              u.email, u.full_name, u.status, u.suspended_until
       FROM local_auth_sessions s
       JOIN users u ON u.id = s.user_id
       WHERE s.id = ? AND u.deleted_at IS NULL AND u.account_type = 'human'
       LIMIT 1`,
    )
    .bind(id)
    .first<SessionRow>();
  if (!row || row.revoked_at || row.expires_at <= Date.now()) return null;
  const tokenHash = await sha256Hex(secret);
  if (!timingSafeEqual(tokenHash, row.token_hash)) return null;

  if (row.status === 'suspended' && row.suspended_until && row.suspended_until <= Date.now()) {
    const now = Date.now();
    await db
      .prepare(
        `UPDATE users SET status = 'active', status_reason = NULL,
          suspended_until = NULL, updated_at = ?
         WHERE id = ? AND status = 'suspended'
           AND suspended_until IS NOT NULL AND suspended_until <= ?`,
      )
      .bind(now, row.user_id, now)
      .run();
    row.status = 'active';
  }
  if (row.status !== 'active') return null;

  if (row.last_seen_at < Date.now() - 1000 * 60 * 60) {
    await db
      .prepare('UPDATE local_auth_sessions SET last_seen_at = ? WHERE id = ?')
      .bind(Date.now(), id)
      .run()
      .catch(() => undefined);
  }
  return {
    userId: `local:${row.user_id}`,
    displayName: row.full_name || row.email,
    email: row.email,
    fullName: row.full_name || null,
  };
}

export async function revokeLocalSession(cookieValue: string | undefined) {
  const [id, secret] = (cookieValue ?? '').split('.');
  if (!id || !secret) return;
  await ensureSchema();
  const db = getD1();
  const row = await db
    .prepare('SELECT token_hash FROM local_auth_sessions WHERE id = ? LIMIT 1')
    .bind(id)
    .first<{ token_hash: string }>();
  if (!row) return;
  const tokenHash = await sha256Hex(secret);
  if (!timingSafeEqual(tokenHash, row.token_hash)) return;
  await db
    .prepare('UPDATE local_auth_sessions SET revoked_at = ? WHERE id = ? AND revoked_at IS NULL')
    .bind(Date.now(), id)
    .run();
}

export async function revokeAllLocalSessions(userId: string, exceptSessionId?: string) {
  await ensureSchema();
  if (exceptSessionId) {
    await getD1()
      .prepare(
        'UPDATE local_auth_sessions SET revoked_at = ? WHERE user_id = ? AND revoked_at IS NULL AND id != ?',
      )
      .bind(Date.now(), userId, exceptSessionId)
      .run();
  } else {
    await getD1()
      .prepare(
        'UPDATE local_auth_sessions SET revoked_at = ? WHERE user_id = ? AND revoked_at IS NULL',
      )
      .bind(Date.now(), userId)
      .run();
  }
}

export function sessionIdFromCookie(cookieValue: string | undefined) {
  return cookieValue?.split('.')[0] || undefined;
}

/** Cookie attributes for the session cookie. Secure on HTTPS/production. */
export function sessionCookieOptions(request: Request, expiresAt: number) {
  const forwardedProto = request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim();
  const isHttps = forwardedProto === 'https' || new URL(request.url).protocol === 'https:';
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: isHttps || process.env.NODE_ENV === 'production',
    path: '/',
    expires: new Date(expiresAt),
    maxAge: Math.max(0, Math.floor((expiresAt - Date.now()) / 1000)),
  };
}

export function clientIp(request: Request) {
  return (
    request.headers.get('cf-connecting-ip')?.trim() ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown'
  );
}

/* ------------------------------------------------------------------ */
/* Rate limiting / progressive lockout                                 */
/* ------------------------------------------------------------------ */

type RateLimitOptions = {
  /** Attempts allowed inside the window before locking. */
  threshold: number;
  windowMs: number;
  /** Base lock duration; login lockout doubles per extra failure. */
  lockMs: number;
  progressive?: boolean;
};

async function rateLimitKey(scope: string, identifier: string) {
  return sha256Hex(`${scope}:${identifier.trim().toLowerCase()}`);
}

export async function assertNotRateLimited(scope: string, identifiers: string[]) {
  await ensureSchema();
  const db = getD1();
  for (const identifier of identifiers) {
    const key = await rateLimitKey(scope, identifier);
    const row = await db
      .prepare('SELECT locked_until FROM auth_rate_limits WHERE key = ? LIMIT 1')
      .bind(key)
      .first<{ locked_until: number | null }>();
    if (row?.locked_until && row.locked_until > Date.now()) {
      throw new ApiAccessError(
        429,
        'Muitas tentativas. Aguarde alguns minutos e tente novamente.',
      );
    }
  }
}

export async function recordAuthAttempt(
  scope: string,
  identifiers: string[],
  options: RateLimitOptions,
) {
  await ensureSchema();
  const db = getD1();
  const now = Date.now();
  for (const identifier of identifiers) {
    const key = await rateLimitKey(scope, identifier);
    const row = await db
      .prepare(
        'SELECT attempts, window_started_at, locked_until FROM auth_rate_limits WHERE key = ? LIMIT 1',
      )
      .bind(key)
      .first<{ attempts: number; window_started_at: number; locked_until: number | null }>();
    let attempts = 1;
    let windowStartedAt = now;
    if (row && row.window_started_at > now - options.windowMs) {
      attempts = row.attempts + 1;
      windowStartedAt = row.window_started_at;
    }
    let lockedUntil: number | null = row?.locked_until ?? null;
    if (attempts >= options.threshold) {
      const extra = attempts - options.threshold;
      const lockMs = options.progressive
        ? Math.min(1000 * 60 * 60, options.lockMs * 2 ** extra)
        : options.lockMs;
      lockedUntil = now + lockMs;
    }
    await db
      .prepare(
        `INSERT INTO auth_rate_limits (key, attempts, window_started_at, locked_until, updated_at)
         VALUES (?, ?, ?, ?, ?)
         ON CONFLICT(key) DO UPDATE SET
           attempts = excluded.attempts,
           window_started_at = excluded.window_started_at,
           locked_until = excluded.locked_until,
           updated_at = excluded.updated_at`,
      )
      .bind(key, attempts, windowStartedAt, lockedUntil, now)
      .run();
  }
  await db
    .prepare('DELETE FROM auth_rate_limits WHERE updated_at < ?')
    .bind(now - 1000 * 60 * 60 * 24 * 7)
    .run()
    .catch(() => undefined);
}

export async function clearAuthAttempts(scope: string, identifiers: string[]) {
  await ensureSchema();
  const db = getD1();
  for (const identifier of identifiers) {
    const key = await rateLimitKey(scope, identifier);
    await db.prepare('DELETE FROM auth_rate_limits WHERE key = ?').bind(key).run();
  }
}

/* ------------------------------------------------------------------ */
/* Password reset tokens (single use, hashed at rest)                  */
/* ------------------------------------------------------------------ */

export async function createPasswordResetToken(userId: string) {
  await ensureSchema();
  const db = getD1();
  const now = Date.now();
  // Invalidate any previous unused tokens for this account.
  await db
    .prepare(
      'UPDATE password_reset_tokens SET used_at = ? WHERE user_id = ? AND used_at IS NULL',
    )
    .bind(now, userId)
    .run();
  const id = crypto.randomUUID();
  const secret = randomHex(32);
  const tokenHash = await sha256Hex(secret);
  const expiresAt = now + RESET_TOKEN_TTL_MS;
  await db
    .prepare(
      `INSERT INTO password_reset_tokens (id, user_id, token_hash, expires_at, created_at)
       VALUES (?, ?, ?, ?, ?)`,
    )
    .bind(id, userId, tokenHash, expiresAt, now)
    .run();
  return { token: `${id}.${secret}`, expiresAt };
}

/**
 * Validates and atomically consumes a reset token. Returns the user id, or
 * null for unknown/expired/used tokens (callers answer generically).
 */
export async function consumePasswordResetToken(token: string) {
  const [id, secret] = token.split('.');
  if (!id || !secret) return null;
  await ensureSchema();
  const db = getD1();
  const row = await db
    .prepare(
      `SELECT id, user_id, token_hash, expires_at, used_at
       FROM password_reset_tokens WHERE id = ? LIMIT 1`,
    )
    .bind(id)
    .first<{
      id: string;
      user_id: string;
      token_hash: string;
      expires_at: number;
      used_at: number | null;
    }>();
  if (!row || row.used_at || row.expires_at <= Date.now()) return null;
  const tokenHash = await sha256Hex(secret);
  if (!timingSafeEqual(tokenHash, row.token_hash)) return null;
  const now = Date.now();
  const result = await db
    .prepare(
      `UPDATE password_reset_tokens SET used_at = ?
       WHERE id = ? AND used_at IS NULL AND expires_at > ?`,
    )
    .bind(now, id, now)
    .run();
  if (!result.meta.changes) return null;
  return row.user_id;
}

export async function sha256Hex(value: string) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return bytesToHex(new Uint8Array(digest));
}

export function timingSafeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let index = 0; index < a.length; index += 1) {
    diff |= a.charCodeAt(index) ^ b.charCodeAt(index);
  }
  return diff === 0;
}

async function pbkdf2(password: string, salt: string, iterations = HASH_ITERATIONS) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: HASH_ALGORITHM, salt: encoder.encode(salt), iterations },
    key,
    256,
  );
  return bytesToHex(new Uint8Array(bits));
}

function randomHex(bytes: number) {
  const values = new Uint8Array(bytes);
  crypto.getRandomValues(values);
  return bytesToHex(values);
}

function bytesToHex(bytes: Uint8Array) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}
