import 'server-only';

import { ensureSchema, getAppBaseUrl, getD1, getEmailConfig, getInitialAdminSetupToken, getOwnerEmail, exposeResetLinkInDev } from '@/db';
import { ApiAccessError } from '@/lib/api-error';
import {
  assertNotRateLimited,
  assertPassword,
  clearAuthAttempts,
  consumePasswordResetToken,
  createPasswordHash,
  createPasswordResetToken,
  createSessionForUser,
  passwordHashNeedsUpgrade,
  recordAuthAttempt,
  revokeAllLocalSessions,
  sha256Hex,
  timingSafeEqual,
  verifyPassword,
} from '@/lib/local-auth';
import {
  getUserById,
  hasRedeemedInvite,
  isOwnerEmail,
  normalizeInviteCode,
  validateAndApplyInvite,
  writeAudit,
} from '@/lib/user-service';
import type { AppRole } from '@/lib/user-types';

const LOGIN_LIMIT = { threshold: 5, windowMs: 15 * 60_000, lockMs: 60_000, progressive: true };
const REGISTER_LIMIT = { threshold: 10, windowMs: 60 * 60_000, lockMs: 60 * 60_000 };
const FORGOT_LIMIT = { threshold: 5, windowMs: 60 * 60_000, lockMs: 60 * 60_000 };
const RESET_LIMIT = { threshold: 10, windowMs: 60 * 60_000, lockMs: 60 * 60_000 };

type AccountRow = {
  id: string;
  email: string;
  full_name: string;
  role: AppRole;
  status: string;
  suspended_until: number | null;
  profile_complete: number;
  password_hash: string | null;
};

function normalizeEmail(value: unknown) {
  const email = String(value ?? '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    throw new ApiAccessError(400, 'Informe um e-mail válido.');
  }
  return email;
}

async function findAccount(email: string) {
  await ensureSchema();
  return getD1()
    .prepare(
      `SELECT id, email, full_name, role, status, suspended_until, profile_complete, password_hash
       FROM users
       WHERE account_type = 'human' AND lower(email) = ? AND deleted_at IS NULL
       LIMIT 1`,
    )
    .bind(email)
    .first<AccountRow>();
}

async function reactivateIfSuspensionExpired(row: AccountRow) {
  if (row.status === 'suspended' && row.suspended_until && row.suspended_until <= Date.now()) {
    const now = Date.now();
    await getD1()
      .prepare(
        `UPDATE users SET status = 'active', status_reason = NULL,
          suspended_until = NULL, updated_at = ?
         WHERE id = ? AND status = 'suspended'
           AND suspended_until IS NOT NULL AND suspended_until <= ?`,
      )
      .bind(now, row.id, now)
      .run();
    row.status = 'active';
  }
}

function defaultReturnTo(row: Pick<AccountRow, 'role' | 'profile_complete'>) {
  if (!row.profile_complete) return '/cadastro';
  return row.role === 'admin' || row.role === 'manager' ? '/painel' : '/acervo';
}

export async function loginWithPassword(emailInput: unknown, passwordInput: unknown, ip: string) {
  const email = normalizeEmail(emailInput);
  const password = String(passwordInput ?? '');
  await assertNotRateLimited('login', [email, ip]);
  const row = await findAccount(email);
  const passwordOk = await verifyPassword(password, row?.password_hash ?? null);
  if (!row || !passwordOk) {
    await recordAuthAttempt('login', [email, ip], LOGIN_LIMIT);
    if (row) await writeAudit(null, row.id, 'auth.login_failed').catch(() => undefined);
    throw new ApiAccessError(401, 'E-mail ou senha inválidos.');
  }
  await reactivateIfSuspensionExpired(row);
  if (row.status !== 'active') {
    throw new ApiAccessError(403, 'Conta indisponível. Procure a administração.');
  }
  await clearAuthAttempts('login', [email]);
  if (passwordHashNeedsUpgrade(row.password_hash)) {
    const upgraded = await createPasswordHash(password);
    await getD1()
      .prepare('UPDATE users SET password_hash = ?, updated_at = ? WHERE id = ?')
      .bind(upgraded, Date.now(), row.id)
      .run()
      .catch(() => undefined);
  }
  const session = await createSessionForUser(row.id);
  await writeAudit(row.id, row.id, 'auth.login').catch(() => undefined);
  return { ...session, userId: row.id, role: row.role, returnTo: defaultReturnTo(row) };
}

async function inviteMatchesEmail(rawCode: unknown, email: string) {
  const code = normalizeInviteCode(rawCode);
  if (!code) return false;
  const codeHash = await sha256Hex(code);
  const invite = await getD1()
    .prepare(
      `SELECT email FROM access_invites
       WHERE code_hash = ? AND deleted_at IS NULL AND status = 'active'
         AND used_count < max_uses AND (expires_at IS NULL OR expires_at > ?)
       LIMIT 1`,
    )
    .bind(codeHash, Date.now())
    .first<{ email: string | null }>();
  if (!invite) return false;
  const invitedEmail = invite.email?.trim().toLowerCase();
  return Boolean(invitedEmail && invitedEmail === email);
}

