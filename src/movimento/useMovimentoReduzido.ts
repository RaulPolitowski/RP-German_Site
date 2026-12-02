"use client";

import { useSyncExternalStore } from "react";

const CONSULTA = "(prefers-reduced-motion: reduce)";

function assinar(avisar: () => void) {
  const mq = window.matchMedia(CONSULTA);
  mq.addEventListener("change", avisar);
  return () => mq.removeEventListener("change", avisar);
}

/**
 * true quando a pessoa pediu "menos movimento" no aparelho. No servidor (build)
 * devolve false; o CSS já trata o caso sem depender do JS.
 * Regra: com movimento reduzido, nada de pin, paralaxe, loop ou prévia tocando —
 * mostra o ESTADO FINAL.
 */
export function useMovimentoReduzido(): boolean {
  return useSyncExternalStore(
    assinar,
    () => window.matchMedia(CONSULTA).matches,
    () => false,
  );
}

/** Mesmo teste fora de componente. */
export function movimentoReduzido(): boolean {
  return typeof window !== "undefined" && window.matchMedia(CONSULTA).matches;
}

const PONTEIRO_FINO = "(hover: hover) and (pointer: fine)";

/** true em mouse/trackpad (onde hover existe de verdade). No toque, nada toca sozinho. */
export function usePonteiroFino(): boolean {
  return useSyncExternalStore(
    (avisar) => {
      const mq = window.matchMedia(PONTEIRO_FINO);
      mq.addEventListener("change", avisar);
      return () => mq.removeEventListener("change", avisar);
    },
    () => window.matchMedia(PONTEIRO_FINO).matches,
    () => false,
  );
}
