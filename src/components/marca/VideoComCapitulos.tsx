"use client";

import { useState } from "react";
import type { CapaDoVideo } from "./ImagemDaCapa";
import { VideoFacade } from "./VideoFacade";

export type CapituloSimples = { inicio: number; rotulo: string; titulo: string };

/**
 * Player leve + lista de capítulos clicáveis. Clicar num capítulo liga o
 * player já naquele trecho (e troca o trecho se ele já estiver tocando).
 * Os capítulos também são texto da página (bom para o Google).
 */
export function VideoComCapitulos({
  id,
  titulo,
  duracao,
  capitulos,
  capa,
  prioridade,
  tituloDaLista = "Capítulos",
}: {
  id: string;
  titulo: string;
  duracao: string | number;
  capitulos: CapituloSimples[];
  capa?: CapaDoVideo | string | null;
  prioridade?: boolean;
  tituloDaLista?: string;
}) {
  const [ativo, setAtivo] = useState(false);
  const [inicio, setInicio] = useState(0);
  const [atual, setAtual] = useState<number | null>(null);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:items-start">
      <VideoFacade
        key={`${id}-${inicio}`}
        id={id}
        titulo={titulo}
        duracao={duracao}
        inicio={inicio}
        capa={capa}
        prioridade={prioridade}
        ativo={ativo}
        aoAtivar={() => setAtivo(true)}
      />
      {capitulos.length > 0 && (
        <nav aria-label={`${tituloDaLista} de ${titulo}`}>
          <h2 className="gt-rotulo mb-3">{tituloDaLista}</h2>
          <ol className="gt-capitulos" data-lenis-prevent>
            {capitulos.map((c, i) => (
              <li key={c.inicio}>
                <button
                  type="button"
                  aria-current={atual === i ? "true" : undefined}
                  onClick={() => {
                    setInicio(c.inicio);
                    setAtual(i);
                    setAtivo(true);
                  }}
                >
                  <time dateTime={`PT${Math.floor(c.inicio / 60)}M${c.inicio % 60}S`}>{c.rotulo}</time>
                  <span>{c.titulo}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      )}
    </div>
  );
}
