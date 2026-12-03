"use client";

import { useEffect } from "react";

/**
 * Seções com a classe .gt-adiado ficam com content-visibility (o navegador não
 * calcula nem desenha o que está abaixo da dobra) só ATÉ A PRIMEIRA ROLAGEM:
 * aí o <html> ganha data-gt-rolou (e não perde mais) e tudo passa a ser
 * desenhado normalmente — inclusive para o print de página inteira.
 * Mesmo padrão do RevelarAoRolar das páginas de negócio.
 */
export function AdiadoAteRolar() {
  useEffect(() => {
    const html = document.documentElement;
    if (html.hasAttribute("data-gt-rolou")) return;
    const marcar = () => {
      html.setAttribute("data-gt-rolou", "");
      parar();
    };
    const parar = () => {
      window.removeEventListener("scroll", marcar);
      window.removeEventListener("keydown", marcar);
    };
    window.addEventListener("scroll", marcar, { once: true, passive: true });
    window.addEventListener("keydown", marcar, { once: true });
    return parar;
  }, []);
  return null;
}
