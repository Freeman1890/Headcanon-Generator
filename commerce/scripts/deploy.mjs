import { spawnSync } from 'node:child_process';
import { mkdtemp, writeFile, unlink, rmdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
if (process.env.CF_PAGES !== '1' && process.env.WORKERS_CI !== '1') {
  throw new Error('Production deployment is allowed only from Cloudflare Builds.');
}
const branch = process.env.CF_PAGES_BRANCH || process.env.WORKERS_CI_BRANCH;
if (branch !== 'main') throw new Error('Only main may deploy production commerce.');
const required = ['SESSION_SECRET', 'ACCOUNT_ROUTING_SECRET', 'KIE_API_KEY', 'RESEND_API_KEY', 'WAFFO_PRIVATE_KEY'];
const google = ['GOOGLE_CLIENT_ID', 'GOOGLE_CLIENT_SECRET'];
function readBundle(name) {
  if (!process.env[name]) return null;
  try {
    const bundle = JSON.parse(process.env[name]);
    if (bundle && typeof bundle === 'object' && !Array.isArray(bundle)) return bundle;
  } catch { /* Do not echo the credential contents on a parse error. */ }
  throw new Error(`${name} must be a JSON object.`);
}

let directory;
let file;
const args = ['node_modules/wrangler/bin/wrangler.js', 'deploy'];
try {
  const existing = readBundle('HEADCANON_BUILD_SECRETS');
  const googleBundle = readBundle('HEADCANON_GOOGLE_BUILD_SECRETS');
  const valid = (bundle, name) => typeof bundle?.[name] === 'string' && bundle[name].trim().length > 0;
  if (existing && !required.every(name => valid(existing, name))) throw new Error('The initial Headcanon secret bundle is incomplete.');
  const googleSource = googleBundle || existing;
  const configuredGoogle = google.filter(name => valid(googleSource, name));
  if (configuredGoogle.length === 1 || (googleBundle && !configuredGoogle.length)) throw new Error('The Google OAuth client ID and secret must be supplied together.');
  const values = Object.fromEntries([
    ...(existing ? required.map(name => [name, existing[name]]) : []),
    ...configuredGoogle.map(name => [name, googleSource[name]]),
  ]);
  if (Object.keys(values).length) {
    directory = await mkdtemp(join(tmpdir(), 'headcanon-build-secrets-'));
    file = join(directory, 'secrets.json');
    await writeFile(file, JSON.stringify(values), { mode: 0o600 });
    args.push('--secrets-file', file);
  }
  const env = { ...process.env };
  delete env.HEADCANON_BUILD_SECRETS;
  delete env.HEADCANON_GOOGLE_BUILD_SECRETS;
  const result = spawnSync(process.execPath, args, { stdio: 'inherit', env });
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
} finally {
  if (file) await unlink(file);
  if (directory) await rmdir(directory);
}