function setupTokenMatches(provided: unknown) {
  const expected = getInitialAdminSetupToken();
  const given = String(provided ?? '').trim();
  return expected.length >= 16 && given.length > 0 && timingSafeEqual(given, expected);
}

export async function registerWithPassword(
  input: {
    fullName?: unknown;
    email?: unknown;
    password?: unknown;
    inviteCode?: unknown;
    setupToken?: unknown;
  },
  ip: string,
) {
  await assertNotRateLimited('register', [ip]);
  await recordAuthAttempt('register', [ip], REGISTER_LIMIT);
  const email = normalizeEmail(input.email);
  const fullName = String(input.fullName ?? '').trim();
  if (fullName.length < 3 || fullName.length > 120) {
    throw new ApiAccessError(400, 'Informe seu nome completo.');
  }
  const password = String(input.password ?? '');
  assertPassword(password, email);
  const passwordHash = await createPasswordHash(password);
  const db = getD1();
  const now = Date.now();
  const existing = await findAccount(email);
  const ownerEmail = getOwnerEmail();
  const isOwner = ownerEmail !== '' && email === ownerEmail;

  let userId: string;
  let role: AppRole;
  let claimed = false;

  if (existing) {
    if (existing.password_hash) {
      throw new ApiAccessError(
        409,
        'Não foi possível concluir o cadastro. Se você já tem conta, entre ou recupere a senha.',
      );
    }
    // Claiming a pre-created account (which may carry a privileged role)
    // requires proof: the one-time setup token for the owner, or an invite
    // issued specifically for this e-mail. Otherwise use password recovery.
    const proofOk =
      (isOwner && setupTokenMatches(input.setupToken)) ||
      (await inviteMatchesEmail(input.inviteCode, email));
    if (!proofOk) {
      throw new ApiAccessError(
        409,
        'Não foi possível concluir o cadastro. Se você já tem conta, use “Esqueci minha senha” ou o código de acesso emitido para o seu e-mail.',
      );
    }
    await reactivateIfSuspensionExpired(existing);
    if (existing.status !== 'active') {
      throw new ApiAccessError(403, 'Conta indisponível. Procure a administração.');
    }
    await db
      .prepare(
        `UPDATE users SET password_hash = ?, full_name = CASE WHEN full_name = '' THEN ? ELSE full_name END,
          updated_by = ?, updated_at = ?
         WHERE id = ? AND password_hash IS NULL`,
      )
      .bind(passwordHash, fullName, existing.id, now, existing.id)
      .run();
    userId = existing.id;
    role = existing.role;
    claimed = true;
  } else {
    // Public registration always starts as a student. The single exception
    // is the configured owner e-mail presenting the one-time setup token.
    role = isOwner && setupTokenMatches(input.setupToken) ? 'admin' : 'user';
    userId = crypto.randomUUID();
    await db
      .prepare(
        `INSERT INTO users (
          id, auth_user_id, email, full_name, account_type, role, status,
          professional_type, profile_complete, password_hash,
          created_by, updated_by, created_at, updated_at
        ) VALUES (?, ?, ?, ?, 'human', ?, 'active', 'student', 0, ?, ?, ?, ?, ?)`,
      )
      .bind(userId, `local:${userId}`, email, fullName, role, passwordHash, userId, userId, now, now)
      .run();
  }

  // Optional invite: defines the role (student/professor/manager/admin as
  // issued by management). A bad code does not undo the account; surface it.
  let inviteError: string | null = null;
  if (normalizeInviteCode(input.inviteCode) && role !== 'admin') {
    const user = await getUserById(userId);
    if (user) {
      try {
        await validateAndApplyInvite(user, input.inviteCode);
        const updated = await getUserById(userId);
        if (updated) role = updated.role;
      } catch (error) {
        inviteError =
          error instanceof ApiAccessError ? error.message : 'Código de acesso não aplicado.';
      }
    }
  }

  const session = await createSessionForUser(userId);
  await writeAudit(userId, userId, claimed ? 'auth.account_claimed' : 'auth.registered', {
    role,
  }).catch(() => undefined);
  const account = await findAccount(email);
  return {
    ...session,
    userId,
    role,
    claimed,
    inviteError,
    returnTo: account ? defaultReturnTo(account) : '/cadastro',
  };
}

export async function requestPasswordReset(emailInput: unknown, ip: string, request: Request) {
  await assertNotRateLimited('forgot', [ip]);
  await recordAuthAttempt('forgot', [ip], FORGOT_LIMIT);
  let email: string;
  try {
    email = normalizeEmail(emailInput);
  } catch {
    return { devResetPath: null as string | null };
  }
  await assertNotRateLimited('forgot-email', [email]).catch(() => {
    throw new ApiAccessError(429, 'Muitas tentativas. Aguarde alguns minutos e tente novamente.');
  });
  await recordAuthAttempt('forgot-email', [email], FORGOT_LIMIT);
  const row = await findAccount(email);
  if (!row || row.status !== 'active') return { devResetPath: null as string | null };

  const { token } = await createPasswordResetToken(row.id);
  const baseUrl = getAppBaseUrl() || new URL(request.url).origin;
  const resetUrl = `${baseUrl}/redefinir-senha?token=${encodeURIComponent(token)}`;
  await sendPasswordResetEmail(email, resetUrl).catch((error) => {
    console.error('Falha ao enviar e-mail de recuperação:', error);
  });
  await writeAudit(null, row.id, 'auth.password_reset_requested').catch(() => undefined);
  return {
    devResetPath: exposeResetLinkInDev()
      ? `/redefinir-senha?token=${encodeURIComponent(token)}`
      : null,
  };
}

