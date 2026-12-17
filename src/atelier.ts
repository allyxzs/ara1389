// Core: design score, budget, timeline and coherence for historic-inspired projects.
export interface Elemento {
  name: string; origin: string; material: string; scale: number;
  difficulty: number; appeal: number; unitCost: number; units: number;
}
export interface Item {
  name: string; score: number; level: string; detail: string;
  actions: string[]; scale: number; material: string; cost: number;
}
export interface Result {
  items: Item[];
  summary: { elements: number; budget: number; weeks: number; coherence: number; materials: number };
}
const round2 = (x: number): number => Math.round(x * 100) / 100;
export function level(score: number): string {
  return score >= 70 ? "centerpiece" : score >= 50 ? "supporting" : "accent_role";
}
export function elementCost(e: Elemento): number {
  return round2(e.units * e.unitCost * (1 + e.difficulty / 20));
}
export function design(elements: Elemento[]): Result {
  if (!Array.isArray(elements) || elements.length === 0) throw new Error("no elements");
  for (const e of elements) {
    if (!e.name || !e.material) throw new Error("element without name/material");
    if (!(e.scale >= 1 && e.scale <= 10) || !(e.difficulty >= 1 && e.difficulty <= 10) ||
        !(e.appeal >= 0 && e.appeal <= 100) || !(e.unitCost >= 0) || !(e.units >= 1)) {
      throw new Error(`invalid numbers: ${e.name}`);
    }
  }
  const items: Item[] = elements.map((e) => {
    const score = round2(0.6 * e.appeal + 0.4 * (100 - e.difficulty * 10));
    const actions: string[] = [];
    if (score >= 70) actions.push("prototype_first");
    if (e.difficulty >= 7) actions.push("simplify");
    actions.push("sketch_detail", "source_material", "pair_palette", "test_finish");
    return {
      name: e.name, score, level: level(score),
      detail: `${e.origin} · ${e.material} · x${e.units}`,
      actions: actions.slice(0, 3), scale: e.scale, material: e.material, cost: elementCost(e),
    };
  }).sort((x, y) => y.score - x.score || x.name.localeCompare(y.name));
  const budget = round2(items.reduce((s, i) => s + i.cost, 0));
  const work = elements.reduce((s, e) => s + e.difficulty * e.units, 0);
  const weeks = Math.max(1, Math.ceil(work / 18));
  const materials = new Set(elements.map((e) => e.material)).size;
  const coherence = round2(Math.max(0, 100 - (materials - 1) * 12));
  return { items, summary: { elements: elements.length, budget, weeks, coherence, materials } };
}
export function demoElements(): Elemento[] {
  return [
    { name: "Arched arcade", origin: "colonial square", material: "brick", scale: 9, difficulty: 7, appeal: 92, unitCost: 420, units: 6 },
    { name: "Tile roof pitch", origin: "old town houses", material: "clay tile", scale: 7, difficulty: 5, appeal: 84, unitCost: 260, units: 8 },
    { name: "Stone fountain", origin: "market square", material: "stone", scale: 6, difficulty: 8, appeal: 88, unitCost: 900, units: 1 },
    { name: "Iron balcony", origin: "19th c. facades", material: "iron", scale: 4, difficulty: 6, appeal: 76, unitCost: 310, units: 4 },
    { name: "Cobblestone path", origin: "historic lanes", material: "stone", scale: 5, difficulty: 4, appeal: 70, unitCost: 140, units: 10 },
  ];
}
export function demo(): Result { return design(demoElements()); }
