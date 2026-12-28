import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import test from "node:test";
import vm from "node:vm";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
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
    URLSearchParams,
    Intl,
    Date,
    Math,
    require(name) {
      if (["@/components/Footer", "@/components/Navigation"].includes(name)) {
        return { Footer: () => null, Navigation: () => null };
      }
      if (name === "next/link") {
        return {
          __esModule: true,
          default: ({ href, children, prefetch: _prefetch, ...props }) => {
            void _prefetch;
            return React.createElement("a", { ...props, href }, children);
          },
        };
      }
      if (name === "next/navigation") {
        return {
          usePathname: () => "/",
          useRouter: () => ({ push() {} }),
          notFound() {
            throw new Error("not found");
          },
        };
      }
      if (name.startsWith("@/") || name.startsWith(".")) {
        const base = name.startsWith("@/")
          ? path.join(root, name.slice(2))
          : path.resolve(path.dirname(file), name);
        const candidates = [base, `${base}.ts`, `${base}.tsx`, path.join(base, "index.ts")];
        const target = candidates.find((candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile());
        if (!target) throw new Error(`Missing local test module: ${name}`);
        return load(target);
      }
      return dependency(name);
    },
  }, { filename: file });
  return mod.exports;
}

const { shouldLoadAdSense, ADSENSE_SCRIPT_SRC } = load("lib/adsense.ts");
const { generateInstantPreview } = load("lib/instant-headcanon.ts");
const { WRITING_GUIDES } = load("lib/guides.ts");
const sitemap = load("app/sitemap.ts").default;

test("AdSense script loads only on content pages and skips utility, legal, and share routes", () => {
  assert.equal(
    ADSENSE_SCRIPT_SRC,
    "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1667029295017290"
  );
  for (const allowed of [
    "/",
    "/guides",
    "/guides/what-is-a-headcanon",
    "/relationship-headcanon-generator",
    "/fandom/jujutsu-kaisen/gojo-satoru",
    "/es/ship-headcanon-generator",
  ]) {
    assert.equal(shouldLoadAdSense(allowed), true, `expected AdSense allowed on ${allowed}`);
  }
  for (const excluded of [
    "/my-headcanons",
    "/my-headcanons/",
    "/contact",
    "/pricing",
    "/privacy",
    "/terms",
    "/share",
    "/share/example-id",
    "/api/generate",
  ]) {
    assert.equal(shouldLoadAdSense(excluded), false, `expected AdSense excluded on ${excluded}`);
  }
});

test("privacy, about, and contact pages include AdSense compliance disclosures without changing TDH", () => {
  const privacy = load("app/privacy/page.tsx");
  const privacyHtml = renderToStaticMarkup(React.createElement(privacy.default));
  assert.equal(privacy.metadata.title, "Privacy Policy | Headcanon Generator Data Practices");
  assert.ok(privacyHtml.includes("https://adssettings.google.com/"));
  assert.ok(privacyHtml.includes("https://www.aboutads.info/choices/"));
  assert.ok(privacyHtml.includes("https://policies.google.com/technologies/partner-sites"));
  assert.ok(privacyHtml.includes("Children&#x27;s privacy") || privacyHtml.includes("Children's privacy"));

  const about = load("app/about/page.tsx");
  const aboutHtml = renderToStaticMarkup(React.createElement(about.default));
  assert.equal(about.metadata.title, "About Headcanon Generator | Site and Writing Tools");
  assert.ok(!aboutHtml.includes("original model is unverified"));
  assert.ok(aboutHtml.includes("Who maintains this site"));

  const contact = load("app/contact/page.tsx");
  const contactHtml = renderToStaticMarkup(React.createElement(contact.default));
  assert.equal(contact.metadata.title, "Contact Headcanon Generator | Questions and Feedback");
  assert.ok(contactHtml.includes("Draft a support or editorial message"));
  assert.ok(contactHtml.includes("Editorial corrections and response times"));
});

test("free instant preview incorporates custom fandom/setting and AU framing for unlisted inputs", () => {
  const { preview } = generateInstantPreview({
    characterName: "Marcus Vance",
    workName: "Original Sci-Fi",
    mode: "character",
    tone: "any",
    canon: "au",
  }, [], true);
  assert.equal(preview.source, "Original Sci-Fi custom templates");
  assert.equal(preview.unlocked.length, 2);
  assert.ok(preview.unlocked.every((line) => line.includes("Marcus Vance")));
  assert.ok(preview.unlocked.every((line) => line.includes("Original Sci-Fi")));
  assert.ok(preview.unlocked.every((line) => line.startsWith("AU angle:")));
});

test("custom settings survive every random draw, including tone and relationship templates", () => {
  for (const mode of ["character", "relationship", "oc"]) {
    const workName = "Orbit $& Station";
    const input = { characterName: "Marcus Vance", secondCharacter: "Zia", workName, mode, tone: "funny" };
    for (let i = 0; i < 20; i++) {
      const { preview } = generateInstantPreview(input);
      assert.ok(preview.unlocked.every((line) => line.includes(workName)));
    }
  }
});

test("all 12 writing guides including 6 new editorial guides are registered in sitemap with diagrams", () => {
  assert.equal(WRITING_GUIDES.length, 12);
  const urls = new Set(sitemap().map((item) => item.url));
  for (const slug of [
    "how-to-avoid-ooc-in-fanfiction",
    "slow-burn-relationship-headcanons",
    "oc-backstory-template-and-examples",
    "found-family-headcanon-guide",
    "au-worldbuilding-for-character-headcanons",
    "turning-a-headcanon-into-a-scene",
  ]) {
    assert.ok(urls.has(`https://headcanongenerator.run/guides/${slug}`), `missing guide ${slug}`);
  }
  assert.ok(fs.existsSync(path.join(root, "public/images/headcanon-workflow-diagram.svg")));
  assert.ok(fs.existsSync(path.join(root, "public/images/canon-headcanon-fanon-diagram.svg")));
});
