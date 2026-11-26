import test from 'node:test';
import assert from 'node:assert/strict';
import { createAuthFixture, origin, googleEmail, gmailEmail } from './fixtures/auth-preview.mjs';

test('all sign-in methods preserve account identity, with explicit verification and single-use links', { timeout: 45000 }, async () => {
  const { worker, mails, callbackFor } = createAuthFixture();
  const request = (path, body, cookie, requestOrigin = origin) => worker.dispatchFetch(origin + path, {
    redirect: 'manual', headers: { Origin: requestOrigin, 'Content-Type': 'application/json', ...(cookie && { Cookie: cookie }) },
    method: body ? 'POST' : 'GET', ...(body && { body: JSON.stringify(body) }),
  });
  const cookie = (response, name = 'headcanon_session') => response.headers.getSetCookie().find(value => value.startsWith(name + '='))?.split(';')[0];
  const startGoogle = async (session, mode = 'login', returnTo = '/writing-prompt-generator#generator') => {
    const response = await request('/api/auth/google/start', { mode, returnTo }, session);
    assert.equal(response.status, 200, await response.clone().text());
    return { url: (await response.json()).url, cookies: [session, cookie(response, 'headcanon_google_auth')].filter(Boolean).join('; ') };
  };
  const emailSession = async email => {
    assert.equal((await request('/api/auth/request', { email })).status, 200);
    const code = mails[0].html.match(/\b\d{6}\b/)[0];
    assert.equal((await request('/api/auth/verify', { email, code: code === '000000' ? '000001' : '000000' })).status, 401);
    const response = await request('/api/auth/verify', { email, code });
    assert.equal(response.status, 200, await response.clone().text());
    return { session: cookie(response), account: await response.json() };
  };

  try {
    const otp = await emailSession(googleEmail);
    assert.ok(otp.session);
    const unlinked = await startGoogle();
    const rejected = await request(callbackFor(unlinked.url, googleEmail), undefined, unlinked.cookies);
    assert.match(rejected.headers.get('location'), /auth=google-verify/);
    assert.equal(cookie(rejected), undefined);
    const binding = await startGoogle(otp.session, 'link');
    const bound = await request(callbackFor(binding.url, googleEmail), undefined, binding.cookies);
    assert.match(bound.headers.get('location'), /auth=google-connected/);
    const login = await startGoogle();
    const returning = await request(callbackFor(login.url, 'changed@example.test', googleEmail), undefined, login.cookies);
    assert.equal(returning.headers.get('location'), '/writing-prompt-generator?auth=google-success#generator');
    const returnedAccount = await (await request('/api/state', undefined, cookie(returning))).json();
    assert.equal(returnedAccount.user.id, otp.account.user.id);
    assert.equal(returnedAccount.balance, otp.account.balance);

    assert.equal((await request('/api/auth/link/request', { email: googleEmail, returnTo: '/oc-headcanon-generator?private=sample#generator' })).status, 200);
    const url = new URL(mails[0].html.match(/href="([^"]+)"/)[1].replaceAll('&amp;', '&'));
    assert.equal(url.search, '');
    const link = Object.fromEntries(new URLSearchParams(url.hash.slice(1)));
    const confirmation = await request(url.pathname);
    assert.match((await confirmation.text()), /Confirm sign-in/);
    assert.equal(confirmation.headers.get('Cache-Control'), 'no-store');
    assert.equal(cookie(confirmation), undefined);
    assert.equal((await request('/api/auth/link/verify', link, undefined, 'https://other.test')).status, 403);

    const newGoogle = await startGoogle(undefined, 'login', '/.//evil.test');
    const newAccount = await request(callbackFor(newGoogle.url, gmailEmail), undefined, newGoogle.cookies);
    assert.equal(newAccount.headers.get('location'), '/?auth=google-success');
    assert.ok(cookie(newAccount));
    assert.equal((await request('/api/auth/link/verify', link, cookie(newAccount))).status, 409);

    const redemptions = await Promise.all([request('/api/auth/link/verify', link), request('/api/auth/link/verify', link)]);
    assert.deepEqual(redemptions.map(response => response.status).sort(), [200, 401]);
    const used = redemptions.find(response => response.ok);
    assert.deepEqual(await used.json(), { returnTo: '/oc-headcanon-generator#generator' });
    const linkedAccount = await (await request('/api/state', undefined, cookie(used))).json();
    assert.equal(linkedAccount.user.id, otp.account.user.id);
    assert.equal((await request('/api/auth/google/start', { mode: 'link' }, cookie(used))).status, 401);
    const cancel = await startGoogle();
    const failure = await request(callbackFor(cancel.url, null), undefined, cancel.cookies);
    assert.match(failure.headers.get('location'), /auth=google-failed/);
  } finally {
    await worker.dispose();
  }
});
