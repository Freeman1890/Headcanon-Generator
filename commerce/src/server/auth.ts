// Extracted from the starter's email/session/credit implementation. See source-manifest.json.
import { updateUserAttribution } from './order-attribution';
import siteConfig from '../config/site.json';
import planConfig from '../config/plans.json';
import { createHash, createHmac, randomBytes, randomInt, randomUUID, timingSafeEqual } from 'node:crypto';
import type { Database as DatabaseSync } from './db-types';
import { currentExecution } from './execution-context';
import { getDb, transaction } from './db';
import { stateFor } from './account-state';
type Row = Record<string, unknown>;

const SESSION_COOKIE = `${siteConfig.slug}_session`;

let previewSessionSecret: string | undefined;

class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

function appMode(): 'preview' | 'live' {
  if (process.env.APP_MODE === 'live' || process.env.APP_MODE === 'preview') return process.env.APP_MODE;
  throw new HttpError(503, 'APP_MODE must be explicitly configured as preview or live.');
}

function now() {
  return new Date();
}

function iso(value = now()) {
  return value.toISOString();
}

function addDays(date: Date, days: number) {
  const result = new Date(date);
  result.setUTCDate(result.getUTCDate() + days);
  return result;
}

function getOrigin() {
  return process.env.APP_ORIGIN || 'http://127.0.0.1:3100';
}

function sessionSecret() {
  if (process.env.SESSION_SECRET) return process.env.SESSION_SECRET;
  if (appMode() === 'live') throw new HttpError(503, 'Account authentication is not configured.');
  return previewSessionSecret ??= randomBytes(32).toString('base64url');
}

function hash(value: string) {
  return createHash('sha256').update(value).digest('hex');
}

function sign(value: string) {
  return createHmac('sha256', sessionSecret()).update(value).digest('base64url');
}

function constantTimeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

function id() {
  return randomUUID();
}

function json(value: unknown, status = 200, extra: HeadersInit = {}) {
  const headers = new Headers(extra);
  headers.set('Content-Type', 'application/json; charset=utf-8');
  headers.set('Cache-Control', 'no-store');
  return new Response(JSON.stringify(value), { status, headers });
}

function withCookie(response: Response, cookie: string) {
  response.headers.append('Set-Cookie', cookie);
  return response;
}

function sessionCookie(sessionId: string, maxAge = 60 * 60 * 24 * 30) {
  const secure = appMode() === 'live' ? '; Secure' : '';
  return `${SESSION_COOKIE}=${sessionId}.${sign(sessionId)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`;
}

function clearSessionCookie() {
  const secure = appMode() === 'live' ? '; Secure' : '';
  return `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`;
}

function readCookie(request: Request, name: string) {
  const raw = request.headers.get('cookie') || '';
  for (const part of raw.split(';')) {
    const [key, ...rest] = part.trim().split('=');
    if (key === name) return rest.join('=');
  }
  return undefined;
}

type Session = { id: string; userId: string; csrfToken: string; role: string };

function csrfTokenForSession(sessionId: string) {
  return createHmac('sha256', sessionSecret()).update(`csrf:${sessionId}`).digest('base64url');
}

function getSession(request: Request): Session | null {
  const value = readCookie(request, SESSION_COOKIE);
  if (!value) return null;
  const dot = value.lastIndexOf('.');
  if (dot < 1) return null;
  const sessionId = value.slice(0, dot);
  if (!constantTimeEqual(value.slice(dot + 1), sign(sessionId))) return null;
  const row = getDb().prepare(`
    SELECT s.id, s.user_id, s.csrf_hash, s.expires_at, u.role
    FROM sessions s JOIN users u ON u.id=s.user_id
    WHERE s.id=?
  `).get(sessionId) as Row | undefined;
  if (!row || String(row.expires_at) <= iso()) return null;
  const csrfToken = csrfTokenForSession(sessionId);
  if (!constantTimeEqual(hash(csrfToken), String(row.csrf_hash))) return null;
  return {
    id: String(row.id),
    userId: String(row.user_id),
    csrfToken,
    role: String(row.role || 'user'),
  };
}

function requireSession(request: Request) {
  const session = getSession(request);
  if (!session) throw new HttpError(401, 'Sign in is required.');
  return session;
}

function requireOrigin(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin || origin !== getOrigin()) throw new HttpError(403, 'A same-origin request is required.');
}

function requireMutation(request: Request, session?: Session) {
  requireOrigin(request);
  if (session) {
    const token = request.headers.get('x-csrf-token');
    if (!token || !constantTimeEqual(token, session.csrfToken)) throw new HttpError(403, 'The CSRF token is missing or invalid.');
  }
}

