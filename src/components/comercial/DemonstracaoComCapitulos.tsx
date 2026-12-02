"use client";

import "./comercial.css";
import { useRef, useState } from "react";
import type { CapaDoVideo } from "@/components/marca/ImagemDaCapa";
import { VideoFacade } from "@/components/marca/VideoFacade";
import { classesDoChip } from "@/components/marca/pecas";
import { movimentoReduzido } from "@/movimento/useMovimentoReduzido";
import { rotuloDeTempo } from "@/lib/tempo";

export type CapituloDoSite = { inicio: number; titulo: string };

function porExtenso(s: number): string {
  const m = Math.floor(s / 60);
  const seg = s % 60;
  if (!m) return `aos ${seg} segundos`;
  return seg ? `aos ${m} ${m === 1 ? "minuto" : "minutos"} e ${seg} segundos` : `aos ${m} ${m === 1 ? "minuto" : "minutos"}`;
}

/**
 * O vídeo de 10 minutos com os capítulos em destaque (chips) e a lista
 * completa recolhida. Cada capítulo liga o player leve já no trecho (o
 * YouTube só carrega no clique) e fica aceso; com o vídeo abaixo da dobra, a
 * página rola até o player.
 */
export function DemonstracaoComCapitulos({
  id,
  titulo,
  duracao,
  capa,
  destaques,
  capitulos,
}: {
  id: string;
  titulo: string;
  duracao: string;
  capa?: CapaDoVideo | null;
  /** os capítulos que viram chip (texto do site) */
  destaques: CapituloDoSite[];
  /** todos os capítulos (texto do site), na lista recolhida */
  capitulos: CapituloDoSite[];
}) {
  const [ativo, setAtivo] = useState(false);
  const [inicio, setInicio] = useState(0);
  const [atual, setAtual] = useState<number | null>(null);
  const player = useRef<HTMLDivElement>(null);

  const irPara = (s: number) => {
    setInicio(s);
    setAtual(s);
    setAtivo(true);
    const el = player.current;
    if (el) {
      const r = el.getBoundingClientRect();
      if (r.top < 64 || r.bottom > window.innerHeight) el.scrollIntoView({ block: "center", behavior: movimentoReduzido() ? "auto" : "smooth" });
    }
  };

  const botao = (c: CapituloDoSite, chip: boolean) => (
    <button
      type="button"
      className={chip ? classesDoChip({ pequeno: true, apagado: atual !== c.inicio }) : undefined}
      aria-current={atual === c.inicio ? "true" : undefined}
      aria-label={`Ir para o capítulo ${c.titulo}, ${porExtenso(c.inicio)}`}
      onClick={() => irPara(c.inicio)}
    >
      {chip ? (
        <>
          {c.titulo}
          <time dateTime={`PT${Math.floor(c.inicio / 60)}M${c.inicio % 60}S`}>{rotuloDeTempo(c.inicio)}</time>
        </>
      ) : (
        <>
          <time dateTime={`PT${Math.floor(c.inicio / 60)}M${c.inicio % 60}S`}>{rotuloDeTempo(c.inicio)}</time>
          <span>{c.titulo}</span>
        </>
      )}
    </button>
  );

  return (
    <div className="gt-demo-video">
      <div ref={player} className="gt-demo-video__player">
        <VideoFacade
          key={`${id}-${inicio}`}
          id={id}
          titulo={titulo}
          duracao={duracao}
          inicio={inicio}
          capa={capa}
          ativo={ativo}
          aoAtivar={() => setAtivo(true)}
        />
        <p className="gt-demo-video__aviso">O vídeo é do YouTube e só carrega quando você toca no play.</p>
      </div>
      <div className="gt-demo-video__capitulos">
        <h3 className="gt-rotulo" id="capitulos-em-destaque">
          Pule para o que importa
        </h3>
        <ul className="gt-capitulos-chips" aria-labelledby="capitulos-em-destaque">
          {destaques.map((c) => (
            <li key={c.inicio}>{botao(c, true)}</li>
          ))}
        </ul>
        <details className="gt-demo-video__todos">
          <summary>Ver os {capitulos.length} capítulos</summary>
          <ol className="gt-capitulos" data-lenis-prevent>
            {capitulos.map((c) => (
              <li key={c.inicio}>{botao(c, false)}</li>
            ))}
          </ol>
        </details>
      </div>
    </div>
  );
}
