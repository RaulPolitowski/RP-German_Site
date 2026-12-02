#!/usr/bin/env node
/**
 * Gera src/estilos/tokens.css a partir de src/estilos/tokens.json.
 *
 * tokens.json é a CÓPIA do arquivo do guia "German Tech — Identidade Visual"
 * (fonte da verdade). Quando o guia mudar, copie o tokens.json novo por cima e
 * rode `npm run tokens` (o build e o dev já rodam sozinhos).
 *
 * Regras:
 * - os nomes das variáveis CSS são os MESMOS do guia: `fundo-base` → `--fundo-base`;
 * - token com valor { escuro, claro } vira tema: o escuro vale no :root e em
 *   [data-tema="escuro"], o claro em [data-tema="claro"];
 * - token com valor único vale para os dois temas;
 * - as famílias de fonte usam as fontes servidas pelo site (src/estilos/fontes.css),
 *   com a "Montserrat Fallback" (Arial com as medidas da Montserrat) antes do sistema.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const origem = join(raiz, "src/estilos/tokens.json");
const destino = join(raiz, "src/estilos/tokens.css");

const t = JSON.parse(readFileSync(origem, "utf8"));

const fixos = [];
const escuro = [];
const claro = [];

for (const tok of t.color.tokens) {
  const nome = `--${tok.name}`;
  if (typeof tok.value === "string") {
    fixos.push(`  ${nome}: ${tok.value};`);
  } else {
    escuro.push(`  ${nome}: ${tok.value.escuro};`);
    claro.push(`  ${nome}: ${tok.value.claro};`);
  }
}

const grupos = [
  ["Espaçamentos", t.spacing.tokens],
  ["Raios", t.radius.tokens],
  ["Sombras", t.shadow.tokens],
];
const outros = [];
for (const [titulo, lista] of grupos) {
  outros.push(`  /* ${titulo} */`);
  for (const tok of lista) outros.push(`  --${tok.name}: ${tok.value};`);
}

const familias = {
  sans: `"Montserrat", "Montserrat Fallback", system-ui, sans-serif`,
  mono: `"JetBrains Mono", ui-monospace, monospace`,
};

const css = `/*
 * GERADO por scripts/gerar-tokens.mjs a partir de src/estilos/tokens.json
 * (guia "${t.name} — Identidade Visual", versão ${t.version}). NÃO editar à mão.
 * Tema escuro é o padrão; uma seção clara usa data-tema="claro".
 */

:root {
  /* Cores fixas (iguais nos dois temas) */
${fixos.join("\n")}

${outros.join("\n")}

  /* Famílias (arquivos em public/fontes, @font-face em src/estilos/fontes.css) */
  --font-sans: ${familias.sans};
  --font-mono: ${familias.mono};
}

:root,
[data-tema="escuro"] {
  color-scheme: dark;
${escuro.join("\n")}
}

[data-tema="claro"] {
  color-scheme: light;
${claro.join("\n")}
}
`;

writeFileSync(destino, css);
console.log(`tokens.css gerado (${t.color.tokens.length} cores, ${escuro.length} com tema)`);
