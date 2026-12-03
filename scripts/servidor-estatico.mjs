#!/usr/bin/env node
/**
 * Serve a pasta out/ do jeito que o nginx de produção deve servir (ver
 * deploy/nginx-exemplo.conf), para os testes e o Lighthouse medirem o site
 * REAL, não o modo dev:
 *   /planos  → planos.html   (try_files $uri $uri.html $uri/ =404)
 *   /videos/x → videos/x.html
 *   inexistente → 404.html com status 404 (nada de "soft-404")
 *   gzip para texto, cache longo em /_next/static e /fontes, o resto sem cache.
 * Sem dependências. Uso: node scripts/servidor-estatico.mjs --porta 3101 [--pasta out]
 */
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize, resolve } from "node:path";
import { gzipSync } from "node:zlib";

const args = process.argv.slice(2);
const arg = (nome, padrao) => {
  const i = args.indexOf(`--${nome}`);
  return i >= 0 ? args[i + 1] : padrao;
};
const PORTA = Number(arg("porta", "3101"));
const PASTA = resolve(arg("pasta", "out"));

const TIPOS = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
};
const COMPRIMIR = new Set([".html", ".js", ".css", ".json", ".txt", ".xml", ".svg"]);

function arquivo(caminho) {
  try {
    return statSync(caminho).isFile() ? caminho : null;
  } catch {
    return null;
  }
}

function resolver(urlPath) {
  const limpo = normalize(decodeURIComponent(urlPath.split("?")[0])).replace(/^([/\\])+/, "");
  const base = join(PASTA, limpo);
  if (!base.startsWith(PASTA)) return null;
  return arquivo(base) || arquivo(`${base}.html`) || arquivo(join(base, "index.html"));
}

function enviar(req, res, caminho, status = 200) {
  const ext = extname(caminho).toLowerCase();
  const cabecalhos = { "Content-Type": TIPOS[ext] || "application/octet-stream", "X-Content-Type-Options": "nosniff" };
  if (req.url.startsWith("/_next/static/") || req.url.startsWith("/fontes/")) {
    cabecalhos["Cache-Control"] = "public, max-age=31536000, immutable";
  } else {
    // igual ao "location /" do nginx: HTML, mídia e o resto sempre conferem se mudou.
    // (Com cache de 1 dia aqui, a prévia mostrava a imagem velha depois de trocada.)
    cabecalhos["Cache-Control"] = "no-cache";
  }
  const gzip = COMPRIMIR.has(ext) && /\bgzip\b/.test(req.headers["accept-encoding"] || "");
  // corpo inteiro em memória (com Content-Length): nada de streaming que possa travar sob estrangulamento
  let corpo = readFileSync(caminho);
  if (gzip) {
    corpo = gzipSync(corpo, { level: 6 });
    cabecalhos["Content-Encoding"] = "gzip";
    cabecalhos["Vary"] = "Accept-Encoding";
  }
  cabecalhos["Content-Length"] = corpo.length;
  res.writeHead(status, cabecalhos);
  res.end(req.method === "HEAD" ? undefined : corpo);
}

if (!existsSync(PASTA)) {
  console.error(`pasta ${PASTA} não existe: rode "npm run build" antes`);
  process.exit(1);
}

createServer((req, res) => {
  const achado = resolver(req.url || "/");
  if (achado) return enviar(req, res, achado);
  const pagina404 = join(PASTA, "404.html");
  if (existsSync(pagina404)) return enviar(req, res, pagina404, 404);
  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("404");
}).listen(PORTA, "127.0.0.1", () => {
  console.log(`servindo ${PASTA} em http://127.0.0.1:${PORTA}`);
});
