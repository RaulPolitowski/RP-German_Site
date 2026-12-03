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

/**
 * Página que só usa o GSAP para efeitos de rolagem pode pedir a carga na 1ª
 * interação (mouse, toque, tecla, rolagem), com <meta name="gt-movimento"
 * content="na-interacao"> (metadata.other). Assim os ~46 KB e a avaliação do
 * GSAP saem da carga inicial (a home usa). Página aberta com âncora (ou
 * restaurada já rolada, que dispara "scroll") carrega na hora.
 */
function quandoPrecisar(): Promise<void> {
  if (!document.querySelector('meta[name="gt-movimento"][content="na-interacao"]')) return quandoOcioso();
  return new Promise((resolver) => {
    const eventos = ["pointerdown", "pointermove", "wheel", "touchstart", "keydown", "scroll"] as const;
    let feito = false;
    const ir = (e?: Event) => {
      // rolagem de um elemento interno (carrossel com scroll-snap, faixa de filtros) não é interação
      if (e?.type === "scroll" && e.target !== document) return;
      if (feito) return;
      feito = true;
      eventos.forEach((e) => window.removeEventListener(e, ir, true));
      resolver();
    };
    eventos.forEach((e) => window.addEventListener(e, ir, { capture: true, passive: true }));
    // sem ler window.scrollY (forçaria o layout): página restaurada rolada dispara "scroll" e cai no ouvinte
    if (location.hash) ir();
  });
}

/** GSAP com ScrollTrigger registrado. Chamadas repetidas reaproveitam a mesma carga. */
export function carregarGsap(): Promise<Motor> {
  if (!promessa) {
    promessa = quandoPrecisar().then(async () => {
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
