#!/usr/bin/env node
/**
 * Versão LEVE do glifo oficial do Instagram para o cabeçalho e o menu do celular.
 *
 * O instagram.svg oficial (pacote da Meta) traz o degradê como foto embutida e pesa
 * ~57 KB: no cabeçalho ele entraria na carga inicial de TODAS as páginas (estourava
 * o orçamento de 350 KB). Aqui o mesmo arquivo oficial é só desenhado pelo Chrome em
 * 96×96 (fundo transparente) e gravado em PNG: mesmo desenho e mesmas cores, sem
 * alteração (regra da Meta), só reduzido. Exibido a 29 px (mínimo da Meta), cobre
 * telas de até 3x.
 *
 * Uso: node scripts/gerar-icone-instagram-leve.mjs
 */
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";

const ORIGEM = resolve("public/marca/parceiros/instagram.svg");
const DESTINO = resolve("public/marca/parceiros/instagram-icone-96.png");
const LADO = 96;

const svg = readFileSync(ORIGEM, "utf8");
const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: LADO, height: LADO }, deviceScaleFactor: 1 });
await pagina.setContent(
  `<!doctype html><html><body style="margin:0;background:transparent">
     <img id="g" src="data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}" width="${LADO}" height="${LADO}" style="display:block">
   </body></html>`,
);
await pagina.waitForFunction(() => document.getElementById("g").complete);
const png = await pagina.locator("#g").screenshot({ omitBackground: true });
await navegador.close();

await sharp(png).png({ compressionLevel: 9, effort: 10 }).toFile(DESTINO);
console.log(`ok ${DESTINO} (${statSync(DESTINO).size} bytes)`);
