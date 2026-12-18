import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const script = readFileSync("vector/cookie-consent.js", "utf8");
class Element {
  constructor() { this.events = {}; this.children = []; this.hidden = false; }
  append(...items) { this.children.push(...items); }
  setAttribute() {}
  addEventListener(name, fn) { this.events[name] = fn; }
  querySelector() { return this.child ||= new Element(); }
  focus() {}
  click() { this.events.click?.({}); }
}
function page(href, storage = new Map()) {
  const location = new URL(href);
  const head = new Element(), body = new Element(), events = {};
  const document = {
    documentElement: { lang: "en" }, head, body, cookie: "",
    createElement: () => new Element(),
    querySelector: () => null,
    addEventListener: (name, fn) => { events[name] = fn; },
  };
  const window = { name: "", addEventListener() {} };
  const localStorage = {
    getItem: key => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, value),
  };
  const history = { state: null, replaceState: (_state, _title, url) => { location.href = String(url); } };
  runInNewContext(script, { document, window, localStorage, location, history, URL, URLSearchParams });
  const panel = body.children[1];
  return { panel, location, events, settings: body.children[0], actions: panel.child };
}
test("hosted pages remember acceptance and a later necessary-only choice", () => {
  const storage = new Map();
  const first = page("https://vector.example/vector-concept.html", storage);
  assert.equal(first.panel.hidden, false);
  first.actions.children[0].click();
  assert.equal(first.panel.hidden, true);
  const next = page("https://vector.example/experiences.html", storage);
  assert.equal(next.panel.hidden, true);
  next.settings.click();
  next.actions.children[1].click();
  assert.equal(page("https://vector.example/discover.html", storage).panel.hidden, true);
  assert.equal(storage.get("vector_cookie_choice"), "necessary");
});
test("local files carry the choice to sibling pages with isolated storage", () => {
  const first = page("file:///project/vector/vector-concept.html");
  first.actions.children[0].click();
  const link = { href: "file:///project/vector/experience-details.html?experience=e1" };
  first.events.click({ target: { closest: () => link } });
  const next = page(link.href);
  assert.equal(next.panel.hidden, true);
  assert.equal(next.location.searchParams.get("experience"), "e1");
  const external = { href: "https://example.com/" };
  first.events.click({ target: { closest: () => external } });
  assert.equal(external.href, "https://example.com/");
});
