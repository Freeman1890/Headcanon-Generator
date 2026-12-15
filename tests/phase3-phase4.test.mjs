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
  const module = { exports: {} };
  cache.set(file, module);
  const code = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true,
    },
  }).outputText;
  vm.runInNewContext(
    code,
    {
      module,
      exports: module.exports,
      process: { env: {} },
      URL,
      URLSearchParams,
      Intl,
      Date,
      require(name) {
        if (["@/components/Footer", "@/components/Navigation"].includes(name)) {
          return { Footer: () => null, Navigation: () => React.createElement("header", { "data-test-navigation": "" }) };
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
          const candidates = [
            base,
            `${base}.ts`,
            `${base}.tsx`,
            path.join(base, "index.ts"),
            path.join(base, "index.tsx"),
          ];
          const target = candidates.find(
            (candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile()
          );
          if (!target) throw new Error(`Missing local test module: ${name}`);
          return load(target);
        }
        return dependency(name);
      },
    },
    { filename: file }
  );
  return module.exports;
}

const sitemap = load("app/sitemap.ts").default;
const { FANDOM_HUBS } = load("lib/fandom-hubs.ts");
const { EXTENDED_CHARACTER_EXAMPLES } = load("lib/fandom-characters.ts");
const { STATIC_HEADCANON_EXAMPLES } = load("lib/static-examples.ts");
const {
  SUPPORTED_LOCALES,
  LOCALIZED_TOOL_SLUGS,
  getLocaleBundle,
  getLocaleAlternates,
  getLocalePath,
  rollLocalizedIdeas,
} = load("lib/locales.ts");

test("Phase 3: all 28 fandom hubs and 30 character/ship pages are valid and indexed in sitemap", async () => {
  assert.equal(FANDOM_HUBS.length, 28);
  assert.equal(EXTENDED_CHARACTER_EXAMPLES.length, 25);
  const allCharacters = [...STATIC_HEADCANON_EXAMPLES, ...EXTENDED_CHARACTER_EXAMPLES];
  assert.equal(allCharacters.length, 30);

  const entries = sitemap();
  const urls = entries.map((item) => item.url);
  assert.equal(new Set(urls).size, urls.length, "sitemap must contain zero duplicate URLs");
  assert.ok(urls.length >= 125, `expected >= 125 URLs in sitemap, got ${urls.length}`);
  assert.ok(urls.includes("https://headcanongenerator.run/fandoms"));

  const hubSlugs = new Set(FANDOM_HUBS.map((hub) => hub.slug));
  assert.equal(hubSlugs.size, FANDOM_HUBS.length);
  for (const hub of FANDOM_HUBS) {
    assert.ok(urls.includes(`https://headcanongenerator.run/fandom/${hub.slug}`), `missing hub ${hub.slug}`);
  }

  const charUrls = new Set();
  for (const item of allCharacters) {
    assert.ok(!charUrls.has(item.shareUrl), `duplicate character shareUrl: ${item.shareUrl}`);
    charUrls.add(item.shareUrl);
    assert.ok(urls.includes(`https://headcanongenerator.run${item.shareUrl}`), `missing char ${item.shareUrl}`);
  }

  // Render /fandoms directory page and one extended fandom hub + character page
  const fandomsDir = load("app/fandoms/page.tsx");
  const dirHtml = renderToStaticMarkup(React.createElement(fandomsDir.default));
  assert.ok(dirHtml.includes("Baldur&#x27;s Gate 3") || dirHtml.includes("Baldur's Gate 3"));
  assert.ok(dirHtml.includes("/fandom/baldurs-gate-3/astarion"));

  const fandomHubPage = load("app/fandom/[fandom-slug]/page.tsx");
  const bg3Html = renderToStaticMarkup(
    await fandomHubPage.default({ params: Promise.resolve({ "fandom-slug": "baldurs-gate-3" }) })
  );
  assert.ok(bg3Html.includes("Free Baldur&#x27;s Gate 3 headcanon generator") || bg3Html.includes("Free Baldur's Gate 3 headcanon generator"));
  assert.ok(bg3Html.includes("Astarion"));

  const charPage = load("app/fandom/[fandom-slug]/[character-slug]/page.tsx");
  const astarionHtml = renderToStaticMarkup(
    await charPage.default({
      params: Promise.resolve({ "fandom-slug": "baldurs-gate-3", "character-slug": "astarion" }),
    })
  );
  assert.ok(astarionHtml.includes("Astarion"));
  assert.ok(astarionHtml.includes("Shadowheart"));
});

