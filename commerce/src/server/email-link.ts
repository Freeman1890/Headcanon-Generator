import { randomBytes } from 'node:crypto';
import site from '../config/site.json';
import { bodyJson, completeSignIn, emailConfigured, ensureEmailAccount, getOrigin, hash, HttpError, iso, json, limitEmailRequests, normalizeEmail, requireMutation, sendSignInEmail } from './auth';
import { getDb, transaction } from './db';
import { safeReturnPath } from './auth-return';

export async function requestEmailLink(request: Request) {
  requireMutation(request);
  const body = await bodyJson(request);
  const email = normalizeEmail(body.email);
  if (!emailConfigured()) throw new HttpError(503, 'Email sign-in is temporarily unavailable.');
  const token = randomBytes(32).toString('base64url');
  const tokenHash = hash(token);
  const destination = new URL(safeReturnPath(body.returnTo), getOrigin());
  const returnTo = destination.pathname + destination.hash;
  transaction(db => {
    limitEmailRequests(email);
    db.prepare('DELETE FROM email_signin_links WHERE expires_at <= ?').run(iso());
    db.prepare('INSERT INTO email_signin_links VALUES(?,?,?,NULL,?)')
      .run(tokenHash, iso(), iso(new Date(Date.now() + 600_000)), returnTo);
  });
  // Adapted from website-template template-v1.2.0. The fragment is only read by the confirmation page.
  const fragment = new URLSearchParams({ email, token }).toString().replaceAll('&', '&amp;');
  const url = new URL('/api/auth/link', getOrigin()).href;
  await sendSignInEmail(email, `Your ${site.brand} sign-in link`,
    `<p><a href="${url}#${fragment}">Confirm sign-in</a></p><p>This link expires in 10 minutes and works once.</p>`);
  return json({ ok: true });
}

export async function verifyEmailLink(request: Request) {
  requireMutation(request);
  const body = await bodyJson(request);
  const email = normalizeEmail(body.email);
  if (typeof body.token !== 'string' || !/^[A-Za-z0-9_-]{43}$/.test(body.token)) throw new HttpError(401, 'This link has expired or already been used.');
  const tokenHash = hash(body.token);
  return transaction(db => {
    const link = db.prepare('UPDATE email_signin_links SET used_at=? WHERE token_hash=? AND used_at IS NULL AND expires_at>? RETURNING return_to')
      .get(iso(), tokenHash, iso());
    if (!link) throw new HttpError(401, 'This link has expired or already been used.');
    const response = completeSignIn(ensureEmailAccount(email));
    const result = json({ returnTo: safeReturnPath(link.return_to) });
    result.headers.set('Set-Cookie', response.headers.get('Set-Cookie')!);
    return result;
  });
}

export function renderEmailLinkPage() {
  const nonce = randomBytes(18).toString('base64');
  // The isolated page avoids analytics or third-party requests while the link is present.
  return new Response(`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Confirm sign-in | Headcanon Generator</title>
<style nonce="${nonce}">
*{box-sizing:border-box}body{margin:0;display:grid;min-height:100dvh;place-items:center;background:#f8fafc;color:#0f172a;font:14px/1.5 system-ui,sans-serif}
main{width:min(384px,calc(100% - 32px));padding:24px;border:1px solid #e2e8f0;border-radius:8px;background:white;box-shadow:0 20px 25px -5px #0002;overflow-wrap:anywhere}
h1{margin:0 0 16px;font-size:20px}p{margin:0 0 16px}strong{display:block}
button{width:100%;min-height:44px;border:0;border-radius:8px;background:#4f39f6;color:white;font:500 14px system-ui;cursor:pointer}
button:disabled{opacity:.55}a{display:block;margin-top:14px;padding-block:8px;text-align:center;color:#4338ca}#error{margin:8px 0;color:#b91c1c}
:focus-visible{outline:2px solid #4f39f6;outline-offset:3px}
@media(prefers-color-scheme:dark){body{background:#0f172a;color:#f1f5f9}main{background:#020617;border-color:#334155}a{color:#a5b4fc}#error{color:#fca5a5}}
</style></head>
<body><main><h1 id="heading">Confirm sign-in</h1>
<p id="identity" hidden>Continue to Headcanon Generator as <strong id="email"></strong></p>
<button id="confirm" type="button" hidden>Confirm sign-in</button>
<p id="error" role="status" hidden></p><a id="back" href="/">Back to Headcanon Generator</a>
<noscript>Enable JavaScript to confirm sign-in.</noscript>
</main><script nonce="${nonce}">
const fragment = new URLSearchParams(location.hash.slice(1));
const email = fragment.get('email') || '';
const token = fragment.get('token') || '';
history.replaceState(null, '', location.pathname);
const heading = document.getElementById('heading');
const confirm = document.getElementById('confirm');
const identity = document.getElementById('identity');
const error = document.getElementById('error');
const back = document.getElementById('back');
function showError(message) { error.textContent = message; error.hidden = false; }
function expired() {
  heading.textContent = 'Link expired';
  identity.hidden = true;
  confirm.hidden = true;
  showError('This link has expired or already been used. Request a new link.');
  back.href = '/?auth=signin'; back.textContent = 'Back to sign-in';
}
if (email.length <= 320 && /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email) && /^[A-Za-z0-9_-]{43}$/.test(token)) {
  document.getElementById('email').textContent = email;
  identity.hidden = false; confirm.hidden = false;
  confirm.addEventListener('click', async () => {
    confirm.disabled = true; confirm.textContent = 'Signing in...'; error.hidden = true;
    try {
      const response = await fetch('/api/auth/link/verify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, token }) });
      if (response.ok) {
        if (typeof BroadcastChannel === 'function') {
          const channel = new BroadcastChannel('headcanon-auth');
          channel.postMessage('signed-in');
          channel.close();
        }
        location.replace((await response.json()).returnTo); return;
      }
      if (response.status === 401) { expired(); return; }
      showError(response.status === 409 ? 'Another account is signed in here. Sign out of that account before using this link.' : 'Sign-in is unavailable. Try again.');
    } catch { showError('Sign-in is unavailable. Try again.'); }
    confirm.disabled = false; confirm.textContent = 'Confirm sign-in';
  });
} else { expired(); }
</script></body></html>`, { headers: {
    'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow',
    'Referrer-Policy': 'no-referrer', 'X-Content-Type-Options': 'nosniff',
    'Content-Security-Policy': `default-src 'none'; script-src 'nonce-${nonce}'; style-src 'nonce-${nonce}'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`,
  } });
}
