import { test } from "node:test";
import assert from "node:assert/strict";
import { demo, design, elementCost, level } from "../src/atelier.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo sorted desc with budget and weeks", () => {
  const r = demo();
  assert.equal(r.items.length, 5);
  for (let i = 1; i < r.items.length; i++) assert.ok(r.items[i - 1].score >= r.items[i].score);
  assert.ok(r.summary.budget > 0 && r.summary.weeks >= 1);
  assert.equal(r.summary.materials, 4);
});
test("cost grows with difficulty", () => {
  const base = { name: "A", origin: "x", material: "stone", scale: 5, difficulty: 2, appeal: 50, unitCost: 100, units: 2 };
  assert.ok(elementCost({ ...base, difficulty: 8 }) > elementCost(base));
});
test("levels", () => {
  assert.equal(level(70), "centerpiece");
  assert.equal(level(50), "supporting");
  assert.equal(level(49), "accent_role");
});
test("validation rejects bad input", () => {
  assert.throws(() => design([]));
  assert.throws(() => design([{ name: "A", origin: "x", material: "m", scale: 11, difficulty: 5, appeal: 50, unitCost: 1, units: 1 }]));
  assert.throws(() => design([{ name: "A", origin: "x", material: "m", scale: 5, difficulty: 5, appeal: 101, unitCost: 1, units: 1 }]));
});
test("coherence drops with many materials", () => {
  const mk = (material: string) => ({ name: material, origin: "x", material, scale: 5, difficulty: 5, appeal: 60, unitCost: 10, units: 1 });
  assert.ok(design([mk("stone"), mk("stone")]).summary.coherence > design([mk("stone"), mk("iron"), mk("brick")]).summary.coherence);
});
test("grafico deterministic", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("<svg"));
});