test("Phase 4: all 33 multilingual pages have bidirectional hreflang, valid prompts, and sitemap entries", () => {
  const urls = new Set(sitemap().map((item) => item.url));
  const { buildLocaleHomeMetadata, buildLocaleToolMetadata, LocaleHomePage, LocaleToolPage } =
    load("components/LocalePages.tsx");
  const homePage = load("app/page.tsx");
  const relPage = load("app/relationship-headcanon-generator/page.tsx");
  const ocPage = load("app/oc-headcanon-generator/page.tsx");
  const randPage = load("app/random-headcanon-generator/page.tsx");

  // Verify English pages carry bidirectional hreflang languages
  assert.deepEqual(homePage.metadata.alternates.languages, getLocaleAlternates("/"));
  assert.deepEqual(
    relPage.metadata.alternates.languages,
    getLocaleAlternates("/relationship-headcanon-generator")
  );
  assert.deepEqual(
    ocPage.metadata.alternates.languages,
    getLocaleAlternates("/oc-headcanon-generator")
  );
  assert.deepEqual(
    randPage.metadata.alternates.languages,
    getLocaleAlternates("/random-headcanon-generator")
  );

  for (const locale of SUPPORTED_LOCALES) {
    const bundle = getLocaleBundle(locale);
    const homeUrl = `https://headcanongenerator.run${getLocalePath(locale)}`;
    assert.ok(urls.has(homeUrl), `missing locale home in sitemap: ${homeUrl}`);

    const homeMeta = buildLocaleHomeMetadata(locale);
    assert.equal(homeMeta.alternates.canonical, homeUrl);
    assert.deepEqual(homeMeta.alternates.languages, getLocaleAlternates("/"));

    const homeHtml = renderToStaticMarkup(React.createElement(LocaleHomePage, { locale }));
    assert.ok(homeHtml.includes(`lang="${bundle.ui.langTag}"`));
    assert.ok(homeHtml.includes(`"inLanguage":"${bundle.ui.langTag}"`));

    for (const slug of LOCALIZED_TOOL_SLUGS) {
      const toolUrl = `https://headcanongenerator.run${getLocalePath(locale, slug)}`;
      assert.ok(urls.has(toolUrl), `missing locale tool in sitemap: ${toolUrl}`);

      const toolMeta = buildLocaleToolMetadata(locale, slug);
      assert.equal(toolMeta.alternates.canonical, toolUrl);
      assert.deepEqual(toolMeta.alternates.languages, getLocaleAlternates(`/${slug}`));

      const tool = bundle.tools[slug];
      assert.ok(tool.prompts.length >= 8, `${locale}/${slug} must have >= 8 prompts`);
      const rolled = rollLocalizedIdeas(tool.prompts, "Lina", "Ren");
      for (const idea of rolled.ideas) {
        assert.ok(idea.includes("Lina"));
        assert.ok(!idea.includes("{a}") && !idea.includes("{b}"));
      }

      const toolHtml = renderToStaticMarkup(
        React.createElement(LocaleToolPage, { locale, slug })
      );
      assert.ok(toolHtml.includes(`lang="${bundle.ui.langTag}"`));
      assert.ok(toolHtml.includes(`"isAccessibleForFree":true`));
    }
  }
});


test("release contract covers every indexable sitemap URL and language exactly once", () => {
  const contract = JSON.parse(fs.readFileSync(path.join(root, "prelaunch-contract.json"), "utf8"));
  const paths = contract.routes.filter(route => route.indexable).map(route => route.path);
  assert.equal(new Set(paths).size, paths.length);
  assert.deepEqual(paths.sort(), Array.from(sitemap(), row => new URL(row.url).pathname).sort());
  assert.deepEqual(contract.site.locales, ["en", ...SUPPORTED_LOCALES]);
});

test("server document language and language switcher agree on every translated route", () => {
  const { pageLanguage, languageLinks } = load("lib/locales/navigation.ts");
  for (const slug of [undefined, ...LOCALIZED_TOOL_SLUGS]) {
    const english = slug ? "/" + slug : "/";
    const targets = [english, ...SUPPORTED_LOCALES.map(loc => getLocalePath(loc, slug))];
    for (const url of targets) {
      const { code, lang } = pageLanguage(url);
      assert.equal(lang, code === "en" ? "en" : getLocaleBundle(code).ui.langTag);
      assert.deepEqual(Array.from(languageLinks(url), link => link.href), targets);
    }
  }
  assert.equal(pageLanguage("/identity").lang, "en");
  assert.equal(languageLinks("/fandoms")[1].href, "/es");
});

test("Gojo uses the same single header as the other character pages", async () => {
  const layout = load("app/fandom/[fandom-slug]/[character-slug]/layout.tsx").default;
  const page = load("app/fandom/[fandom-slug]/[character-slug]/page.tsx").default;
  const body = await page({ params: Promise.resolve({ "fandom-slug": "jujutsu-kaisen", "character-slug": "gojo-satoru" }) });
  const html = renderToStaticMarkup(React.createElement(layout, null, body));
  assert.equal((html.match(/data-test-navigation/g) || []).length, 1);
  assert.match(html, /Gojo Satoru headcanons/);
});

test("public AI model disclosure follows the configured generation model", () => {
  const config = ts.parseConfigFileTextToJson("wrangler.jsonc", fs.readFileSync(path.join(root, "commerce/wrangler.jsonc"), "utf8")).config;
  const model = { "deepseek-v4-1-flash": "DeepSeek V4.1 Flash", "gemini-3-8-flash": "Gemini 3.8 Flash" }[config.vars.KIE_MODEL];
  assert.ok(model);
  for (const name of ["components/HeroSection.tsx", "components/ExamplePreview.tsx", "components/SeoSection.tsx", "components/FeatureSection.tsx", "app/page.tsx", "public/llms.txt"]) {
    assert.ok(fs.readFileSync(path.join(root, name), "utf8").includes(model), name);
  }
  for (const copy of Object.values(load("lib/locales/navigation.ts").localizedNav)) assert.ok(copy.model.includes(model));
});
