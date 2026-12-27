import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

const loadDependency = createRequire(import.meta.url);

const compile = (path) => ts.transpileModule(fs.readFileSync(new URL(path, import.meta.url), "utf8"), {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    jsx: ts.JsxEmit.ReactJSX,
    esModuleInterop: true,
  },
}).outputText;

const clarityModule = { exports: {} };
vm.runInNewContext(compile("../lib/clarity.ts"), { exports: clarityModule.exports });
const { CLARITY_ACTIVATE_EVENT, CLARITY_BOOTSTRAP } = clarityModule.exports;
const pageviewModule = { exports: {} };
vm.runInNewContext(compile("../lib/pageview.ts"), { exports: pageviewModule.exports });
const { PAGEVIEW_ACTIVATE_EVENT, PAGEVIEW_BOOTSTRAP } = pageviewModule.exports;
const compiled = compile("../components/Analytics.tsx");
const consentKey = "headcanon-analytics-consent-v3";

function mount(saved = null, pathname = "/", storageBlocked = false, legacy = null, legacyKey = "headcanon-analytics-consent") {
  let state = null;
  const effects = [];
  const events = [];
  const storage = new Map(saved === null ? [] : [[consentKey, saved]]);
  if (legacy !== null) storage.set(legacyKey, legacy);
  const testModule = { exports: {} };
  vm.runInNewContext(compiled, {
    module: testModule,
    exports: testModule.exports,
    Event,
    require(name) {
      if (name === "@/lib/measurement") return { measure() {}, initializeMeasurement() { events.push("ga-init"); } };
      if (name === "react") {
        return {
          useState: () => [state, (value) => { state = value; }],
          useEffect: (callback) => { effects.push(callback); },
        };
      }
      if (name === "next/navigation") return { usePathname: () => pathname };
      if (name === "next/script") return { __esModule: true, default: "analytics-script" };
      if (name === "next/link") return { __esModule: true, default: "a" };
      if (name === "@/lib/clarity") return clarityModule.exports;
      if (name === "@/lib/pageview") return pageviewModule.exports;
      return loadDependency(name);
    },
    window: {
      dispatchEvent(event) { events.push(event.type); },
      localStorage: {
        getItem(key) {
          if (storageBlocked) throw new Error("Storage unavailable");
          return storage.get(key) ?? null;
        },
        setItem(key, value) {
          if (storageBlocked) throw new Error("Storage unavailable");
          storage.set(key, value);
        },
      },
      setTimeout(callback) { callback(); return 1; },
      clearTimeout() {},
    },
  });
  const render = () => {
    effects.length = 0;
    const tree = testModule.exports.Analytics();
    return tree;
  };
  render();
  effects[0]();
  const activate = () => { render(); effects[1](); };
  return { render, storage, activate, events };
}

function elements(tree, predicate) {
  if (!tree || typeof tree !== "object") return [];
  if (Array.isArray(tree)) return tree.flatMap((child) => elements(child, predicate));
  return [
    ...(predicate(tree) ? [tree] : []),
    ...elements(tree.props?.children, predicate),
  ];
}

const dialogs = (tree) => elements(tree, (node) => node.props?.role === "dialog");
const scripts = (tree) => elements(tree, (node) => node.type === "analytics-script");

test("new or invalid consent keeps the choice visible without loading analytics", () => {
  for (const saved of [null, "", "invalid"]) {
    const app = mount(saved);
    assert.equal(dialogs(app.render()).length, 1);
    assert.equal(scripts(app.render()).length, 0);
  }
});

test("allowing analytics saves consent and initializes GA once and renders one loader", () => {
  const app = mount();
  elements(app.render(), (node) => node.type === "button" && node.props.children === "Allow analytics")[0].props.onClick();
  assert.equal(app.storage.get(consentKey), "accepted");
  assert.equal(dialogs(app.render()).length, 0);
  const tags = scripts(app.render());
  assert.equal(tags.length, 1);
  assert.equal(tags.filter((tag) => tag.props.src?.includes("G-L1SQ5EQQ4Q")).length, 1);
  app.activate();
  assert.deepEqual(app.events, ["ga-init", CLARITY_ACTIVATE_EVENT, PAGEVIEW_ACTIVATE_EVENT]);
});

test("declining analytics saves the choice and keeps scripts disabled", () => {
  const app = mount();
  elements(app.render(), (node) => node.type === "button" && node.props.children === "Decline")[0].props.onClick();
  assert.equal(app.storage.get(consentKey), "declined");
  assert.equal(dialogs(app.render()).length, 0);
  assert.equal(scripts(app.render()).length, 0);
  app.activate();
  assert.deepEqual(app.events, []);
});

test("returning visitors retain their accepted or declined choice", () => {
  for (const saved of ["accepted", "declined"]) {
    const app = mount(saved);
    assert.equal(dialogs(app.render()).length, 0);
    assert.equal(scripts(app.render()).length, saved === "accepted" ? 1 : 0);
  }
});

