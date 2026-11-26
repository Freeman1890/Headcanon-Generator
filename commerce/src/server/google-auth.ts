// Adapted from website-template template-v1.2.0 (a9b9b9f).
import { createHmac, timingSafeEqual } from 'node:crypto';
import siteConfig from '../config/site.json';
import { safeReturnPath } from './auth-return';

const AUTHORIZATION_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const JWKS_URL = 'https://www.googleapis.com/oauth2/v3/certs';
const GOOGLE_COOKIE = `${siteConfig.slug}_google_auth`;
const MAX_TOKEN_BYTES = 16_384;
const MAX_JWKS_BYTES = 64_000;
const TEN_MINUTES = 600_000;

export type GoogleMode = 'login' | 'link';
export type GoogleIdentity = { subjectHash: string; email: string; name: string; gmail: boolean };
type Challenge = { mode: GoogleMode; state: string; nonce: string; verifier: string; issued: number; accountId?: string; sessionProof?: string; returnTo: string };
type JsonObject = Record<string, unknown>;

export class GoogleAuthError extends Error {
  constructor(public status: number, public code: 'GOOGLE_AUTH_FAILED' | 'EMAIL_SIGN_IN_REQUIRED', message: string) { super(message); }
}

function expectedOrigin(): string | null {
  try {
    const origin = process.env.APP_ORIGIN || '';
    const url = new URL(origin);
    return url.protocol === 'https:' && url.origin === origin && !url.username && !url.password ? origin : null;
  } catch { return null; }
}

export function googleAuthConfigured() {
  return process.env.APP_MODE === 'live' && process.env.AUTH_ENABLED === 'true'
    && process.env.GOOGLE_AUTH_ENABLED === 'true' && Boolean(expectedOrigin()
    && process.env.RESEND_API_KEY?.trim() && process.env.EMAIL_FROM?.trim()
    && process.env.GOOGLE_CLIENT_ID?.trim() && process.env.GOOGLE_CLIENT_SECRET?.trim()
    && process.env.SESSION_SECRET?.trim() && process.env.ACCOUNT_ROUTING_SECRET?.trim());
}

export function googleSubjectHash(subject: string): string {
  const secret = process.env.ACCOUNT_ROUTING_SECRET;
  if (!secret || !/^[\x21-\x7e]{1,255}$/.test(subject)) throw new GoogleAuthError(401, 'GOOGLE_AUTH_FAILED', 'Google identity is invalid.');
  return createHmac('sha256', secret).update(`google-sub:${subject}`).digest('hex');
}

function randomUrl(bytes = 32) {
  return Buffer.from(crypto.getRandomValues(new Uint8Array(bytes))).toString('base64url');
}

function base64Url(bytes: ArrayBuffer | Uint8Array) {
  return Buffer.from(bytes instanceof ArrayBuffer ? bytes : bytes.buffer, bytes instanceof ArrayBuffer ? undefined : bytes.byteOffset,
    bytes instanceof ArrayBuffer ? undefined : bytes.byteLength).toString('base64url');
}

async function cookieKey() {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new GoogleAuthError(503, 'GOOGLE_AUTH_FAILED', 'Google sign-in is unavailable.');
  const raw = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`google-auth-cookie-v1:${secret}`));
  return crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']);
}

async function seal(challenge: Challenge) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = new TextEncoder().encode(JSON.stringify(challenge));
  const ciphertext = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await cookieKey(), data);
  return `${base64Url(iv)}.${base64Url(ciphertext)}`;
}

function readCookie(request: Request): string | null {
  const match = (request.headers.get('cookie') || '').split(';').map(part => part.trim()).find(part => part.startsWith(`${GOOGLE_COOKIE}=`));
  return match?.slice(GOOGLE_COOKIE.length + 1) || null;
}

