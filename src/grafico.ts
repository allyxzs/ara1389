import { demo } from "./atelier.ts";
export function graficoSvg(): string {
  const r = demo();
  const h = 70 + 44 * r.items.length;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="${h}" viewBox="0 0 880 ${h}">\n<rect width="880" height="${h}" fill="#170b08"/>\n<text x="36" y="42" font-family="sans-serif" font-size="24" font-weight="bold" fill="#fff3ec">ARA 1389 — Historic Cities Atelier</text>\n`;
  r.items.forEach((it, i) => {
    const y = 66 + i * 44;
    const w = Math.min(100, Math.max(4, it.score)) * 4.4;
    s += `<text x="36" y="${y + 18}" font-family="sans-serif" font-size="15" fill="#dcb8a6">${it.name}</text>\n`;
    s += `<rect x="330" y="${y}" width="440" height="20" rx="10" fill="#ffffff22"/>\n`;
    s += `<rect x="330" y="${y}" width="${w.toFixed(1)}" height="20" rx="10" fill="#e2725b"/>\n`;
    s += `<text x="782" y="${y + 17}" font-family="sans-serif" font-size="15" fill="#fff3ec">${it.score.toFixed(1)}</text>\n`;
  });
  return s + "</svg>\n";
}
