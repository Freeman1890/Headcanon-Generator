import { createServer } from 'node:http';
import { createAuthFixture, googleEmail, gmailEmail, origin } from '../tests/fixtures/auth-preview.mjs';

const { worker, mails, callbackFor } = createAuthFixture();
await worker.ready;
const page = (res, title, body) => {
  res.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex',
    'Referrer-Policy': 'no-referrer', 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'",
  });
  res.end(`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>登录意向版1 | ${title}</title><style>body{max-width:34rem;margin:3rem auto;padding:0 1rem;background:#f8fafc;color:#0f172a;font:16px/1.6 system-ui}a{color:#4338ca}li{margin:.8rem 0}article{background:white;padding:1rem;border:1px solid #e2e8f0;border-radius:8px;margin:1rem 0;overflow-wrap:anywhere}</style>
  <main><p>登录意向版1 · 本机测试</p><h1>${title}</h1>${body}<p><a href="/">返回预览首页</a></p></main></html>`);
};
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

const server = createServer(async (req, res) => {
  const url = new URL(req.url, origin);
  try {
    if (req.method === 'GET' && url.pathname === '/api/review-inbox') {
      return page(res, '测试收件箱', mails.map(mail =>
        `<article><strong>${escape(mail.to[0])}</strong>${mail.html.replaceAll(origin, '')}</article>`).join('') || '<p>这里还没有邮件。发送测试验证码或链接后刷新此页。</p>');
    }
    if (req.method === 'GET' && url.pathname === '/api/review-google') {
      const source = new URL('https://accounts.google.com/o/oauth2/v2/auth');
      source.search = url.search;
      return page(res, '模拟 Google 授权', `<ul>
        <li><a href="${escape(callbackFor(source, gmailEmail))}">继续使用 ${gmailEmail}</a></li>
        <li><a href="${escape(callbackFor(source, googleEmail))}">继续使用 ${googleEmail}</a></li>
        <li><a href="${escape(callbackFor(source, null))}">取消授权</a></li></ul>`);
    }
    const headers = new Headers();
    for (const [key, value] of Object.entries(req.headers)) if (typeof value === 'string') headers.set(key, value);
    const requestOrigin = headers.get('origin');
    if (/^http:\/\/(?:127\.0\.0\.1|localhost):\d+$/.test(requestOrigin || '')) headers.set('origin', origin);
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > 65536) { res.writeHead(413).end(); return; }
      chunks.push(chunk);
    }
    const response = await worker.dispatchFetch(url, { method: req.method, headers, ...(chunks.length ? { body: Buffer.concat(chunks) } : {}), redirect: 'manual' });
    for (const [key, value] of response.headers) if (!['set-cookie','content-length','content-encoding'].includes(key)) res.setHeader(key, value);
    const cookies = response.headers.getSetCookie();
    if (cookies.length) res.setHeader('Set-Cookie', cookies.map(value => value.replace('; Secure', '')));
    res.statusCode = response.status;
    if (response.ok && url.pathname === '/api/auth/google/start') {
      const result = await response.json();
      return res.end(JSON.stringify({ url: '/api/review-google' + new URL(result.url).search }));
    }
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch {
    res.writeHead(503, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'The local review service is unavailable.' }));
  }
});
server.listen(8796, '127.0.0.1', () => console.log('Local auth review service listening on 127.0.0.1:8796'));
