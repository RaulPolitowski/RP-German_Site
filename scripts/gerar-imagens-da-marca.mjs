#!/usr/bin/env node
/**
 * Gera as imagens fixas da marca a partir de HTML (fontes e logo oficiais),
 * fotografadas pelo Chromium do Playwright. Sem IA, sem banco de imagem.
 *   public/og/padrao.jpg                    1200×630  — compartilhamento (Open Graph, JPEG ~100 KB)
 *   public/marca/logo-germantech-clara.png  1200 px   — logo para o JSON-LD (Organization)
 *   src/app/apple-icon.png                  180×180   — ícone do iPhone (o "G" de src/app/icon.svg, sem cantos: o iOS arredonda)
 *   src/app/favicon.ico                     16/32/48  — ícone da aba para quem não lê o SVG
 *   public/marca/icone-g.svg, -192.png, -512.png      — ícones do manifesto
 *
 * Ícone da aba = "G" branco no quadrado violeta→índigo (src/app/icon.svg). É o G
 * do site antigo nas cores novas: o Raul achou o símbolo ‹/› apagado na aba
 * (03/12/2026). O ‹/› segue como símbolo da marca (avatar, guia).
 *
 * As fontes vão embutidas (data:) porque setContent abre em about:blank, que não
 * lê arquivo local: com o caminho errado a imagem saía na fonte serifada.
 * Rodar só quando a marca mudar: `node scripts/gerar-imagens-da-marca.mjs`
 * (pesado: na máquina do Raul, sob a trava).
 */
import { chromium } from "@playwright/test";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const fonte = (f) => `data:font/woff2;base64,${readFileSync(join(raiz, "public/fontes", f)).toString("base64")}`;
const svgEscura = readFileSync(join(raiz, "public/marca/logo-germantech-escura.svg"), "utf8");
const svgClara = readFileSync(join(raiz, "public/marca/logo-germantech-clara.svg"), "utf8");
const icone = readFileSync(join(raiz, "src/app/icon.svg"), "utf8");
/** o mesmo ícone sem os cantos arredondados (o iOS aplica a máscara dele) */
const iconeQuadrado = icone.replace(/rx="[\d.]+"/g, 'rx="0"');

const base = `
@font-face { font-family: Montserrat; src: url("${fonte("montserrat-latin-v1.woff2")}") format("woff2"); font-weight: 100 900; }
@font-face { font-family: "JetBrains Mono"; src: url("${fonte("jetbrains-mono-latin-v1.woff2")}") format("woff2"); font-weight: 100 800; }
* { box-sizing: border-box; margin: 0; }
body { background: transparent; }
`;

const og = `<!doctype html><html><head><meta charset="utf-8"><style>${base}
.cena { position: relative; width: 1200px; height: 630px; overflow: hidden; background: #0b091a; font-family: Montserrat; color: #fff; }
.brilho { position: absolute; inset: -10%; background:
  radial-gradient(42% 46% at 22% 26%, rgba(79,70,229,.42), transparent 70%),
  radial-gradient(46% 50% at 82% 80%, rgba(124,58,237,.36), transparent 70%),
  radial-gradient(60% 60% at 50% 50%, rgba(45,50,119,.3), transparent 75%); }
.chao { position: absolute; left: -50%; right: -50%; bottom: -10%; height: 52%; transform: perspective(520px) rotateX(64deg); transform-origin: 50% 0;
  -webkit-mask-image: linear-gradient(180deg, transparent, #000 40%); opacity: .5;
  background-image: linear-gradient(rgba(139,133,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(139,133,255,.22) 1px, transparent 1px); background-size: 64px 64px; }
.vinheta { position: absolute; inset: 0; background: radial-gradient(120% 90% at 50% 40%, transparent 55%, rgba(5,4,14,.8) 100%); }
.colchetes i { position: absolute; width: 30px; height: 30px; border: 2px solid rgba(201,196,255,.4); }
.colchetes i:nth-child(1) { left: 28px; top: 28px; border-right: 0; border-bottom: 0; }
.colchetes i:nth-child(2) { right: 28px; top: 28px; border-left: 0; border-bottom: 0; }
.colchetes i:nth-child(3) { left: 28px; bottom: 28px; border-right: 0; border-top: 0; }
.colchetes i:nth-child(4) { right: 28px; bottom: 28px; border-left: 0; border-top: 0; }
.conteudo { position: absolute; left: 80px; right: 80px; top: 74px; display: grid; gap: 30px; }
.logo svg { width: 330px; height: auto; display: block; }
.rotulo { font: 600 20px/1 "JetBrains Mono"; letter-spacing: .16em; text-transform: uppercase; color: #a5a0ff; }
h1 { font: 900 96px/1.0 Montserrat; text-transform: uppercase; letter-spacing: -.005em; text-shadow: 0 4px 18px rgba(4,2,18,.6); }
h1 b { color: #2fe07f; font-weight: 900; }
.chips { display: flex; gap: 14px; margin-top: 6px; }
.chip { padding: 12px 22px; border-radius: 16px; background: linear-gradient(90deg,#5b5bd6,#7c3aed); font: 800 24px/1 Montserrat;
  box-shadow: 0 16px 36px rgba(20,10,70,.5), 0 0 0 1px rgba(255,255,255,.14), inset 0 1px 0 rgba(255,255,255,.26); }
</style></head><body>
<div class="cena"><div class="brilho"></div><div class="chao"></div><div class="vinheta"></div><div class="colchetes"><i></i><i></i><i></i><i></i></div>
<div class="conteudo">
  <div class="logo">${svgEscura}</div>
  <div class="rotulo">Sistema de gestão // desde 2010</div>
  <h1>Tudo num<br><b>sistema só</b></h1>
  <div class="chips"><span class="chip">Caixa</span><span class="chip">Nota fiscal</span><span class="chip">Estoque</span><span class="chip">Financeiro</span></div>
</div></div></body></html>`;

