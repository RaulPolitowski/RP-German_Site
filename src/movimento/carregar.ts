/**
 * Carga TARDIA do GSAP + ScrollTrigger (~46 KB gzip): só por import dinâmico,
 * depois que a página carregou e o navegador ficou ocioso. Assim o JS de
 * animação nunca atrasa o conteúdo principal (LCP) e nem entra na carga
 * inicial. Quem não precisa de animação nunca baixa o GSAP.
 */
import type { gsap as TipoGsap } from "gsap";
import type { ScrollTrigger as TipoScrollTrigger } from "gsap/ScrollTrigger";

export type Motor = { gsap: typeof TipoGsap; ScrollTrigger: typeof TipoScrollTrigger };

let promessa: Promise<Motor> | null = null;

/** Resolve quando a página terminou de carregar e há tempo ocioso. */
export function quandoOcioso(): Promise<void> {
  return new Promise((resolver) => {
    const ocioso = () => {
      if ("requestIdleCallback" in window) {
        (window as Window & { requestIdleCallback: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback(
          () => resolver(),
          { timeout: 1500 },
        );
      } else {
        setTimeout(resolver, 200);
      }
    };
    if (document.readyState === "complete") ocioso();
    else window.addEventListener("load", ocioso, { once: true });
  });
}

/** GSAP com ScrollTrigger registrado. Chamadas repetidas reaproveitam a mesma carga. */
export function carregarGsap(): Promise<Motor> {
  if (!promessa) {
    promessa = quandoOcioso().then(async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      gsap.registerPlugin(ScrollTrigger);
      return { gsap, ScrollTrigger };
    });
  }
  return promessa;
}

/** true se o GSAP já está carregado (para não disparar a carga sem precisar). */
export function gsapCarregado(): boolean {
  return promessa !== null;
}
