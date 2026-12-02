"use client";

import { useEffect, useRef, useState } from "react";
import { Icone } from "./Icone";
import { useMovimentoReduzido } from "@/movimento/useMovimentoReduzido";

/**
 * Botão de pausa de um fundo animado (WCAG 2.2.2: loop com mais de 5 s tem
 * pausa) + pausa automática quando o fundo sai da tela. Vai DENTRO do
 * contêiner .gt-anim-ambiente (o <FundoCinema animado> já põe).
 */
export function ControleAmbiente() {
  const ref = useRef<HTMLButtonElement>(null);
  const [pausado, setPausado] = useState(false);
  const reduzido = useMovimentoReduzido();

  useEffect(() => {
    const alvo = ref.current?.closest<HTMLElement>(".gt-anim-ambiente");
    if (!alvo || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) alvo.removeAttribute("data-fora-da-tela");
      else alvo.setAttribute("data-fora-da-tela", "");
    });
    io.observe(alvo);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const alvo = ref.current?.closest<HTMLElement>(".gt-anim-ambiente");
    if (!alvo) return;
    if (pausado) alvo.setAttribute("data-pausado", "");
    else alvo.removeAttribute("data-pausado");
  }, [pausado]);

  if (reduzido) return null;
  return (
    <button
      ref={ref}
      type="button"
      className="gt-pausa-ambiente"
      aria-pressed={pausado}
      aria-label={pausado ? "Retomar a animação do fundo" : "Pausar a animação do fundo"}
      onClick={() => setPausado((p) => !p)}
    >
      <Icone nome={pausado ? "play" : "pausa"} />
    </button>
  );
}