function userRow(userId: string) {
  return getDb().prepare('SELECT id,email,name,mode,role,created_at FROM users WHERE id=?').get(userId) as Row | undefined;
}

function publicUser(userId: string) {
  const user = userRow(userId);
  if (!user) throw new HttpError(401, 'The signed-in account no longer exists.');
  return { id: String(user.id), email: String(user.email), name: String(user.name) };
}

function authenticatedEmail(request: Request, mutation = false): string | null {
  const session = getSession(request);
  if (!session) return null;
  if (mutation) {
    try { requireMutation(request, session); }
    catch { return null; }
  }
  const row = userRow(session.userId);
  return row?.mode === 'live' ? String(row.email).trim().toLowerCase() : null;
}

function normalizeEmail(value: unknown) {
  if (typeof value !== 'string') throw new HttpError(400, 'A valid email address is required.');
  const email = value.trim().toLowerCase();
  if (email.length > 320 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new HttpError(400, 'A valid email address is required.');
  return email;
}

async function bodyJson(request: Request): Promise<Record<string, unknown>> {
  try {
    const value = await request.json() as unknown;
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('object expected');
    return value as Record<string, unknown>;
  } catch {
    throw new HttpError(400, 'Request JSON is invalid.');
  }
}

function reservedAmount(userId: string) {
  const row = getDb().prepare(`SELECT COALESCE(SUM(amount),0) AS amount FROM reservations WHERE user_id=? AND status='reserved'`).get(userId) as Row;
  return Number(row.amount || 0);
}

function createSession(userId: string) {
  const accountId = currentExecution()?.accountId;
  const sessionId = accountId ? `${accountId}.${id()}` : id();
  // The raw token is derived from the signed session id. Only its hash is
  // persisted, while GET /state can reproduce the same token after refresh.
  const csrfToken = csrfTokenForSession(sessionId);
  transaction((db) => db.prepare('INSERT INTO sessions(id,user_id,csrf_hash,created_at,expires_at) VALUES(?,?,?,?,?)').run(sessionId, userId, hash(csrfToken), iso(), iso(addDays(now(), planConfig.entitlements.free.days))));
  return { sessionId, csrfToken };
}

export function completeSignIn(userId: string, emailVerified = false) {
  const session = createSession(userId);
  if (emailVerified) getDb().prepare('INSERT INTO email_session_proofs VALUES(?,?)').run(session.sessionId, Date.now());
  return withCookie(json(stateFor(userId, session.csrfToken)), sessionCookie(session.sessionId));
}

export function hasRecentEmailProof(request: Request, accountId: string) {
  const session = getSession(request);
  if (!session || session.userId !== accountId) return false;
  const proof = getDb().prepare('SELECT verified_at FROM email_session_proofs WHERE session_id=?').get(session.id);
  return Number(proof?.verified_at || 0) > Date.now() - 600_000;
}

export function ensureEmailAccount(email: string) {
  const db = getDb();
  const existing = db.prepare("SELECT id FROM users WHERE email=? AND mode='live'").get(email);
  if (existing) return String(existing.id);
  if (db.prepare("SELECT id FROM users WHERE email=?").get(email)) throw new HttpError(409, 'Use a different email address.');
  const userId = currentExecution()?.accountId || id();
  db.prepare('INSERT INTO users(id,email,name,mode,created_at) VALUES(?,?,?,?,?)').run(userId, email, email.split('@')[0].slice(0, 64), 'live', iso());
  return userId;
}

export const emailAuthSchema = `
  CREATE TABLE IF NOT EXISTS email_session_proofs (
    session_id TEXT PRIMARY KEY REFERENCES sessions(id) ON DELETE CASCADE, verified_at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS email_signin_links (
    token_hash TEXT PRIMARY KEY, created_at TEXT NOT NULL, expires_at TEXT NOT NULL, used_at TEXT, return_to TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS google_account_provision (subject_hash TEXT PRIMARY KEY);
`;

export function limitEmailRequests(email: string) {
  const row = getDb().prepare(`SELECT
    (SELECT COUNT(*) FROM email_codes WHERE email=? AND created_at>?) +
    (SELECT COUNT(*) FROM email_signin_links WHERE created_at>?) AS count`)
    .get(email, iso(new Date(Date.now() - 600_000)), iso(new Date(Date.now() - 600_000)));
  if (Number(row?.count || 0) >= 5) throw new HttpError(429, 'Too many sign-in emails. Try again in 10 minutes.');
}

export async function sendSignInEmail(email: string, subject: string, html: string) {
  if (!emailConfigured()) throw new HttpError(503, 'Email sign-in is temporarily unavailable.');
  const mailer = currentExecution()?.loginMail;
  if (mailer) {
    try {
      const result = await mailer.send({ from: { name: 'Headcanon Generator', email: 'login@headcanongenerator.run' },
        to: email, subject, html, replyTo: 'support@headcanongenerator.run' });
      if (result.messageId) return;
    } catch { /* Do not expose recipient or provider details. */ }
    throw new HttpError(503, 'We could not send your sign-in email. Please try again later.');
  }
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST', signal: AbortSignal.timeout(15_000), redirect: 'manual',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: process.env.EMAIL_FROM, to: [email], subject, html }),
    });
    if (response.ok) return;
  } catch { /* Keep provider details out of the sign-in dialog. */ }
  throw new HttpError(503, 'The email could not be sent. Try again.');
}

