"use client";

import { useEffect } from "react";
import { carregarGsap, gsapCarregado, quandoOcioso } from "./carregar";

/**
 * Motor global de movimento (fica no layout, uma vez por página). Não desenha nada.
 *
 * 1. Entrada por rolagem: liga html[data-mov="on"] e revela UMA vez cada
 *    [data-revelar] quando ~25% dele entra na tela. O que já estava na tela ao
 *    ligar fica visível sem animar (nada pisca). Com "menos movimento", não liga.
 * 2. html[data-pausado] com a aba oculta (pausa os loops de ambiente).
 * 3. html[data-rolou] depois de 8 px de rolagem (cabeçalho transparente → sólido) e
 *    html[data-ja-rolou], que NÃO volta: libera as seções adiadas da home
 *    (content-visibility até a 1ª rolagem). Também liga antes de um link para
 *    dentro da página (#…) e quando a página abre com #, para o pulo cair no lugar certo.
 * 4. Rolagem suave (Lenis) só com mouse/trackpad e sem "menos movimento",
 *    carregada no ocioso; se o GSAP estiver na página, os dois andam juntos.
 */
export function MotorDeMovimento({ rolagemSuave = true }: { rolagemSuave?: boolean }) {
  useEffect(() => {
    const html = document.documentElement;
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const limpezas: Array<() => void> = [];

    /* 2. aba oculta */
    const visibilidade = () => {
      if (document.hidden) html.setAttribute("data-pausado", "");
      else html.removeAttribute("data-pausado");
    };
    document.addEventListener("visibilitychange", visibilidade);
    limpezas.push(() => document.removeEventListener("visibilitychange", visibilidade));

    /* 3. rolou */
    let rolou = false;
    const jaRolou = () => {
      if (html.hasAttribute("data-ja-rolou")) return;
      html.setAttribute("data-ja-rolou", "");
      // as seções adiadas passam a ter a altura real: o ScrollTrigger refaz as posições
      if (gsapCarregado()) requestAnimationFrame(() => carregarGsap().then(({ ScrollTrigger }) => ScrollTrigger.refresh()));
    };
    if (window.location.hash) jaRolou();
    // link para dentro da página: libera as seções ANTES do pulo (fase de captura, antes da navegação)
    const aoClicar = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (a && a.pathname === window.location.pathname) jaRolou();
    };
    document.addEventListener("click", aoClicar, true);
    window.addEventListener("hashchange", jaRolou);
    limpezas.push(() => {
      document.removeEventListener("click", aoClicar, true);
      window.removeEventListener("hashchange", jaRolou);
    });
    const aoRolar = () => {
      const agora = window.scrollY > 8;
      if (agora) jaRolou();
      if (agora !== rolou) {
        rolou = agora;
        if (agora) html.setAttribute("data-rolou", "");
        else html.removeAttribute("data-rolou");
      }
    };
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    limpezas.push(() => window.removeEventListener("scroll", aoRolar));

    /* 1. entrada por rolagem */
    if (!reduzido && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entradas) => {
          for (const e of entradas) {
            if (e.isIntersecting) {
              e.target.setAttribute("data-revelado", "");
              io.unobserve(e.target);
            }
          }
        },
        { threshold: 0.25, rootMargin: "0px 0px -5% 0px" },
      );
      // 1ª passada da página inteira SEM medir na hora (getBoundingClientRect de
      // centenas de elementos forçava o layout da página toda dentro da
      // hidratação, inclusive de seções com content-visibility): a 1ª resposta
      // do IntersectionObserver diz o que já está na tela. Só depois liga o
      // data-mov, então nada pisca.
      const inicial = new IntersectionObserver((entradas) => {
        for (const e of entradas) {
          inicial.unobserve(e.target);
          if (e.isIntersecting) e.target.setAttribute("data-revelado", "ja");
          else io.observe(e.target);
        }
        html.setAttribute("data-mov", "on");
      });
      const iniciais = document.querySelectorAll<HTMLElement>("[data-revelar]:not([data-revelado])");
      if (iniciais.length) iniciais.forEach((el) => inicial.observe(el));
      else html.setAttribute("data-mov", "on");
      limpezas.push(() => inicial.disconnect());
      // conteúdo que nasce depois (filtros, abas) também entra: só o nó novo e o que
      // está dentro dele, pelo mesmo observador (antes varria o elemento pai inteiro
      // medindo cada um, e cada nó novo forçava um layout)
      const novos = (raiz: HTMLElement) => {
        if (raiz.matches("[data-revelar]:not([data-revelado])")) inicial.observe(raiz);
        raiz.querySelectorAll<HTMLElement>("[data-revelar]:not([data-revelado])").forEach((el) => inicial.observe(el));
      };
      const mo = new MutationObserver((mudancas) => {
        for (const m of mudancas) m.addedNodes.forEach((n) => n instanceof HTMLElement && novos(n));
      });
      mo.observe(document.body, { childList: true, subtree: true });
      limpezas.push(() => {
        io.disconnect();
        mo.disconnect();
      });
    }

    /* 4. rolagem suave */
    const fino = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let cancelado = false;
    if (rolagemSuave && fino && !reduzido) {
      quandoOcioso().then(async () => {
        if (cancelado) return;
        const { default: Lenis } = await import("lenis");
        if (cancelado) return;
        const lenis = new Lenis({ anchors: true, autoRaf: !gsapCarregado(), lerp: 0.12 });
        if (gsapCarregado()) {
          const { gsap, ScrollTrigger } = await carregarGsap();
          lenis.on("scroll", ScrollTrigger.update);
          const tique = (t: number) => lenis.raf(t * 1000);
          gsap.ticker.add(tique);
          gsap.ticker.lagSmoothing(0);
          limpezas.push(() => gsap.ticker.remove(tique));
        }
        limpezas.push(() => lenis.destroy());
      });
    }

    return () => {
      cancelado = true;
      limpezas.forEach((f) => f());
      html.removeAttribute("data-mov");
    };
  }, [rolagemSuave]);

  return null;
}
