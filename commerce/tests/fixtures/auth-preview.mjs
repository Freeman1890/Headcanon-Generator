import { createHash, generateKeyPairSync, randomBytes, sign } from 'node:crypto';
import { resolve } from 'node:path';
import { Miniflare, Response, convertV4MiniflareOptions } from 'miniflare';

export const origin = 'https://headcanon-review.test';
export const googleEmail = 'headcanon.review@example.test';
export const gmailEmail = 'headcanon.review@gmail.com';

export function createAuthFixture() {
  const keys = generateKeyPairSync('rsa', { modulusLength: 2048 });
  const jwk = { ...keys.publicKey.export({ format: 'jwk' }), kid: 'fixture', use: 'sig', alg: 'RS256' };
  const mails = [];
  const codes = new Map();
  const bindings = {
    APP_MODE: 'live', APP_ORIGIN: origin, AUTH_ENABLED: 'true', GOOGLE_AUTH_ENABLED: 'true',
    GENERATION_ENABLED: 'false', PAYMENTS_ENABLED: 'false', EMAIL_FROM: 'Headcanon Review <sender@example.test>',
    SESSION_SECRET: randomBytes(32).toString('hex'), ACCOUNT_ROUTING_SECRET: randomBytes(32).toString('hex'),
    RESEND_API_KEY: 'fixture-only', GOOGLE_CLIENT_ID: 'fixture-client', GOOGLE_CLIENT_SECRET: 'fixture-only',
  };
  const worker = new Miniflare(convertV4MiniflareOptions({
    name: 'headcanon-auth-fixture', modulesRoot: resolve('dist'),
    modules: [{ type: 'ESModule', path: resolve('dist/worker.mjs') }],
    compatibilityDate: '2026-09-21', compatibilityFlags: ['nodejs_compat'], bindings,
    durableObjects: { ACCOUNTS: { className: 'AccountState', useSQLite: true }, USER_DIRECTORY: { className: 'UserDirectory', useSQLite: true } },
    ratelimits: { AUTH_LIMITER: { simple: { limit: 100, period: 60 }, namespace_id: '1011' } },
    outboundService: async request => {
      const url = new URL(request.url);
      if (url.href === 'https://api.resend.com/emails') {
        const mail = await request.json();
        mails.unshift(mail);
        if (mails.length > 20) mails.pop();
        return Response.json({ id: 'fixture-mail' });
      }
      if (url.href === 'https://www.googleapis.com/oauth2/v3/certs') return Response.json({ keys: [jwk] });
      if (url.href === 'https://oauth2.googleapis.com/token') {
        const fields = new URLSearchParams(await request.text());
        const code = fields.get('code');
        const grant = codes.get(code);
        codes.delete(code);
        const challenge = createHash('sha256').update(fields.get('code_verifier') || '').digest('base64url');
        if (!grant || challenge !== grant.challenge || fields.get('client_id') !== bindings.GOOGLE_CLIENT_ID ||
            fields.get('redirect_uri') !== origin + '/api/auth/google/callback') return Response.json({ error: 'invalid_grant' }, { status: 401 });
        const now = Math.floor(Date.now() / 1000);
        const encode = value => Buffer.from(JSON.stringify(value)).toString('base64url');
        const jwt = `${encode({ alg: 'RS256', kid: jwk.kid })}.${encode({
          iss: 'https://accounts.google.com', aud: bindings.GOOGLE_CLIENT_ID, sub: grant.subject,
          email: grant.email, email_verified: true, nonce: grant.nonce, iat: now, exp: now + 120,
        })}`;
        return Response.json({ id_token: `${jwt}.${sign('RSA-SHA256', Buffer.from(jwt), keys.privateKey).toString('base64url')}` });
      }
      return Response.json({ error: 'External service disabled in review' }, { status: 503 });
    },
  }));
  function callbackFor(authorization, email, subject = email) {
    const source = new URL(authorization);
    const nonce = source.searchParams.get('nonce');
    const state = source.searchParams.get('state');
    const challenge = source.searchParams.get('code_challenge');
    if (![nonce, state, challenge].every(value => /^[\w-]{43}$/.test(value || ''))) throw new Error('Invalid test challenge');
    const query = new URLSearchParams({ state, iss: 'https://accounts.google.com' });
    if (email) {
      const code = randomBytes(32).toString('base64url');
      codes.set(code, { challenge, nonce, email, subject });
      if (codes.size > 30) codes.delete(codes.keys().next().value);
      query.set('code', code);
    } else {
      query.set('error', 'access_denied');
    }
    return '/api/auth/google/callback?' + query;
  }
  return { worker, mails, callbackFor };
}
