import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

const root = fileURLToPath(new URL("../", import.meta.url));
const dependency = createRequire(import.meta.url);
const cache = new Map();

function load(relative) {
  const file = path.resolve(root, relative);
  if (cache.has(file)) return cache.get(file).exports;
  const mod = { exports: {} };
  cache.set(file, mod);
  const code = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  }).outputText;
  vm.runInNewContext(code, {
    module: mod,
    exports: mod.exports,
    process: { env: {} },
    URL,
    Date,
    Math,
    require(name) {
      if (name.startsWith("@/") || name.startsWith(".")) {
        const base = name.startsWith("@/") ? path.join(root, name.slice(2)) : path.resolve(path.dirname(file), name);
        const target = [base, `${base}.ts`, `${base}.tsx`].find((candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile());
        if (!target) throw new Error(`Missing local test module: ${name}`);
        return load(target);
      }
      return dependency(name);
    },
  }, { filename: file });
  return mod.exports;
}

const { SPECIALTY_GENERATORS } = load("lib/specialty-generators.ts");
const { generateInstantPreview } = load("lib/instant-headcanon.ts");
const sitemap = load("app/sitemap.ts").default;

test("all 10 specialty free generators have unique routes, rich prompt banks, and sitemap coverage", () => {
  assert.equal(SPECIALTY_GENERATORS.length, 10);
  const sitemapUrls = new Set(sitemap().map((entry) => entry.url));
  const seenSlugs = new Set();

  for (const tool of SPECIALTY_GENERATORS) {
    assert.ok(!seenSlugs.has(tool.slug), `Duplicate slug: ${tool.slug}`);
    seenSlugs.add(tool.slug);
    assert.equal(tool.path, `/${tool.slug}`);
    assert.ok(sitemapUrls.has(`https://headcanongenerator.run${tool.path}`), `Missing from sitemap: ${tool.path}`);
    assert.ok(fs.existsSync(path.join(root, "app", tool.slug, "page.tsx")), `Missing page route: app/${tool.slug}/page.tsx`);
    assert.ok(tool.prompts.length >= 18, `${tool.slug} should have at least 18 prompts`);
    assert.ok(tool.faqs.length >= 3, `${tool.slug} should have at least 3 FAQs`);
    assert.equal(new Set(tool.prompts.map((p) => p.template)).size, tool.prompts.length, `Duplicate prompt in ${tool.slug}`);
  }
});

test("instant preview returns two distinct personalized headcanons and three AI upgrade hints", () => {
  const { preview, templates } = generateInstantPreview({
    characterName: "Gojo Satoru",
    secondCharacter: "Geto Suguru",
    workName: "Jujutsu Kaisen",
    mode: "relationship",
    relationshipKind: "romance",
  });
  assert.equal(preview.unlocked.length, 2);
  assert.equal(preview.lockedHints.length, 3);
  assert.equal(templates.length, 2);
  assert.notEqual(preview.unlocked[0], preview.unlocked[1]);
  assert.ok(preview.unlocked.every((line) => line.includes("Gojo Satoru") && line.includes("Geto Suguru") && line.includes("Jujutsu Kaisen")));
});
