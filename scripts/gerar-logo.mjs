#!/usr/bin/env node
/**
 * Gera, a partir dos SVGs OFICIAIS da logo (public/marca/logo-germantech-escura.svg
 * e -clara.svg, copiados da skill video-germantech), os arquivos que o site usa:
 *
 * 1. public/marca/logo-germantech.svg — sprite com <symbol id="logo">. O componente
 *    <Logo> usa <svg><use href="/marca/logo-germantech.svg#logo"/></svg>: a logo
 *    é vetor, nítida em qualquer tamanho, e os 14 KB (gzip) do desenho são baixados
 *    UMA vez e ficam em cache, em vez de repetidos no HTML de cada página (e de
 *    novo no payload do React). A única diferença entre as versões escura e clara
 *    é a cor dos sinais ‹ /› e de SISTEMAS, que vem da variável --logo-sinais.
 * 2. src/components/marca/logo-dados.ts — os mesmos paths, separados por parte,
 *    para o <LogoInline> (montagem animada do hero). Só é importado por
 *    componentes de servidor.
 * O favicon e os ícones NÃO saem daqui: são o símbolo ‹/› aprovado pelo Raul em
 * 02/12/2026 (proposta 1), em src/app/icon.svg, src/app/favicon.ico,
 * src/app/apple-icon.png e public/marca/simbolo-*.png.
 *
 * Nada é redesenhado nem recolorido: os paths são copiados como estão.
 * Rodar de novo só se a logo oficial mudar: `node scripts/gerar-logo.mjs`.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const escura = readFileSync(join(raiz, "public/marca/logo-germantech-escura.svg"), "utf8");
const clara = readFileSync(join(raiz, "public/marca/logo-germantech-clara.svg"), "utf8");

function paths(svg) {
  const r = {};
  for (const m of svg.matchAll(/<path fill="(#[0-9A-Fa-f]+)"[^>]* d="([^"]+)"/g)) {
    r[m[1].toUpperCase()] = m[2];
  }
  return r;
}
const pe = paths(escura);
const pc = paths(clara);

const VERMELHO = "#F0040E"; // GERMAN
const AMARELO = "#FCD00F"; // TECH
const LINHA = "#ED3237"; // traços ao lado de SISTEMAS
const SINAIS_ESCURO = "#ECE6FF";
const SINAIS_CLARO = "#848688";

for (const cor of [VERMELHO, AMARELO, LINHA]) {
  if (pe[cor] !== pc[cor]) throw new Error(`a parte ${cor} difere entre as versões; revisar`);
}
if (pe[SINAIS_ESCURO] !== pc[SINAIS_CLARO]) {
  throw new Error("os sinais/SISTEMAS mudaram de forma entre as versões; revisar");
}

const P = {
  german: pe[VERMELHO],
  tech: pe[AMARELO],
  sinais: pe[SINAIS_ESCURO],
  linha: pe[LINHA],
};

// 1. sprite
const sprite = `<svg xmlns="http://www.w3.org/2000/svg">
  <!-- GERADO por scripts/gerar-logo.mjs a partir da logo oficial. Não editar. -->
  <symbol id="logo" viewBox="0 0 908 161">
    <path fill="${VERMELHO}" fill-rule="evenodd" d="${P.german}"/>
    <path fill="${AMARELO}" fill-rule="evenodd" d="${P.tech}"/>
    <path style="fill: var(--logo-sinais, ${SINAIS_ESCURO})" fill-rule="evenodd" d="${P.sinais}"/>
    <path fill="${LINHA}" fill-rule="evenodd" d="${P.linha}"/>
  </symbol>
</svg>
`;
writeFileSync(join(raiz, "public/marca/logo-germantech.svg"), sprite);

// 2. dados para o LogoInline (partes animáveis, como o kit/logo.js dos protótipos)
const ts = `/**
 * GERADO por scripts/gerar-logo.mjs a partir da logo oficial. Não editar.
 * Paths da logo German Tech (viewBox 0 0 908 161), por cor. Importar SÓ em
 * componente de servidor: são ~33 KB de texto.
 */
export const LOGO_VIEWBOX = "0 0 908 161";
export const LOGO_CORES = {
  german: "${VERMELHO}",
  tech: "${AMARELO}",
  sinaisEscuro: "${SINAIS_ESCURO}",
  sinaisClaro: "${SINAIS_CLARO}",
  linha: "${LINHA}",
} as const;
export const LOGO_PATHS = ${JSON.stringify(P, null, 2)} as const;
`;
writeFileSync(join(raiz, "src/components/marca/logo-dados.ts"), ts);


console.log("logo: sprite e logo-dados.ts gerados");