async function sendPasswordResetEmail(email: string, resetUrl: string) {
  const { resendApiKey, from } = getEmailConfig();
  if (!resendApiKey || !from) {
    // No e-mail provider configured: the token exists and the reset page
    // works, but nothing is sent. Configure RESEND_API_KEY + EMAIL_FROM
    // (and APP_BASE_URL) in the deployment environment to enable delivery.
    console.warn('Recuperação de senha solicitada sem provedor de e-mail configurado.');
    return false;
  }
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${resendApiKey}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [email],
      subject: 'Física Resolvida — redefinir sua senha',
      text: [
        'Recebemos um pedido para redefinir a senha da sua conta na Física Resolvida.',
        '',
        `Abra este link em até 1 hora para criar uma nova senha: ${resetUrl}`,
        '',
        'Se você não pediu isso, ignore este e-mail; sua senha continua a mesma.',
      ].join('\n'),
    }),
  });
  if (!response.ok) throw new Error(`Provedor de e-mail respondeu ${response.status}.`);
  return true;
}

export async function resetPassword(tokenInput: unknown, passwordInput: unknown, ip: string) {
  await assertNotRateLimited('reset', [ip]);
  await recordAuthAttempt('reset', [ip], RESET_LIMIT);
  const password = String(passwordInput ?? '');
  assertPassword(password);
  const userId = await consumePasswordResetToken(String(tokenInput ?? ''));
  if (!userId) {
    throw new ApiAccessError(400, 'Link inválido ou expirado. Solicite um novo.');
  }
  const user = await getUserById(userId);
  if (!user || user.accountType === 'system') {
    throw new ApiAccessError(400, 'Link inválido ou expirado. Solicite um novo.');
  }
  assertPassword(password, user.email);
  const passwordHash = await createPasswordHash(password);
  await getD1()
    .prepare('UPDATE users SET password_hash = ?, updated_by = ?, updated_at = ? WHERE id = ?')
    .bind(passwordHash, userId, Date.now(), userId)
    .run();
  await revokeAllLocalSessions(userId);
  await clearAuthAttempts('login', [user.email]);
  const session = await createSessionForUser(userId);
  await writeAudit(userId, userId, 'auth.password_reset').catch(() => undefined);
  return {
    ...session,
    userId,
    returnTo: user.profileComplete
      ? user.role === 'admin' || user.role === 'manager'
        ? '/painel'
        : '/acervo'
      : '/cadastro',
  };
}

export async function changePassword(
  userId: string,
  currentPasswordInput: unknown,
  newPasswordInput: unknown,
  currentSessionId?: string,
) {
  const row = await getD1()
    .prepare(
      `SELECT id, email, full_name, role, status, suspended_until, profile_complete, password_hash
       FROM users WHERE id = ? AND account_type = 'human' AND deleted_at IS NULL LIMIT 1`,
    )
    .bind(userId)
    .first<AccountRow>();
  if (!row) throw new ApiAccessError(401, 'Autenticação necessária.');
  const newPassword = String(newPasswordInput ?? '');
  assertPassword(newPassword, row.email);
  if (row.password_hash) {
    const currentOk = await verifyPassword(String(currentPasswordInput ?? ''), row.password_hash);
    if (!currentOk) throw new ApiAccessError(401, 'Senha atual incorreta.');
    if (await verifyPassword(newPassword, row.password_hash)) {
      throw new ApiAccessError(400, 'A nova senha deve ser diferente da atual.');
    }
  }
  const passwordHash = await createPasswordHash(newPassword);
  await getD1()
    .prepare('UPDATE users SET password_hash = ?, updated_by = ?, updated_at = ? WHERE id = ?')
    .bind(passwordHash, userId, Date.now(), userId)
    .run();
  // Revoke every other session and rotate the current one.
  await revokeAllLocalSessions(userId);
  const session = currentSessionId ? await createSessionForUser(userId) : null;
  await writeAudit(userId, userId, 'auth.password_changed').catch(() => undefined);
  return { session, hadPassword: Boolean(row.password_hash) };
}

/** Admin/manager-generated single-use link to set/reset an account password. */
export async function createAdminPasswordResetLink(targetUserId: string) {
  const { token, expiresAt } = await createPasswordResetToken(targetUserId);
  return { path: `/redefinir-senha?token=${encodeURIComponent(token)}`, expiresAt };
}

export { hasRedeemedInvite, isOwnerEmail };