const logo = `<!doctype html><html><head><meta charset="utf-8"><style>${base} .l { width: 1200px; padding: 40px; } .l svg { width: 100%; height: auto; display: block; }</style></head>
<body><div class="l">${svgClara}</div></body></html>`;

const paginaDoIcone = (svg, lado) => `<!doctype html><html><head><meta charset="utf-8"><style>${base} .i { width: ${lado}px; height: ${lado}px; } .i svg { width: ${lado}px; height: ${lado}px; display: block; }</style></head>
<body><div class="i">${svg}</div></body></html>`;

/** .ico com PNGs dentro (aceito por todos os navegadores atuais) */
function montarIco(pngs) {
  const cabecalho = Buffer.alloc(6 + 16 * pngs.length);
  cabecalho.writeUInt16LE(0, 0);
  cabecalho.writeUInt16LE(1, 2);
  cabecalho.writeUInt16LE(pngs.length, 4);
  let deslocamento = cabecalho.length;
  pngs.forEach(({ lado, dados }, i) => {
    const e = 6 + 16 * i;
    cabecalho.writeUInt8(lado >= 256 ? 0 : lado, e);
    cabecalho.writeUInt8(lado >= 256 ? 0 : lado, e + 1);
    cabecalho.writeUInt8(0, e + 2);
    cabecalho.writeUInt8(0, e + 3);
    cabecalho.writeUInt16LE(1, e + 4);
    cabecalho.writeUInt16LE(32, e + 6);
    cabecalho.writeUInt32LE(dados.length, e + 8);
    cabecalho.writeUInt32LE(deslocamento, e + 12);
    deslocamento += dados.length;
  });
  return Buffer.concat([cabecalho, ...pngs.map((p) => p.dados)]);
}

const navegador = await chromium.launch();
try {
  const pagina = await navegador.newPage({ deviceScaleFactor: 1 });
  mkdirSync(join(raiz, "public/og"), { recursive: true });

  await pagina.setViewportSize({ width: 1200, height: 630 });
  await pagina.setContent(og, { waitUntil: "load" });
  await pagina.evaluate(() => document.fonts.ready);
  const fontes = await pagina.evaluate(() => [document.fonts.check('900 96px Montserrat'), document.fonts.check('600 20px "JetBrains Mono"')]);
  if (fontes.includes(false)) throw new Error(`fonte não carregou no og/padrao.jpg (Montserrat, JetBrains Mono): ${fontes}`);
  await pagina.locator(".cena").screenshot({ path: join(raiz, "public/og/padrao.jpg"), type: "jpeg", quality: 84 });

  await pagina.setViewportSize({ width: 1200, height: 400 });
  await pagina.setContent(logo, { waitUntil: "load" });
  await pagina.locator(".l").screenshot({ path: join(raiz, "public/marca/logo-germantech-clara.png"), omitBackground: true });

  const fotografarIcone = async (svg, lado) => {
    await pagina.setViewportSize({ width: lado, height: lado });
    await pagina.setContent(paginaDoIcone(svg, lado), { waitUntil: "load" });
    return pagina.locator(".i").screenshot({ omitBackground: true });
  };
  writeFileSync(join(raiz, "src/app/apple-icon.png"), await fotografarIcone(iconeQuadrado, 180));
  writeFileSync(join(raiz, "public/marca/icone-g-192.png"), await fotografarIcone(icone, 192));
  writeFileSync(join(raiz, "public/marca/icone-g-512.png"), await fotografarIcone(icone, 512));
  copyFileSync(join(raiz, "src/app/icon.svg"), join(raiz, "public/marca/icone-g.svg"));
  const pngs = [];
  for (const lado of [16, 32, 48]) pngs.push({ lado, dados: await fotografarIcone(icone, lado) });
  writeFileSync(join(raiz, "src/app/favicon.ico"), montarIco(pngs));
  console.log("og/padrao.jpg, marca/logo-germantech-clara.png, app/apple-icon.png, app/favicon.ico e marca/icone-g-* gerados");
} finally {
  await navegador.close();
}
