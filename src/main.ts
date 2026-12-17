import { readFileSync, writeFileSync } from "node:fs";
import { demo, design, type Result } from "./atelier.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

function title(lang: string): string {
  if (lang === "pt") return "Ateliê de Cidades Históricas";
  if (lang === "es") return "Taller de Ciudades Históricas";
  return "Historic Cities Atelier";
}
function printResult(r: Result): void {
  for (const it of r.items) {
    console.log(`- ${it.name.padEnd(20)} score ${it.score.toFixed(1).padStart(5)} ${it.level.padEnd(12)} ${it.detail} cost ${it.cost.toFixed(2)}`);
  }
  console.log(`${r.summary.elements} elements · budget ${r.summary.budget.toFixed(2)} · ${r.summary.weeks} weeks · coherence ${r.summary.coherence.toFixed(0)}`);
}
const raw = process.argv.slice(2);
let lang = "en";
const args: string[] = [];
for (let i = 0; i < raw.length; i++) {
  if (raw[i] === "--lang" && i + 1 < raw.length) { lang = raw[++i]; } else { args.push(raw[i]); }
}
const cmd = args[0];
try {
  if (cmd === "--version" || cmd === "version") {
    console.log("ara1389 1.0.0");
  } else if (cmd === "demo") {
    console.log(`ARA 1389 — ${title(lang)} (demo, 2026-12-17)`);
    printResult(demo());
  } else if (cmd === "design") {
    if (!args[1]) throw new Error("usage: ara1389 design <file.json>");
    const parsed = JSON.parse(readFileSync(args[1], "utf-8"));
    console.log(`ARA 1389 — ${title(lang)}`);
    printResult(design(parsed.elements));
  } else if (cmd === "grafico") {
    if (args[1]) { writeFileSync(args[1], graficoSvg()); console.log(`grafico written to ${args[1]}`); }
    else { process.stdout.write(graficoSvg()); }
  } else if (cmd === "serve") {
    serve();
  } else {
    console.error("usage: ara1389 [--lang en|pt|es] demo|design <file.json>|grafico [path]|serve|--version");
    process.exit(2);
  }
} catch (e) {
  console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
  process.exit(2);
}
