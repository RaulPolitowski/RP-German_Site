#!/usr/bin/env node
/**
 * Imagem de compartilhamento (Open Graph, 1200×630 JPEG) de cada página de vídeo:
 * a capa própria do vídeo (public/midia/videos/<slug>/capa-1280.webp: tela real
 * do sistema sobre o fundo de cinema, já com a logo) + o título e a duração
 * escritos com as fontes da marca. Fotografada pelo Chromium do Playwright.
 *   public/og/videos/<slug>.jpg
 * Rodar quando entrar vídeo novo em src/dados/videos.json:
 *   node scripts/gerar-og-dos-videos.mjs      (pesado: na máquina do Raul, sob a trava)
 */
import { chromium } from "@playwright/test";
import { mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
// tudo embutido em data: (a página nasce de setContent, que não pode ler file://)
const dados = (p, tipo) => `data:${tipo};base64,${readFileSync(join(raiz, p)).toString("base64")}`;
const MONTSERRAT = dados("public/fontes/montserrat-latin-v1.woff2", "font/woff2");
const MONO = dados("public/fontes/jetbrains-mono-latin-v1.woff2", "font/woff2");
const { videos } = JSON.parse(readFileSync(join(raiz, "src/dados/videos.json"), "utf8"));
const destino = join(raiz, "public/og/videos");
mkdirSync(destino, { recursive: true });

const escapar = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const html = (v) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Montserrat; src: url("${MONTSERRAT}") format("woff2"); font-weight: 100 900; }
@font-face { font-family: "JetBrains Mono"; src: url("${MONO}") format("woff2"); font-weight: 100 800; }
* { box-sizing: border-box; margin: 0; }
.cena { position: relative; width: 1200px; height: 630px; overflow: hidden; background: #0b091a; font-family: Montserrat; color: #fff; }
.capa { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.sombra { position: absolute; inset: 0; background: radial-gradient(95% 78% at 0% 100%, rgba(6,4,16,.92), rgba(6,4,16,.6) 48%, transparent 78%), linear-gradient(180deg, transparent 55%, rgba(6,4,16,.55)); } /* só embaixo: a logo da capa, no alto, fica intacta */
.texto { position: absolute; left: 64px; right: 64px; bottom: 56px; display: grid; gap: 16px; }
.rotulo { display: inline-flex; gap: 14px; align-items: center; font: 600 22px/1 "JetBrains Mono"; letter-spacing: .16em; text-transform: uppercase; color: #c9c4ff; }
.dur { padding: 8px 12px; border-radius: 10px; background: rgba(91,91,214,.4); box-shadow: inset 0 0 0 1.5px rgba(165,160,255,.6); color: #fff; letter-spacing: .06em; }
.titulo { max-width: 600px; font: 900 64px/1.02 Montserrat; text-transform: uppercase; text-wrap: balance; text-shadow: 0 6px 24px rgba(4,2,18,.75); }
.site { position: absolute; right: 64px; top: 52px; font: 700 20px/1 "JetBrains Mono"; letter-spacing: .14em; text-transform: uppercase; color: #a5a0ff; }
</style></head><body><div class="cena">
<img class="capa" src="${dados(`public${v.capa.webp1280}`, "image/webp")}" alt="">
<div class="sombra"></div>
<div class="site">germantech.com.br</div>
<div class="texto"><div class="rotulo">Vídeo · German Tech <span class="dur">${escapar(v.duracao)}</span></div><div class="titulo">${escapar(v.titulo).replace(/-/g, "‑")}</div></div>
</div></body></html>`;

const navegador = await chromium.launch();
try {
  const pagina = await navegador.newPage({ deviceScaleFactor: 1 });
  await pagina.setViewportSize({ width: 1200, height: 630 });
  for (const v of videos.filter((x) => x.publicar && x.capa)) {
    await pagina.setContent(html(v), { waitUntil: "load" });
    await pagina.evaluate(() => document.fonts.ready);
    const arquivo = join(destino, `${v.slug}.jpg`);
    await pagina.locator(".cena").screenshot({ path: arquivo, type: "jpeg", quality: 82 });
    console.log(`og/videos/${v.slug}.jpg  ${Math.round(statSync(arquivo).size / 1024)} KB`);
  }
} finally {
  await navegador.close();
}
