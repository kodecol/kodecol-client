/**
 * Vista previa (1200×630) del catálogo comercial: /images/og/catalogo.png.
 *
 * Uso: pnpm og:catalogo   (necesita el Chromium de Playwright: pnpm exec playwright install chromium)
 *
 * Es lo que ve quien recibe el enlace de /catalogo por WhatsApp, LinkedIn o
 * correo: la promesa del héroe, la pradera de la marca y los tres precios de
 * partida, para que el enlace ya venda antes de abrirse.
 *
 * Se dibuja con Chromium (como generate_library_og.mjs) porque librsvg ignora
 * los @font-face incrustados y la serif itálica es parte de la frase.
 *
 * Los planes y sus precios se leen de src/features/catalog/content.ts, la misma
 * fuente que pinta la página: si cambia un precio, basta volver a correr esto.
 */
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";
import { escape_xml, root, write_png } from "./lib/image_helpers.mjs";

const OG = { width: 1200, height: 630 };
const file_url = (relative) => pathToFileURL(resolve(root, relative)).href;

/* Nombres cortos para que las tres cápsulas quepan en una línea. */
const SHORT_NAMES = {
  "Landing de impacto": "Landing",
  "Sitio de marca": "Sitio de marca",
  "Tienda premium": "Tienda",
};

async function read_plans() {
  const source = await readFile(resolve(root, "src/features/catalog/content.ts"), "utf8");
  const block = source.slice(source.indexOf("export const CATALOG_PLANS"));
  const pattern = /name: "([^"]+)",\s*summary:[^\n]*\n\s*price: \{ prefix: "([^"]+)", amount: "([^"]+)", currency: "([^"]+)"/g;
  const plans = [...block.matchAll(pattern)].slice(0, 3).map((match) => ({
    name: SHORT_NAMES[match[1]] ?? match[1],
    prefix: match[2],
    amount: match[3],
    currency: match[4],
  }));
  if (plans.length !== 3) throw new Error(`Se esperaban 3 planes en content.ts y se leyeron ${plans.length}`);
  return plans;
}

function card_html(plans) {
  const pills = plans
    .map(
      (plan) =>
        `<li><span class="n">${escape_xml(plan.name)}</span><span class="p"><small>${escape_xml(plan.prefix.toLowerCase())}</small>${escape_xml(plan.amount)}<em>${escape_xml(plan.currency)}</em></span></li>`,
    )
    .join("");

  return `<!doctype html><html><head><meta charset="utf-8"><style>
    @font-face{font-family:Sora;font-weight:100 800;src:url(${file_url("assets/og_fonts/Sora-Variable.ttf")})}
    @font-face{font-family:Poppins;font-weight:400;src:url(${file_url("assets/og_fonts/Poppins-Regular.ttf")})}
    @font-face{font-family:Poppins;font-weight:600;src:url(${file_url("assets/og_fonts/Poppins-SemiBold.ttf")})}
    @font-face{font-family:'Instrument Serif';font-style:italic;src:url(${file_url("assets/og_fonts/InstrumentSerif-Italic.ttf")})}
    *{margin:0;padding:0;box-sizing:border-box}
    body{width:${OG.width}px;height:${OG.height}px;position:relative;overflow:hidden;background:#04110f;color:#f2f7f5;font-family:Poppins}
    .bg{position:absolute;inset:0;background:url(${file_url("public/images/scenes/cta_desktop.jpg")}) 62% 70%/cover}
    .veil{position:absolute;inset:0;background:linear-gradient(90deg,rgba(4,17,15,.96) 0%,rgba(4,17,15,.86) 40%,rgba(4,17,15,.28) 72%,rgba(4,17,15,.1) 100%),linear-gradient(180deg,rgba(4,17,15,.35),transparent 30%,transparent 70%,rgba(4,17,15,.55))}
    .txt{position:absolute;left:72px;top:76px;width:1000px}
    .eb{display:flex;align-items:center;gap:14px;font-weight:600;font-size:17px;letter-spacing:.2em;text-transform:uppercase;color:#34e0a1}
    .eb::before{content:"";width:34px;height:2px;background:#34e0a1}
    h1{margin-top:28px;font-family:Sora;font-weight:700;font-size:66px;line-height:1;letter-spacing:-.045em;white-space:nowrap}
    h1 span{display:block;margin-top:6px;font-family:'Instrument Serif';font-style:italic;font-weight:400;font-size:76px;letter-spacing:-.01em;color:#dff6ec}
    ul{position:absolute;left:72px;bottom:120px;display:flex;gap:12px;list-style:none}
    li{display:flex;flex-direction:column;gap:6px;padding:14px 20px 15px;border-radius:20px;background:rgba(12,35,31,.72);border:1px solid rgba(255,255,255,.14);box-shadow:inset 0 1px 0 rgba(255,255,255,.1)}
    .n{font-size:15px;color:#9fb8b0}
    .p{font-family:Sora;font-weight:700;font-size:34px;letter-spacing:-.03em;line-height:1}
    .p small{margin-right:8px;font-family:Poppins;font-weight:400;font-size:15px;letter-spacing:0;color:#9fb8b0}
    .p em{margin-left:6px;font-style:normal;font-family:Poppins;font-weight:600;font-size:15px;letter-spacing:.02em;color:#9fb8b0}
    .foot{position:absolute;left:72px;right:72px;bottom:50px;display:flex;align-items:center;justify-content:space-between}
    .foot img{height:32px}
    .foot span{font-size:19px;color:rgba(242,247,245,.78);letter-spacing:.01em}
  </style></head><body>
    <div class="bg"></div><div class="veil"></div>
    <div class="txt">
      <p class="eb">Catálogo 2027 · Precios</p>
      <h1>No hacemos páginas.<span>Hacemos que te recuerden.</span></h1>
    </div>
    <ul>${pills}</ul>
    <div class="foot"><img src="${file_url("public/images/logo/imagotipo-white.png")}" alt=""><span>kodecol.co/catalogo</span></div>
  </body></html>`;
}

async function main() {
  const plans = await read_plans();
  /* Se abre como archivo (no con setContent): about:blank no carga file://. */
  const work = await mkdtemp(resolve(tmpdir(), "og-catalogo-"));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: OG, deviceScaleFactor: 1 });
  const html = resolve(work, "card.html");
  await writeFile(html, card_html(plans));
  await page.goto(pathToFileURL(html).href, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await write_png(resolve(root, "public/images/og/catalogo.png"), await page.screenshot({ type: "png" }));
  await browser.close();
  await rm(work, { recursive: true, force: true });
  console.log("OG del catálogo: public/images/og/catalogo.png");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
