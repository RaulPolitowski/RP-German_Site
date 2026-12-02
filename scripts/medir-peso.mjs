#!/usr/bin/env node
/**
 * Peso da CARGA INICIAL de cada página do export (out/), comprimido (gzip 6,
 * o mesmo do nginx): HTML + CSS + JS que a página pede ao abrir + fontes com
 * preload + imagens com loading eager. NÃO conta o que carrega depois (GSAP,
 * Lenis, prévias, vídeo, imagens lazy). Orçamento do plano: 350 KB por página.
 * Uso: node scripts/medir-peso.mjs [--limite 350] [--json saida.json]
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { gzipSync } from "node:zlib";

const args = process.argv.slice(2);
const limite = Number(args[args.indexOf("--limite") + 1] || 350) * 1024;
const saidaJson = args.includes("--json") ? args[args.indexOf("--json") + 1] : null;
const OUT = resolve("out");

const gz = (buf) => gzipSync(buf, { level: 6 }).length;
const binario = /\.(woff2|png|jpe?g|webp|avif|mp4)$/i;

function paginas(dir) {
  const lista = [];
  for (const nome of readdirSync(dir)) {
    const p = join(dir, nome);
    if (statSync(p).isDirectory()) {
      if (nome === "_next") continue;
      lista.push(...paginas(p));
    } else if (nome.endsWith(".html")) lista.push(p);
  }
  return lista;
}

const cache = new Map();
function peso(url) {
  if (cache.has(url)) return cache.get(url);
  const arquivo = join(OUT, decodeURIComponent(url.split("?")[0]));
  let p = 0;
  try {
    const buf = readFileSync(arquivo);
    p = binario.test(arquivo) ? buf.length : gz(buf);
  } catch {
    p = 0;
  }
  cache.set(url, p);
  return p;
}

const resultado = [];
for (const arquivo of paginas(OUT)) {
  const html = readFileSync(arquivo);
  const texto = html.toString("utf8");
  const recursos = new Set();
  const atributo = (tag, nome) => tag.match(new RegExp(`\\s${nome}="([^"]*)"`, "i"))?.[1];
  // scripts (menos o polyfills com noModule, que navegador moderno não baixa)
  for (const [tag] of texto.matchAll(/<script\b[^>]*>/g)) {
    const src = atributo(tag, "src");
    if (src && !/\snomodule/i.test(tag)) recursos.add(src);
  }
  // CSS e fontes com preload
  for (const [tag] of texto.matchAll(/<link\b[^>]*>/g)) {
    const rel = atributo(tag, "rel");
    const href = atributo(tag, "href");
    if (!href) continue;
    if (rel === "stylesheet") recursos.add(href);
    if (rel === "preload" && atributo(tag, "as") === "font") recursos.add(href);
  }
  // imagens que carregam já (sem loading="lazy")
  for (const [tag] of texto.matchAll(/<img\b[^>]*>/g)) {
    const src = atributo(tag, "src");
    if (src?.startsWith("/") && !/loading="lazy"/.test(tag)) recursos.add(src);
  }
  const porTipo = { html: gz(html), css: 0, js: 0, fonte: 0, imagem: 0 };
  for (const r of recursos) {
    if (!r.startsWith("/")) continue;
    const p = peso(r);
    if (r.endsWith(".css")) porTipo.css += p;
    else if (r.endsWith(".js")) porTipo.js += p;
    else if (r.endsWith(".woff2")) porTipo.fonte += p;
    else porTipo.imagem += p;
  }
  const total = Object.values(porTipo).reduce((a, b) => a + b, 0);
  resultado.push({ pagina: "/" + relative(OUT, arquivo).replace(/\\/g, "/").replace(/\.html$/, "").replace(/^index$/, ""), total, ...porTipo });
}

resultado.sort((a, b) => b.total - a.total);
const kb = (n) => (n / 1024).toFixed(1).padStart(6);
console.log("página".padEnd(40), "total", "  html", "   css", "    js", " fonte", "imagem", " (KB comprimidos)");
let estourou = false;
for (const r of resultado) {
  const marca = r.total > limite ? "  <-- acima do orçamento" : "";
  if (r.total > limite) estourou = true;
  console.log(r.pagina.padEnd(40), kb(r.total), kb(r.html), kb(r.css), kb(r.js), kb(r.fonte), kb(r.imagem), marca);
}
if (saidaJson) writeFileSync(saidaJson, JSON.stringify(resultado, null, 2));
if (estourou) {
  console.error(`\nAlguma página passou de ${limite / 1024} KB na carga inicial.`);
  process.exit(1);
}
console.log(`\nTodas as páginas dentro do orçamento de ${limite / 1024} KB.`);
