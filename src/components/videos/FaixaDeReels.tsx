"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { DialogoDeVideo } from "@/components/marca/DialogoDeVideo";
import { Icone } from "@/components/marca/Icone";
import { PreviaVideo } from "@/components/marca/PreviaVideo";
import { duracaoPorExtenso } from "@/lib/tempo";

export type ItemDaFaixa = {
  id: string;
  slug: string;
  titulo: string;
  duracao: string;
  capa: string;
  previa: string;
  largura: number;
  altura: number;
};

/**
 * Faixa horizontal dos Reels (capas verticais 9:16). Com mouse, a prévia muda
 * do Reel toca no hover; o clique abre o VÍDEO COMPLETO da mesma função numa
 * janela (player leve). Setas "Anterior"/"Próximo" para quem não arrasta, e a
 * faixa rola com o teclado (Tab passa por cada Reel).
 */
export function FaixaDeReels({ itens, perfil }: { itens: ItemDaFaixa[]; perfil?: { url: string; usuario: string } }) {
  const trilho = useRef<HTMLUListElement>(null);
  const [aberto, setAberto] = useState<ItemDaFaixa | null>(null);
  const [inicio, setInicio] = useState(true);
  const [fim, setFim] = useState(false);

  const medir = useCallback(() => {
    const t = trilho.current;
    if (!t) return;
    setInicio(t.scrollLeft <= 4);
    setFim(t.scrollLeft + t.clientWidth >= t.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const t = trilho.current;
    if (!t) return;
    medir();
    t.addEventListener("scroll", medir, { passive: true });
    window.addEventListener("resize", medir);
    return () => {
      t.removeEventListener("scroll", medir);
      window.removeEventListener("resize", medir);
    };
  }, [medir]);

  const rolar = (direcao: 1 | -1) => {
    const t = trilho.current;
    if (!t) return;
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollBy({ left: direcao * Math.max(200, t.clientWidth * 0.8), behavior: reduzido ? "auto" : "smooth" });
  };

  return (
    <div className="gt-reels">
      <div className="gt-reels__barra">
        {perfil && (
          <a href={perfil.url} target="_blank" rel="noopener">
            {perfil.usuario} no Instagram<span className="sr-only"> (abre em nova aba)</span>
          </a>
        )}
        <div className="gt-reels__setas">
          <button type="button" className="gt-reels__seta" onClick={() => rolar(-1)} disabled={inicio} aria-label="Anterior">
            <Icone nome="seta" />
          </button>
          <button type="button" className="gt-reels__seta" onClick={() => rolar(1)} disabled={fim} aria-label="Próximo">
            <Icone nome="seta" />
          </button>
        </div>
      </div>
      <ul ref={trilho} className="gt-reels__trilho" data-lenis-prevent>
        {itens.map((r) => (
          <li key={r.slug} className="gt-reel" data-previa-gatilho>
            <PreviaVideo src={r.previa} poster={r.capa} largura={r.largura} altura={r.altura} className="gt-reel__midia" />
            <span className="gt-reel__play" aria-hidden="true">
              <Icone nome="play" />
            </span>
            <button
              type="button"
              className="gt-reel__botao"
              onClick={() => setAberto(r)}
              aria-label={`Assistir ao vídeo completo: ${r.titulo} (${duracaoPorExtenso(r.duracao)})`}
            />
            <p className="gt-reel__legenda" aria-hidden="true">
              <span className="gt-reel__nome">{r.titulo}</span>
              <span className="gt-reel__dur">Completo · {r.duracao}</span>
            </p>
          </li>
        ))}
      </ul>
      <DialogoDeVideo
        aberto={aberto !== null}
        aoFechar={() => setAberto(null)}
        id={aberto?.id ?? itens[0]?.id ?? ""}
        titulo={aberto?.titulo ?? "Vídeo"}
        duracao={aberto?.duracao ?? "0:00"}
      />
    </div>
  );
}
