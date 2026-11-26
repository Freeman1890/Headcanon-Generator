export function safeReturnPath(value: unknown) {
  if (typeof value !== 'string' || value.length > 1024 || !value.startsWith('/') || /^[/][/%]/.test(value) || /[\\\x00-\x20]/.test(value)) return '/';
  try {
    const url = new URL(value, 'https://site.invalid');
    const path = decodeURIComponent(url.pathname);
    if (url.origin !== 'https://site.invalid' || /^\/(?:[/\\]|api(?:\/|$))/i.test(path)) return '/';
    url.searchParams.delete('auth');
    return url.pathname + url.search + url.hash;
  } catch { return '/'; }
}
