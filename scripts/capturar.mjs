// Saca las capturas de los sitios del portafolio a public/capturas/<id>.jpg (1440 × 900, primera pantalla).
// Uso: npm run capturas            (todas)
//      npm run capturas -- chita   (solo las que se nombren)
import { chromium } from "playwright";

export const SITIOS = [
  { id: "ozmo", url: "https://www.ozmoit.com/global-campus/" },
  { id: "fynsa", url: "https://www.fynsa.com/" },
  { id: "valuelist", url: "https://www.valuelist.cl/" },
  { id: "chita", url: "https://chita.cl/", antes: async (p) => { await p.keyboard.press("Escape"); await p.locator("button:has-text('×'), .close, [aria-label*='errar' i], [aria-label*='lose' i]").first().click({ timeout: 3000 }).catch(() => {}); } },
  { id: "cedral", url: "https://calculadora-cedral.web.app/" },
  { id: "gyplac", url: "https://calculadora-gyplac.web.app/" },
  { id: "franservice", url: "https://franservice.cl/" },
  { id: "hdl", url: "https://hdl.uandes.cl/" },
  { id: "axis", url: "https://axis-biomecanica.web.app/" },

  { id: "estilos", url: "https://lucas-vergara.github.io/estilos/sitio.html" },
  { id: "cartelera", url: "https://lucas-vergara.github.io/cartelera-conce/" },

  { id: "bitacora", url: "https://bitacora-lv.web.app/" },
  // Apps con login: se capturan desde su servidor local sin login (VITE_AUTH_DESACTIVADA=1), levantado a mano.
  { id: "panel", url: "http://localhost:5301/", local: true },
  { id: "politico", url: "http://localhost:5304/", local: true },
  { id: "habitos", url: "http://localhost:5305/", local: true, antes: async (p) => { await p.fill("input[type=password], input", "habitos").catch(() => {}); await p.keyboard.press("Enter"); await p.waitForTimeout(3000); const luces = p.locator("button[aria-pressed]"); for (const i of [0, 2, 3]) await luces.nth(i).click().catch(() => {}); await p.waitForTimeout(3500); } },
];

const pedidos = process.argv.slice(2);
const lista = pedidos.length ? SITIOS.filter((s) => pedidos.includes(s.id)) : SITIOS.filter((s) => !s.local);

const navegador = await chromium.launch();
const contexto = await navegador.newContext({
  viewport: { width: 1440, height: 900 },
  locale: "es-CL",
  userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36",
});
for (const s of lista) {
  const pagina = await contexto.newPage();
  try {
    await pagina.goto(s.url, { waitUntil: "networkidle", timeout: 45000 }).catch(() => {});
    await pagina.waitForTimeout(s.espera ?? 4000);
    if (s.antes) { await s.antes(pagina); await pagina.waitForTimeout(1500); }
    await pagina.screenshot({ path: `public/capturas/${s.id}.jpg`, type: "jpeg", quality: 82 });
    console.log("✓", s.id, pagina.url());
  } catch (e) {
    console.log("✗", s.id, e.message.split("\n")[0]);
  }
  await pagina.close();
}
await navegador.close();
