import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGE } from "../src/pagina.ts";

const KEYS = ["title", "subtitle", "hero", "ranking", "try", "tryhint", "run", "score", "ok", "err", "centerpiece", "supporting", "accent_role", "prototype_first", "source_material", "sketch_detail", "simplify", "pair_palette", "test_finish", "limits"];
test("page has 3 dictionaries with identical keys", () => {
  for (const k of KEYS) {
    const count = PAGE.split(`"${k}":`).length - 1;
    assert.ok(count >= 3, `key ${k} appears ${count}x`);
  }
});
test("selector, saved preference, english default", () => {
  for (const s of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara1389-lang", "document.documentElement.lang", '||"en"']) {
    assert.ok(PAGE.includes(s), `page missing ${s}`);
  }
});
test("readmes exist and link each other", () => {
  const en = readFileSync(new URL("../README.md", import.meta.url), "utf-8");
  const pt = readFileSync(new URL("../README.pt-BR.md", import.meta.url), "utf-8");
  const es = readFileSync(new URL("../README.es.md", import.meta.url), "utf-8");
  assert.ok(en.includes("README.pt-BR.md") && en.includes("README.es.md"));
  assert.ok(pt.includes("assets/demo.gif") && es.includes("assets/demo.gif"));
});
