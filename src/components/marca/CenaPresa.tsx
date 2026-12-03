"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { carregarGsap } from "@/movimento/carregar";
import { SCRUB } from "@/movimento/tokens";
import { cx } from "@/lib/cx";

type EstadoDaCena = {
  /** ato atual (0, 1, 2…) */
  ato: number;
  /** assinar o progresso contínuo (0→1) sem re-render; devolve a função de cancelar */
  aoProgredir: (f: (p: number) => void) => () => void;
  /** true quando a cena está mostrando o estado final parado (menos movimento) */
  estatica: boolean;
};

const Contexto = createContext<EstadoDaCena>({ ato: 0, aoProgredir: () => () => {}, estatica: true });

/** Dentro de uma <CenaPresa>: ato atual e progresso. */
export function useCena() {
  return useContext(Contexto);
}

/**
 * CENA PRESA À ROLAGEM (pin + scrub). O palco fica parado (position: sticky)
 * enquanto a pessoa rola `telas` alturas de tela; o progresso vai de 0 a 1.
 *
 * Como animar o conteúdo:
 * - CSS: o palco recebe --progresso (0→1) e data-ato ("0", "1", "2"…):
 *     .minha-peca { opacity: calc(var(--progresso) * 2); }
 *     [data-ato="1"] .lamina { transform: none; }
 * - JS: useCena().aoProgredir(p => …) ou useAnimacao() com ScrollTrigger próprio.
 *
 * Regras (relatório de motion, seção 2): no máximo 2 por página, no máximo
 * ~3,5 telas cada, com indicador de progresso (atos). Com "menos movimento" não
 * prende: mostra `estatico` (se houver) ou o conteúdo no último ato, parado.
 */
export function CenaPresa({
  children,
  atos,
  telas = 3,
  estatico,
  rotulo,
  id,
  className,
}: {
  children: ReactNode;
  /** nomes curtos dos atos, ex.: ["Dor", "Virada", "Ganho"] (vira o indicador 01/03) */
  atos: string[];
  /** quantas alturas de tela a cena dura (máx. 3,5) */
  telas?: number;
  /** versão parada (os atos lado a lado) para "menos movimento" */
  estatico?: ReactNode;
  /** nome da cena para leitor de tela */
  rotulo?: string;
  id?: string;
  className?: string;
}) {
  const raiz = useRef<HTMLElement>(null);
  const palco = useRef<HTMLDivElement>(null);
  const ouvintes = useRef(new Set<(p: number) => void>());
  const [ato, setAto] = useState(0);
  const [estatica, setEstatica] = useState(false);
  const total = atos.length;

  useEffect(() => {
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const parar = () => {
      setEstatica(true);
      setAto(total - 1);
      palco.current?.style.setProperty("--progresso", "1");
    };
    if (reduzido) {
      parar();
      return;
    }
    let cancelado = false;
    let desfazer: (() => void) | undefined;
    const iniciar = () => {
      // a página escondeu o palco por CSS (ex.: a home no celular mostra a versão parada):
      // estado final, sem prender e sem carregar o GSAP
      if (palco.current && getComputedStyle(palco.current).display === "none") {
        parar();
        return;
      }
      if (process.env.NODE_ENV !== "production") {
        const n = document.querySelectorAll(".gt-cena").length;
        if (n > 2) console.warn(`[CenaPresa] ${n} cenas presas nesta página: o máximo é 2.`);
      }
      carregarGsap().then(({ gsap }) => {
        if (cancelado || !raiz.current || !palco.current) return;
        const alvo = { p: 0 };
        const tween = gsap.to(alvo, {
          p: 1,
          ease: "none",
          scrollTrigger: { trigger: raiz.current, start: "top top", end: "bottom bottom", scrub: SCRUB },
          onUpdate: () => {
            const p = alvo.p;
            palco.current?.style.setProperty("--progresso", p.toFixed(4));
            const novo = Math.min(total - 1, Math.floor(p * total));
            setAto((a) => (a === novo ? a : novo));
            ouvintes.current.forEach((f) => f(p));
          },
        });
        desfazer = () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });
    };
    // Só prepara quando a cena chega perto da tela. Ler o estilo do palco (ou o ScrollTrigger medir)
    // com a seção ainda adiada (content-visibility da home) obrigava o navegador a desenhá-la
    // inteira na carga: 106 ms de bloqueio no celular, logo depois da 1ª pintura.
    let io: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window && raiz.current) {
      io = new IntersectionObserver(
        (entradas) => {
          if (!entradas.some((e) => e.isIntersecting)) return;
          io?.disconnect();
          if (!cancelado) iniciar();
        },
        { rootMargin: "150% 0px" },
      );
      io.observe(raiz.current);
    } else {
      iniciar();
    }
    return () => {
      cancelado = true;
      io?.disconnect();
      desfazer?.();
    };
  }, [total]);

  const aoProgredir = useCallback((f: (p: number) => void) => {
    ouvintes.current.add(f);
    return () => {
      ouvintes.current.delete(f);
    };
  }, []);
  const estado = useMemo<EstadoDaCena>(() => ({ ato, estatica, aoProgredir }), [ato, estatica, aoProgredir]);

  return (
    <section
      ref={raiz}
      id={id}
      aria-label={rotulo}
      className={cx("gt-cena", estatico !== undefined && "gt-cena--com-estatico", className)}
      style={{ ["--cena-telas" as string]: Math.min(telas, 3.5) }}
      data-cena-estatica={estatica ? "" : undefined}
    >
      <div ref={palco} className="gt-cena__palco" data-ato={ato} style={{ ["--progresso" as string]: 0 }}>
        <Contexto.Provider value={estado}>{children}</Contexto.Provider>
        <ol className="gt-cena__atos" aria-hidden="true">
          {atos.map((nome, i) => (
            <li key={nome} aria-current={i === ato ? "step" : undefined}>
              {String(i + 1).padStart(2, "0")}/{String(total).padStart(2, "0")} {nome}
            </li>
          ))}
        </ol>
      </div>
      {estatico !== undefined && <div className="gt-cena__estatico">{estatico}</div>}
    </section>
  );
}
