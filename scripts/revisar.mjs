// Revisión visual: captura la página completa a 390, 768 y 1440 px en /tmp/portafolio-revision.
// Uso: npm run build && npx vite preview --port 4173 & node scripts/revisar.mjs [url]
import { chromium } from "playwright";
import fs from "node:fs";
const url = process.argv[2] ?? "http://localhost:4173/";
fs.mkdirSync("/tmp/portafolio-revision", { recursive: true });
const b = await chromium.launch();
for (const ancho of [390, 768, 1440]) {
  const p = await b.newPage({ viewport: { width: ancho, height: 900 }, reducedMotion: "reduce" });
  const errores = [];
  p.on("pageerror", (e) => errores.push(e.message));
  p.on("console", (m) => m.type() === "error" && errores.push(m.text()));
  await p.goto(url, { waitUntil: "networkidle" });
  // Recorre la página para que carguen las imágenes diferidas.
  const alto = await p.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < alto; y += 600) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(120); }
  await p.evaluate(() => scrollTo(0, 0));
  await p.waitForTimeout(1200);
  await p.screenshot({ path: `/tmp/portafolio-revision/${ancho}.jpg`, fullPage: true, type: "jpeg", quality: 60 });
  if (ancho === 1440) for (let i = 0; i * 900 < alto; i++) {
    await p.screenshot({ path: `/tmp/portafolio-revision/1440-${String(i).padStart(2, "0")}.jpg`, type: "jpeg", quality: 70, clip: { x: 0, y: i * 900, width: 1440, height: 900 }, fullPage: true });
  }
  const desborde = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  console.log(ancho, "desborde:", desborde, errores.length ? "errores: " + errores.join(" | ") : "sin errores");
  await p.close();
}
await b.close();