export function emailConfigured() {
  return appMode() === 'live' && Boolean(currentExecution()?.loginMail || (process.env.RESEND_API_KEY && process.env.EMAIL_FROM));
}

async function requestEmailCode(request: Request) {
  requireMutation(request);
  const email = normalizeEmail((await bodyJson(request)).email);
  if (!emailConfigured()) throw new HttpError(503, 'Email sign-in is temporarily unavailable.');
  limitEmailRequests(email);
  const code = String(randomInt(100000, 1000000));
  transaction((db) => db.prepare('INSERT INTO email_codes(id,email,code_hash,expires_at,created_at) VALUES(?,?,?,?,?)').run(id(), email, hash(code), iso(new Date(Date.now() + 10 * 60_000)), iso()));
  await sendSignInEmail(email, `Your ${siteConfig.brand} sign-in code`, `<p>Your sign-in code is <strong>${code}</strong>. It expires in 10 minutes.</p>`);
  return json({ ok: true });
}

async function verifyEmailCode(request: Request) {
  requireMutation(request);
  const body = await bodyJson(request);
  const email = normalizeEmail(body.email);
  const code = typeof body.code === 'string' ? body.code.trim() : '';
  if (!/^\d{6}$/.test(code)) throw new HttpError(400, 'A six-digit sign-in code is required.');
  const row = getDb().prepare(`SELECT * FROM email_codes WHERE email=? ORDER BY created_at DESC,rowid DESC LIMIT 1`).get(email) as Row | undefined;
  if (!row || row.used_at || String(row.expires_at) <= iso() || Number(row.attempts) >= 5 || !constantTimeEqual(String(row.code_hash), hash(code))) {
    if (row) transaction((db) => db.prepare('UPDATE email_codes SET attempts=attempts+1 WHERE id=?').run(String(row.id)));
    throw new HttpError(401, 'The sign-in code is invalid or expired.');
  }
  return transaction((db) => {
    db.prepare('UPDATE email_codes SET used_at=? WHERE id=?').run(iso(), String(row.id));
    const userId = ensureEmailAccount(email);
    updateUserAttribution(db,userId,body.analyticsAttribution);
    return completeSignIn(userId, true);
  });
}

function logout(request: Request) {
  const session = getSession(request);
  requireMutation(request, session || undefined);
  if (session) transaction((db) => db.prepare('DELETE FROM sessions WHERE id=?').run(session.id));
  return withCookie(json({ ok: true }), clearSessionCookie());
}

function reserveChildCredits(db: DatabaseSync, userId: string, jobId: string, childId: string, amount: number) {
  let need = amount;
  const grants = db.prepare(`SELECT * FROM grants WHERE user_id=? AND remaining>0 AND expires_at>? ORDER BY expires_at,created_at,id`).all(userId, iso()) as Row[];
  for (const grant of grants) {
    if (need <= 0) break;
    const take = Math.min(need, Number(grant.remaining));
    db.prepare('UPDATE grants SET remaining=remaining-? WHERE id=? AND remaining>=?').run(take, String(grant.id), take);
    db.prepare('INSERT INTO reservations(id,user_id,job_id,child_id,grant_id,amount,status,created_at) VALUES(?,?,?,?,?,?,?,?)').run(id(), userId, jobId, childId, String(grant.id), take, 'reserved', iso());
    need -= take;
  }
  if (need > 0) throw new HttpError(402, `Not enough credits. This operation requires ${amount} credit${amount === 1 ? '' : 's'}.`);
}
export { HttpError, appMode, now, iso, addDays, getOrigin, sessionSecret, hash, sign, constantTimeEqual, id, json, withCookie, sessionCookie, clearSessionCookie, readCookie, csrfTokenForSession, getSession, requireSession, requireOrigin, requireMutation, userRow, publicUser, authenticatedEmail, normalizeEmail, bodyJson, createSession, requestEmailCode, verifyEmailCode, logout, reserveChildCredits, reservedAmount };