test("blocked storage leaves a usable prompt and allows a page-local choice", () => {
  const app = mount(null, "/", true);
  assert.equal(dialogs(app.render()).length, 1);
  elements(app.render(), (node) => node.type === "button" && node.props.children === "Allow analytics")[0].props.onClick();
  assert.equal(dialogs(app.render()).length, 0);
  assert.equal(scripts(app.render()).length, 1);
});

test("share pages do not show a prompt or load analytics", () => {
  for (const saved of [null, "accepted", "declined"]) {
    const app = mount(saved, "/share/example");
    assert.equal(app.render(), null);
    app.activate();
    assert.deepEqual(app.events, []);
  }
});

test("legacy GA-only consent does not enable Clarity and old declines are honored", () => {
  for (const legacy of ["accepted", "declined"]) {
    const app = mount(null, "/", false, legacy);
    assert.equal(dialogs(app.render()).length, legacy === "accepted" ? 1 : 0);
    assert.equal(scripts(app.render()).length, 0);
    app.activate();
    assert.deepEqual(app.events, []);
  }
});

test("old choices never opt visitors into Pageview and declines stay effective", () => {
  for (const legacy of ["accepted", "declined"]) {
    const app = mount(null, "/", false, legacy, "headcanon-analytics-consent-v2");
    assert.equal(dialogs(app.render()).length, legacy === "accepted" ? 1 : 0);
    app.activate();
    assert.deepEqual(app.events, []);
  }
});

test("Pageview loads once in the production head after consent and skips private URLs", () => {
  function tagsAfterConsent(location = {}, referrer = "") {
    const window = new EventTarget();
    window.location = { hostname: "headcanongenerator.run", pathname: "/", hash: "", search: "", ...location };
    const tags = [];
    const document = {
      referrer,
      head: { appendChild(tag) { tags.push(tag); } },
      getElementById: id => tags.find(tag => tag.id === id),
      createElement: tagName => ({ tagName, setAttribute(key, value) { this[key] = value; } }),
    };
    vm.runInNewContext(PAGEVIEW_BOOTSTRAP, { window, document });
    assert.equal(tags.length, 0);
    window.dispatchEvent(new Event(PAGEVIEW_ACTIVATE_EVENT));
    window.dispatchEvent(new Event(PAGEVIEW_ACTIVATE_EVENT));
    return tags;
  }
  const tags = tagsAfterConsent({ pathname: "/es" });
  assert.equal(tags.length, 1);
  assert.equal(tags[0].tagName, "script");
  assert.equal(tags[0].src, "https://app.pageview.app/js/script.js");
  assert.equal(tags[0]["data-domain"], "headcanongenerator.run");
  assert.equal(tags[0].defer, true);
  for (const entry of [{ pathname: "/share/name" }, { search: "?q=private" }, { hash: "#headcanon=test" }, { hostname: "preview.pages.dev" }]) {
    assert.equal(tagsAfterConsent(entry).length, 0);
  }
  assert.equal(tagsAfterConsent({}, "https://headcanongenerator.run/?q=private").length, 0);
});

function mountClarity(location = {}) {
  const elementsById = new Map();
  const page = new EventTarget();
  page.location = { hostname: "headcanongenerator.run", pathname: "/", search: "", ...location };
  const head = { insertBefore(script) { elementsById.set(script.id, script); } };
  elementsById.set("headcanon-clarity-bootstrap", { parentNode: head });
  const document = {
    getElementById: (id) => elementsById.get(id),
    createElement: (tagName) => ({ tagName }),
  };
  vm.runInNewContext(CLARITY_BOOTSTRAP, { window: page, document });
  const activate = () => page.dispatchEvent(new Event(CLARITY_ACTIVATE_EVENT));
  const script = () => document.getElementById("headcanon-clarity-tag");
  return { page, script, activate };
}

test("head bootstrap requests the exact Bing Clarity tag once after opt-in", () => {
  const app = mountClarity();
  assert.equal(app.script(), undefined);
  app.activate();
  const script = app.script();
  assert.equal(script.src, "https://www.clarity.ms/tag/zogx8ovyzp?ref=bwt");
  assert.equal(script.async, 1);
  assert.equal(script.referrerPolicy, "no-referrer");
  const [command, consent] = app.page.clarity.q[0];
  assert.equal(command, "consentv2");
  assert.equal(consent.analytics_Storage, "granted");
  assert.equal(consent.ad_Storage, "denied");
  app.activate();
  assert.equal(app.script(), script);
  assert.equal(app.page.clarity.q.length, 1);
});

test("Clarity does not start on share pages, query URLs, or preview hosts", () => {
  for (const location of [{ pathname: "/share/name" }, { search: "?q=private" }, { hostname: "example.pages.dev" }]) {
    const app = mountClarity(location);
    app.activate();
    assert.equal(app.script(), undefined);
    assert.equal(app.page.clarity, undefined);
  }
});
