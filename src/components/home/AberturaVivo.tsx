"use client";

import { useEffect, useRef } from "react";
import { carregarGsap, type Motor } from "@/movimento/carregar";
import { movimentoReduzido } from "@/movimento/useMovimentoReduzido";

/** a logo do cabeçalho (fora do menu do celular, que tem outra cópia) */
const LOGO_DO_CABECALHO = ".gt-cabecalho__barra > .gt-cabecalho__marca .gt-logo";

/**
 * A parte da abertura que depende da ROLAGEM (protótipo 01), em GSAP carregado
 * no ocioso. Não desenha nada: só um marcador dentro da <section> da abertura.
 *
 * - a logo grande voa até o lugar da logo do cabeçalho e vira o carimbo da marca
 *   (a do cabeçalho só aparece quando a grande chega);
 * - o texto e a corrente sobem e somem enquanto a tela da demonstração entra;
 * - a tela da demonstração sai deitada em perspectiva e endireita;
 * - o brilho do fundo segue o mouse, de leve (só mouse/trackpad).
 * Só com mouse/trackpad (no toque a logo do cabeçalho só aparece ao rolar, sem
 * voo, e a home nem carrega o GSAP). Com "menos movimento", nada disso roda e a
 * página fica no estado final: logo no lugar, cabeçalho com a logo, tela reta.
 */
export function AberturaVivo() {
  const marcador = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (movimentoReduzido() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let cancelado = false;
    let desfazer: (() => void) | undefined;
    carregarGsap().then((motor) => {
      const el = marcador.current;
      if (cancelado || !el) return;
      let limpeza: void | (() => void);
      const ctx = motor.gsap.context(() => {
        limpeza = montar(motor, el);
      }, el);
      desfazer = () => {
        if (typeof limpeza === "function") limpeza();
        ctx.revert();
      };
    });
    return () => {
      cancelado = true;
      desfazer?.();
    };
  }, []);

  return <span ref={marcador} hidden />;
}

function montar({ gsap, ScrollTrigger }: Motor, el: HTMLElement): void | (() => void) {
  const raiz = el.closest<HTMLElement>(".hm-abertura");
  const logo = raiz?.querySelector<HTMLElement>(".hm-abertura__logo");
  const alvo = document.querySelector<HTMLElement>(LOGO_DO_CABECALHO);
  if (!raiz || !logo) return;
  const html = document.documentElement;
  const limpezas: Array<() => void> = [];

  /* ---------- 1. voo da logo ---------- */
  if (alvo) {
    raiz.setAttribute("data-voo", "ativo");
    const curva = gsap.parseEase("power2.inOut");
    let m = { dx: 0, cyDoc: 0, by: 0, escala: 1 };
    const medir = () => {
      gsap.set(logo, { clearProps: "transform,opacity" });
      const a = logo.getBoundingClientRect();
      const b = alvo.getBoundingClientRect();
      if (!a.width || !b.width) return;
      m = {
        dx: b.left + b.width / 2 - (a.left + a.width / 2),
        cyDoc: a.top + a.height / 2 + window.scrollY,
        by: b.top + b.height / 2,
        escala: b.width / a.width,
      };
    };
    const aplicar = (p: number) => {
      const e = curva(p);
      const chegou = p > 0.985;
      // compensa a rolagem: em p = 1 o centro da logo está exatamente no centro da logo do cabeçalho
      gsap.set(logo, {
        x: m.dx * e,
        y: e * (m.by - m.cyDoc + window.scrollY),
        scale: 1 + (m.escala - 1) * e,
        opacity: chegou ? 0 : 1,
      });
      html.style.setProperty("--hm-logo-topo", chegou ? "1" : "0");
    };
    const voo = ScrollTrigger.create({
      trigger: raiz,
      start: "top top",
      end: () => `+=${Math.round(window.innerHeight * 0.45)}`,
      onRefresh: (st) => {
        medir();
        aplicar(st.progress);
      },
      onUpdate: (st) => aplicar(st.progress),
    });
    medir();
    aplicar(voo.progress);
    limpezas.push(() => {
      raiz.removeAttribute("data-voo");
      html.style.removeProperty("--hm-logo-topo");
    });
  }

  /* ---------- 2. o texto e a corrente saem para a tela entrar ---------- */
  const saem = raiz.querySelectorAll<HTMLElement>(".hm-abertura__conteudo, .hm-corrente, .hm-abertura__hud");
  gsap.to(saem, {
    opacity: 0,
    y: -48,
    ease: "none",
    scrollTrigger: { trigger: raiz, start: "top top", end: () => `+=${Math.round(window.innerHeight * 0.55)}`, scrub: true },
  });

  /* ---------- 3. a tela da demonstração endireita ---------- */
  const quadro = raiz.querySelector<HTMLElement>(".hm-abertura__quadro");
  if (quadro && window.matchMedia("(min-width: 640px)").matches) {
    gsap.fromTo(
      quadro,
      { rotateX: 20, scale: 0.9, transformPerspective: 1600, transformOrigin: "50% 0%" },
      {
        rotateX: 0,
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: quadro, start: "top 98%", end: "top 30%", scrub: 0.6 },
      },
    );
  }

  /* ---------- 4. o brilho do fundo segue o mouse (só ponteiro fino) ---------- */
  const brilho = raiz.querySelector<HTMLElement>(".gt-cinema__brilho");
  if (brilho && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const bx = gsap.quickTo(brilho, "x", { duration: 1.2, ease: "power3" });
    const by = gsap.quickTo(brilho, "y", { duration: 1.2, ease: "power3" });
    const mover = (ev: PointerEvent) => {
      if (window.scrollY > window.innerHeight) return;
      bx((ev.clientX / window.innerWidth - 0.5) * 28);
      by((ev.clientY / window.innerHeight - 0.5) * 18);
    };
    window.addEventListener("pointermove", mover, { passive: true });
    limpezas.push(() => window.removeEventListener("pointermove", mover));
  }

  // fontes e imagens mudam as medidas: remede quando tudo assentar
  document.fonts?.ready.then(() => ScrollTrigger.refresh());

  return () => limpezas.forEach((f) => f());
}