export function clearGoogleCookie() {
  return `${GOOGLE_COOKIE}=; Path=/api/auth/google/callback; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;
}

export async function readGoogleChallenge(request: Request, state: string): Promise<Challenge> {
  const cookie = readCookie(request);
  const parts = cookie?.split('.') || [];
  if (parts.length !== 2 || parts.some(part => !/^[A-Za-z0-9_-]+$/.test(part))) {
    throw new GoogleAuthError(401, 'GOOGLE_AUTH_FAILED', 'Google sign-in has expired. Start again.');
  }
  try {
    const iv = Buffer.from(parts[0], 'base64url');
    const ciphertext = Buffer.from(parts[1], 'base64url');
    if (iv.byteLength !== 12 || ciphertext.byteLength > 2048) throw new Error('invalid cookie');
    const plaintext = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, await cookieKey(), ciphertext);
    const value = JSON.parse(new TextDecoder().decode(plaintext)) as Challenge;
    if ((value.mode !== 'login' && value.mode !== 'link') || !Number.isSafeInteger(value.issued)
      || value.issued > Date.now() + 30_000 || Date.now() - value.issued > TEN_MINUTES
      || !/^[A-Za-z0-9_-]{43}$/.test(value.state) || !/^[A-Za-z0-9_-]{43}$/.test(value.nonce)
      || !/^[A-Za-z0-9_-]{43}$/.test(value.verifier) || !/^[A-Za-z0-9_-]{43}$/.test(state)
      || !timingSafeEqual(Buffer.from(value.state), Buffer.from(state))
      || value.mode === 'link' && (!/^[a-f0-9]{64}$/.test(value.accountId || '') || !/^[a-f0-9]{64}$/.test(value.sessionProof || ''))) throw new Error('invalid state');
    value.returnTo = safeReturnPath(value.returnTo);
    return value;
  } catch {
    throw new GoogleAuthError(401, 'GOOGLE_AUTH_FAILED', 'Google sign-in has expired or is invalid. Start again.');
  }
}

export async function startGoogleChallenge(mode: GoogleMode, returnTo: string, accountId?: string, sessionProof?: string) {
  if (!googleAuthConfigured()) throw new GoogleAuthError(503, 'GOOGLE_AUTH_FAILED', 'Google sign-in is unavailable.');
  if (mode === 'link' && (!/^[a-f0-9]{64}$/.test(accountId || '') || !/^[a-f0-9]{64}$/.test(sessionProof || ''))) throw new GoogleAuthError(401, 'GOOGLE_AUTH_FAILED', 'Sign in before linking Google.');
  const state = randomUrl();
  const nonce = randomUrl();
  const verifier = randomUrl();
  const challenge = base64Url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)));
  const redirect = `${expectedOrigin()}/api/auth/google/callback`;
  const url = new URL(AUTHORIZATION_URL);
  url.search = new URLSearchParams({ client_id: process.env.GOOGLE_CLIENT_ID!, redirect_uri: redirect,
    response_type: 'code', scope: 'openid email profile', prompt: 'select_account', state, nonce,
    code_challenge: challenge, code_challenge_method: 'S256' }).toString();
  const cookie = `${GOOGLE_COOKIE}=${await seal({ mode, state, nonce, verifier, issued: Date.now(), returnTo: safeReturnPath(returnTo), ...(accountId ? { accountId, sessionProof } : {}) })}; Path=/api/auth/google/callback; HttpOnly; Secure; SameSite=Lax; Max-Age=600`;
  return { url: url.toString(), cookie };
}

async function limitedJson(response: Response, maximum: number): Promise<JsonObject> {
  if (!response.ok || Number(response.headers.get('content-length') || 0) > maximum) throw new Error('provider response');
  if (!response.body) throw new Error('provider response');
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      size += chunk.value.byteLength;
      if (size > maximum) { await reader.cancel(); throw new Error('provider response'); }
      chunks.push(chunk.value);
    }
  } finally { reader.releaseLock(); }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  const value = JSON.parse(new TextDecoder().decode(bytes)) as unknown;
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('provider response');
  return value as JsonObject;
}

let cachedKeys: { expires: number; keys: JsonObject[] } | null = null;
async function googleKeys(forceRefresh = false): Promise<JsonObject[]> {
  if (!forceRefresh && cachedKeys && cachedKeys.expires > Date.now()) return cachedKeys.keys;
  const response = await fetch(JWKS_URL, { signal: AbortSignal.timeout(10_000), redirect: 'manual', headers: { Accept: 'application/json' } });
  const body = await limitedJson(response, MAX_JWKS_BYTES);
  if (!Array.isArray(body.keys) || !body.keys.every(key => key && typeof key === 'object' && !Array.isArray(key))) throw new Error('invalid JWKS');
  const maxAge = /(?:^|,)\s*max-age=(\d+)/i.exec(response.headers.get('cache-control') || '');
  const ttl = maxAge ? Math.min(Number(maxAge[1]), 3600) : 300;
  cachedKeys = { keys: body.keys as JsonObject[], expires: Date.now() + Math.max(30, ttl) * 1000 };
  return cachedKeys.keys;
}

function decodeJwtPart(part: string): JsonObject {
  if (!/^[A-Za-z0-9_-]+$/.test(part) || part.length > MAX_TOKEN_BYTES) throw new Error('invalid JWT');
  const value = JSON.parse(Buffer.from(part, 'base64url').toString('utf8')) as unknown;
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('invalid JWT');
  return value as JsonObject;
}

export async function verifyGoogleIdToken(idToken: string, nonce: string): Promise<GoogleIdentity> {
  try {
    if (idToken.length > MAX_TOKEN_BYTES) throw new Error('invalid token');
    const parts = idToken.split('.');
    if (parts.length !== 3 || parts.some(part => !part)) throw new Error('invalid token');
    const header = decodeJwtPart(parts[0]);
    const claims = decodeJwtPart(parts[1]);
    if (header.alg !== 'RS256' || typeof header.kid !== 'string' || !header.kid || header.kid.length > 256) throw new Error('invalid header');
    let key = (await googleKeys()).find(item => item.kid === header.kid && item.kty === 'RSA' && item.use === 'sig' && item.alg === 'RS256');
    if (!key) key = (await googleKeys(true)).find(item => item.kid === header.kid && item.kty === 'RSA' && item.use === 'sig' && item.alg === 'RS256');
    if (!key || typeof key.n !== 'string' || typeof key.e !== 'string'
      || !/^[A-Za-z0-9_-]+$/.test(key.n) || !/^[A-Za-z0-9_-]+$/.test(key.e)) throw new Error('invalid or unknown key');
    const jwk: JsonWebKey = { kty: 'RSA', n: key.n, e: key.e, alg: 'RS256', use: 'sig' };
    const publicKey = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    const verified = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', publicKey,
      Buffer.from(parts[2], 'base64url'), new TextEncoder().encode(`${parts[0]}.${parts[1]}`));
    if (!verified) throw new Error('invalid signature');
    const now = Math.floor(Date.now() / 1000);
    if (!['https://accounts.google.com', 'accounts.google.com'].includes(String(claims.iss))
      || claims.aud !== process.env.GOOGLE_CLIENT_ID || claims.azp !== undefined && claims.azp !== process.env.GOOGLE_CLIENT_ID
      || typeof claims.exp !== 'number' || !Number.isSafeInteger(claims.exp) || claims.exp <= now
      || typeof claims.iat !== 'number' || !Number.isSafeInteger(claims.iat) || claims.iat > now + 120
      || claims.nbf !== undefined && (typeof claims.nbf !== 'number' || claims.nbf > now + 120)
      || claims.nonce !== nonce || claims.email_verified !== true
      || typeof claims.sub !== 'string' || !/^[\x21-\x7e]{1,255}$/.test(claims.sub)
      || typeof claims.email !== 'string' || claims.email.length > 320
      || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(claims.email)) throw new Error('invalid claims');
    const email = claims.email.trim().toLowerCase();
    const name = typeof claims.name === 'string' && claims.name.trim() ? claims.name.trim().slice(0, 80) : email.split('@')[0].slice(0, 64);
    return { subjectHash: googleSubjectHash(claims.sub), email, name, gmail: email.endsWith('@gmail.com') };
  } catch {
    throw new GoogleAuthError(401, 'GOOGLE_AUTH_FAILED', 'Google identity verification failed.');
  }
}

export async function exchangeGoogleCode(code: string, challenge: Challenge): Promise<GoogleIdentity> {
  if (!googleAuthConfigured() || !/^[\x21-\x7e]{1,2048}$/.test(code)) throw new GoogleAuthError(401, 'GOOGLE_AUTH_FAILED', 'Google authorization response is invalid.');
  try {
    const response = await fetch(TOKEN_URL, { method: 'POST', redirect: 'manual', signal: AbortSignal.timeout(10_000),
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
      body: new URLSearchParams({ code, client_id: process.env.GOOGLE_CLIENT_ID!, client_secret: process.env.GOOGLE_CLIENT_SECRET!,
        redirect_uri: `${expectedOrigin()}/api/auth/google/callback`, grant_type: 'authorization_code', code_verifier: challenge.verifier }) });
    const body = await limitedJson(response, MAX_TOKEN_BYTES);
    if (typeof body.id_token !== 'string') throw new Error('missing ID token');
    return verifyGoogleIdToken(body.id_token, challenge.nonce);
  } catch {
    throw new GoogleAuthError(503, 'GOOGLE_AUTH_FAILED', 'Google sign-in could not be completed. Try again.');
  }
}
