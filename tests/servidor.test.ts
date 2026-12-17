import { test } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/servidor.ts";

async function withServer(fn: (base: string) => Promise<void>): Promise<void> {
  const server = createApp();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  try { await fn(`http://127.0.0.1:${port}`); } finally { server.close(); }
}
test("health endpoint", async () => {
  await withServer(async (base) => {
    const r = await fetch(`${base}/api/health`);
    const j = await r.json() as { ok: boolean; agente: string; porta: number };
    assert.equal(r.status, 200);
    assert.deepEqual(j, { ok: true, agente: "ara1389", porta: 13890 });
  });
});
test("demo and design endpoints", async () => {
  await withServer(async (base) => {
    const demo = await (await fetch(`${base}/api/demo`)).json() as { items: unknown[] };
    assert.equal(demo.items.length, 5);
    const ok = await fetch(`${base}/api/design`, { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ elements: [{ name: "A", origin: "x", material: "stone", scale: 5, difficulty: 5, appeal: 80, unitCost: 100, units: 2 }] }) });
    assert.equal(ok.status, 200);
    const bad = await fetch(`${base}/api/design`, { method: "POST", body: JSON.stringify({ elements: [] }) });
    assert.equal(bad.status, 400);
  });
});
test("page served", async () => {
  await withServer(async (base) => {
    const r = await fetch(`${base}/`);
    assert.equal(r.status, 200);
    assert.ok((await r.text()).includes("ARA 1389"));
  });
});
