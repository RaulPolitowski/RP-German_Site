#!/usr/bin/env node
/**
 * `npm run verificar` — a bateria inteira, na ordem, parando no primeiro erro:
 *   1. tokens (tokens.json → tokens.css)       5. Playwright: navegação, menu do
 *   2. tipos (tsc)                                 celular, teclado, axe e prints
 *   3. build (export estático em out/)         6. Lighthouse CI (celular, meta ≥ 90)
 *   4. peso da carga inicial (≤ 350 KB)
 *
 * Opções: --sem-lighthouse, --sem-prints, --sem-build (usa o out/ que existe).
 * Máquina com pouca memória: TRAVA_PESADA=C:/temp/trava-pesada faz o script
 * esperar a trava (mkdir) antes de começar e soltá-la no fim, mesmo com erro.
 */
import { spawnSync } from "node:child_process";
import { mkdirSync, rmdirSync, existsSync } from "node:fs";

const args = new Set(process.argv.slice(2));
const trava = process.env.TRAVA_PESADA;
let comTrava = false;

function dormir(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function pegarTrava() {
  if (!trava) return;
  let espera = 0;
  for (;;) {
    try {
      mkdirSync(trava);
      comTrava = true;
      console.log(`trava ${trava} obtida`);
      return;
    } catch {
      if (espera % 60 === 0) console.log(`aguardando a trava ${trava} (${espera}s)…`);
      dormir(20_000);
      espera += 20;
    }
  }
}
function soltarTrava() {
  if (comTrava && existsSync(trava)) {
    rmdirSync(trava);
    console.log(`trava ${trava} solta`);
  }
  comTrava = false;
}
process.on("exit", soltarTrava);
for (const sinal of ["SIGINT", "SIGTERM"]) process.on(sinal, () => process.exit(130));

function passo(nome, comando, env = {}) {
  console.log(`\n=== ${nome} ===`);
  const r = spawnSync(comando, { stdio: "inherit", shell: true, env: { ...process.env, ...env } });
  if (r.status !== 0) {
    console.error(`\nFALHOU: ${nome}`);
    process.exit(r.status || 1);
  }
}

// Disco em minúsculo ("c:", terminal do VS Code) faz o webpack empacotar o Next
// duas vezes pela junção do node_modules e todas as páginas quebram no navegador
// (ver scripts/conferir-caminho.mjs). Os passos abaixo herdam a pasta corrigida.
if (/^[a-z]:/.test(process.cwd())) process.chdir(process.cwd()[0].toUpperCase() + process.cwd().slice(1));

pegarTrava();
passo("tokens", "node scripts/gerar-tokens.mjs");
passo("tipos", "npx tsc --noEmit");
if (!args.has("--sem-build")) passo("build (export estático)", "npx next build");
passo("peso da carga inicial", "node scripts/medir-peso.mjs --limite 350");
passo("Playwright (navegação, menu, teclado, axe, prints)", "npx playwright test", args.has("--sem-prints") ? { SEM_PRINTS: "1" } : {});
if (!args.has("--sem-lighthouse")) passo("Lighthouse CI (celular)", "npx lhci autorun");
console.log("\nTudo verde.");
