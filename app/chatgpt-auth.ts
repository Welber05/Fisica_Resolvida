import { env } from 'cloudflare:workers';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

export type ChatGPTUser = {
  userId: string;
  displayName: string;
  email: string;
  fullName: string | null;
};

const USER_ID_HEADER = 'oai-authenticated-user-id';
const USER_EMAIL_HEADER = 'oai-authenticated-user-email';
const USER_FULL_NAME_HEADER = 'oai-authenticated-user-full-name';
const USER_FULL_NAME_ENCODING_HEADER = 'oai-authenticated-user-full-name-encoding';
const PERCENT_ENCODED_UTF8 = 'percent-encoded-utf-8';
const SIGN_IN_PATH = '/signin-with-chatgpt';
const SIGN_OUT_PATH = '/signout-with-chatgpt';
const CALLBACK_PATH = '/callback';

export const LOCAL_PREVIEW_USER_ID = 'local-preview-admin';

function envFlag(name: 'TRUST_CHATGPT_AUTH_HEADERS' | 'LOCAL_PREVIEW_ADMIN'): boolean {
  const candidates = [process.env[name], (env as unknown as Record<string, unknown>)[name]];
  return candidates.some(
    (value) =>
      typeof value === 'string' && ['1', 'true', 'yes'].includes(value.trim().toLowerCase()),
  );
}

/**
 * The oai-authenticated-user-* headers are unsigned: anyone can forge them.
 * They are only trustworthy when a platform proxy (OpenAI Sites) injects and
 * strips them, so trusting them requires explicit opt-in via
 * TRUST_CHATGPT_AUTH_HEADERS=1 in the deployment environment. Without that
 * flag the headers are ignored and the request is treated as anonymous.
 */
export function trustsChatGPTAuthHeaders(): boolean {
  return envFlag('TRUST_CHATGPT_AUTH_HEADERS');
}

/**
 * Local curation preview: opt-in only (LOCAL_PREVIEW_ADMIN=1) and never in
 * production. Without the flag there is no synthetic admin identity.
 */
export function isLocalPreviewEnabled(): boolean {
  return process.env.NODE_ENV !== 'production' && envFlag('LOCAL_PREVIEW_ADMIN');
}

export function getLocalPreviewUser(): ChatGPTUser | null {
  if (!isLocalPreviewEnabled()) return null;
  return {
    userId: LOCAL_PREVIEW_USER_ID,
    displayName: 'Prévia local (admin)',
    email: 'preview@local.invalid',
    fullName: 'Prévia local (admin)',
  };
}

/** Identity from platform headers only, and only when explicitly trusted. */
export async function getChatGPTHeaderUser(): Promise<ChatGPTUser | null> {
  if (!trustsChatGPTAuthHeaders()) return null;
  const requestHeaders = await headers();
  const userId = requestHeaders.get(USER_ID_HEADER);
  const email = requestHeaders.get(USER_EMAIL_HEADER);
  if (!userId || !email) return null;

  const encodedFullName = requestHeaders.get(USER_FULL_NAME_HEADER);
  const fullName =
    encodedFullName &&
    requestHeaders.get(USER_FULL_NAME_ENCODING_HEADER) === PERCENT_ENCODED_UTF8
      ? safeDecodeURIComponent(encodedFullName)
      : null;

  return {
    userId,
    displayName: fullName ?? email,
    email: email.trim().toLowerCase(),
    fullName,
  };
}

export async function getChatGPTUser(): Promise<ChatGPTUser | null> {
  return (await getChatGPTHeaderUser()) ?? getLocalPreviewUser();
}

export function loginPath(returnTo: string): string {
  return `/login?return_to=${encodeURIComponent(safeRelativeReturnPath(returnTo))}`;
}

export function safeReturnPath(value: string | null | undefined, fallback = '/acervo'): string {
  if (!value) return fallback;
  const path = safeRelativeReturnPath(value);
  return path === '/' ? fallback : path;
}

export async function requireChatGPTUser(returnTo: string): Promise<ChatGPTUser> {
  const user = await getChatGPTUser();
  if (user) return user;
  redirect(chatGPTSignInPath(returnTo));
}

export function chatGPTSignInPath(returnTo: string): string {
  return `${SIGN_IN_PATH}?return_to=${encodeURIComponent(safeRelativeReturnPath(returnTo))}`;
}

export function chatGPTSignOutPath(returnTo = '/login'): string {
  return `/api/auth/logout?return_to=${encodeURIComponent(safeRelativeReturnPath(returnTo))}`;
}

function safeRelativeReturnPath(value: string): string {
  if (!value.startsWith('/') || value.startsWith('//')) return '/';
  let url: URL;
  try {
    url = new URL(value, 'https://app.local');
  } catch {
    return '/';
  }
  if (url.origin !== 'https://app.local' || isReservedAuthPath(url.pathname)) return '/';
  return `${url.pathname}${url.search}${url.hash}`;
}

function isReservedAuthPath(pathname: string): boolean {
  return [SIGN_IN_PATH, SIGN_OUT_PATH, CALLBACK_PATH, '/login', '/cadastro', '/esqueci-senha', '/redefinir-senha', '/api/auth/logout'].includes(pathname);
}

function safeDecodeURIComponent(value: string): string | null {
  try {
    return decodeURIComponent(value);
  } catch {
    return null;
  }
}
