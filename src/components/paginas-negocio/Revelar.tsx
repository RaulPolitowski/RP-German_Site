"use client";

import { useEffect } from "react";

/**
 * ENTRADA POR ROLAGEM das páginas de negócio, Integrações e Suporte (uma vez
 * por página). Mesmo efeito do data-revelar da fundação (sobe 24 px e aparece,
 * 650 ms, uma vez só), mas SÓ com IntersectionObserver: não lê a posição de
 * cada bloco na carga (getBoundingClientRect forçaria o layout da página
 * inteira e anularia o content-visibility das seções de baixo, que é o que
 * deixa o celular leve).
 *
 * Marque o elemento com data-pn-revelar="" (e data-pn-atraso="1".."6" para
 * escalonar). Estados: "" (sem JS ou ainda não visto) → "esperando" (começou
 * fora da tela: fica escondido) → "sim" (entrou: anima). O que já estava na
 * tela vira "ja" e não anima. Com "menos movimento", nada se esconde.
 *
 * Também marca a página na PRIMEIRA ROLAGEM (data-pn-rolou): até lá as seções
 * de baixo ficam com content-visibility (carga leve); depois, tudo é desenhado.
 */
export function RevelarAoRolar() {
  useEffect(() => {
    // primeira rolagem: as seções de baixo deixam de ser adiadas (content-visibility no CSS)
    const marcarRolagem = () => document.querySelectorAll(".pn-pagina").forEach((p) => p.setAttribute("data-pn-rolou", ""));
    window.addEventListener("scroll", marcarRolagem, { once: true, passive: true });
    // Link para dentro da página (#como-funciona): libera as seções ANTES do pulo
    // (fase de captura, antes da navegação). Com a altura provisória das seções
    // adiadas, o pulo caía centenas de pixels fora do lugar.
    if (window.location.hash) marcarRolagem();
    const aoClicar = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (a && a.hash && a.pathname === window.location.pathname) marcarRolagem();
    };
    document.addEventListener("click", aoClicar, true);
    window.addEventListener("hashchange", marcarRolagem);
    const pararDeOuvir = () => {
      window.removeEventListener("scroll", marcarRolagem);
      document.removeEventListener("click", aoClicar, true);
      window.removeEventListener("hashchange", marcarRolagem);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return pararDeOuvir;
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          const el = e.target as HTMLElement;
          if (e.isIntersecting) {
            el.dataset.pnRevelar = el.dataset.pnRevelar === "esperando" ? "sim" : "ja";
            io.unobserve(el);
          } else if (!el.dataset.pnRevelar) {
            el.dataset.pnRevelar = "esperando";
          }
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -5% 0px" },
    );
    document.querySelectorAll<HTMLElement>("[data-pn-revelar]").forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      pararDeOuvir();
    };
  }, []);
  return null;
}
