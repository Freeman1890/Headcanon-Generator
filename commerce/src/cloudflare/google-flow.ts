import { accountForEmail, accountFromSession } from './routing';
import { constantTimeEqual, hash, json, readCookie } from '../server/auth';
import site from '../config/site.json';
import { GoogleAuthError, clearGoogleCookie, exchangeGoogleCode, googleAuthConfigured, readGoogleChallenge, startGoogleChallenge } from '../server/google-auth';
import { safeReturnPath } from '../server/auth-return';

function proof(request: Request) {
  return hash(readCookie(request, `${site.slug}_session`) || '');
}

export async function googleFlow(request: Request, env: Env, accountId: string | null, callback: boolean) {
  if (!callback) {
    if (request.method !== 'POST' || request.headers.get('origin') !== env.APP_ORIGIN) return json({ error: 'A same-origin POST is required.' }, 403);
    if (!googleAuthConfigured()) return json({ error: 'Google sign-in is unavailable. You can still use email.' }, 503);
    const body = await request.json().catch(() => null) as { mode?: unknown; returnTo?: unknown } | null;
    const isLink = body?.mode === 'link';
    if (isLink && (!accountId || !(await env.ACCOUNTS.getByName(accountId).checkEmailProof(new Request(request.url, { headers: request.headers }), accountId)))) {
      return json({ code: 'EMAIL_SIGN_IN_REQUIRED', error: 'Verify your email with a code before connecting Google.' }, 401);
    }
    if (!isLink && accountId) return json({ error: 'Sign out before using a different account.' }, 409);
    const result = await startGoogleChallenge(isLink ? 'link' : 'login', safeReturnPath(body?.returnTo),
      isLink ? accountId! : undefined, isLink ? proof(request) : undefined);
    return json({ url: result.url }, 200, { 'Set-Cookie': result.cookie });
  }

  if (request.method !== 'GET') return json({ error: 'Method not allowed.' }, 405);
  let returnTo = '/';
  let status = 'google-failed';
  let sessionCookie: string | null = null;
  try {
    const params = new URL(request.url).searchParams;
    const challenge = await readGoogleChallenge(request, params.get('state') || '');
    returnTo = challenge.returnTo;
    if (params.has('error') || params.get('iss') !== 'https://accounts.google.com') throw new Error('Google sign-in was canceled or invalid.');
    if (challenge.mode === 'link' && (!accountId || challenge.accountId !== accountId ||
      !constantTimeEqual(challenge.sessionProof || '', proof(request)) ||
      !(await env.ACCOUNTS.getByName(accountId).checkEmailProof(request, accountId)))) {
      throw new GoogleAuthError(401, 'EMAIL_SIGN_IN_REQUIRED', 'Verify your email to connect Google.');
    }
    if (challenge.mode === 'login' && accountId) throw new Error('An account is already signed in.');
    const identity = await exchangeGoogleCode(params.get('code') || '', challenge);
    const candidate = accountForEmail(identity.email, env.ACCOUNT_ROUTING_SECRET);
    if (challenge.mode === 'link' && candidate !== accountId) {
      status = 'google-mismatch';
    } else {
      const target = await env.USER_DIRECTORY.getByName('google-identities-v1')
        .resolveGoogleAccount(identity.subjectHash, candidate, identity.email, challenge.mode, identity.gmail);
      if (!target) {
        status = challenge.mode === 'login' ? 'google-verify' : 'google-conflict';
      } else if (challenge.mode === 'link') {
        status = 'google-connected';
      } else {
        sessionCookie = await env.ACCOUNTS.getByName(target).signInFromGoogle(target);
        if (sessionCookie) status = 'google-success';
      }
    }
  } catch (error) {
    if (error instanceof GoogleAuthError && error.code === 'EMAIL_SIGN_IN_REQUIRED') status = 'google-verify';
  }
  const destination = new URL(returnTo, env.APP_ORIGIN);
  destination.searchParams.set('auth', status);
  const headers = new Headers({
    Location: destination.pathname + destination.search + destination.hash,
    'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer', 'X-Robots-Tag': 'noindex, nofollow',
  });
  headers.append('Set-Cookie', clearGoogleCookie());
  if (sessionCookie) headers.append('Set-Cookie', sessionCookie);
  return new Response(null, { status: 303, headers });
}
