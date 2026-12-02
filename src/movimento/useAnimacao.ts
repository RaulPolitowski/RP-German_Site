"use client";

import { useEffect, type DependencyList, type RefObject } from "react";
import { carregarGsap, type Motor } from "./carregar";
import { movimentoReduzido } from "./useMovimentoReduzido";

/**
 * Roda uma animação GSAP no escopo de um elemento, do jeito certo:
 * - carrega o GSAP depois do conteúdo principal (import dinâmico, ocioso);
 * - NÃO roda com "menos movimento" (o componente deve mostrar o estado final);
 * - desfaz tudo (tweens e ScrollTriggers) quando o componente sai.
 *
 *   const ref = useRef<HTMLDivElement>(null);
 *   useAnimacao(ref, ({ gsap }) => {
 *     gsap.from(".chip", { y: 12, opacity: 0, stagger: DURACAO.escalonar, ease: CURVA.mola });
 *   });
 *
 * Seletores dentro da função valem só dentro de ref (gsap.context).
 */
export function useAnimacao(
  ref: RefObject<HTMLElement | null>,
  criar: (motor: Motor, escopo: HTMLElement) => void | (() => void),
  deps: DependencyList = [],
) {
  useEffect(() => {
    if (movimentoReduzido()) return;
    let cancelado = false;
    let desfazer: (() => void) | undefined;
    carregarGsap().then((motor) => {
      const escopo = ref.current;
      if (cancelado || !escopo) return;
      let limpeza: void | (() => void);
      const ctx = motor.gsap.context(() => {
        limpeza = criar(motor, escopo);
      }, escopo);
      desfazer = () => {
        if (typeof limpeza === "function") limpeza();
        ctx.revert();
      };
    });
    return () => {
      cancelado = true;
      desfazer?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
