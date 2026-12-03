"use client";

import { useState } from "react";
import { Icone } from "@/components/marca/Icone";
import { ImagemDaCapa, type CapaDoVideo } from "@/components/marca/ImagemDaCapa";
import { PreviaVideo } from "@/components/marca/PreviaVideo";
import { duracaoPorExtenso } from "@/lib/tempo";

export type CartaoDaGaleria = {
  id: string;
  titulo: string;
  duracao: string;
  inicio: number;
  filtros: string[];
  capa: CapaDoVideo | null;
  previa: { src: string; poster: string; largura: number; altura: number } | null;
};

const TAMANHOS = "(min-width: 1200px) 280px, (min-width: 900px) 30vw, (min-width: 600px) 46vw, 92vw";

/**
 * 9. VEJA FUNCIONANDO — galeria (protótipo 05, portado): filtro por assunto,
 * capa própria com a tela do sistema, prévia muda no hover (só mouse, sem
 * "menos movimento") e o vídeo abre numa janela no clique (<PlayerDaPagina>).
 * Sem contagem de visualizações. Os cartões que ficam entram com uma subida curta.
 */
export function Galeria({ filtros, cartoes }: { filtros: Array<{ id: string; nome: string }>; cartoes: CartaoDaGaleria[] }) {
  const [ativo, setAtivo] = useState("tudo");
  const visiveis = cartoes.filter((c) => ativo === "tudo" || c.filtros.includes(ativo));
  const nomeDoFiltro = (id: string) => filtros.find((f) => f.id === id)?.nome ?? id;

  return (
    <div className="hm-galeria">
      <div className="hm-galeria__filtros" role="group" aria-label="Filtrar os vídeos por assunto">
        {filtros.map((f) => {
          const n = f.id === "tudo" ? cartoes.length : cartoes.filter((c) => c.filtros.includes(f.id)).length;
          return (
            <button key={f.id} type="button" aria-pressed={ativo === f.id} onClick={() => setAtivo(f.id)}>
              {f.nome}
              <span className="hm-galeria__n" aria-hidden="true">
                {n}
              </span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {visiveis.length} {visiveis.length === 1 ? "vídeo" : "vídeos"} em {nomeDoFiltro(ativo)}
      </p>

      <ul className="hm-galeria__grade" key={ativo}>
        {visiveis.map((c, i) => {
          const capa = c.capa ? <ImagemDaCapa capa={c.capa} sizes={TAMANHOS} /> : null;
          return (
            <li key={c.id} style={{ ["--i" as string]: i }}>
              <a
                className="hm-video"
                href={`https://www.youtube.com/watch?v=${c.id}${c.inicio ? `&t=${c.inicio}s` : ""}`}
                data-video={c.id}
                data-inicio={c.inicio}
                data-titulo={c.titulo}
                data-duracao={c.duracao}
                data-previa-gatilho
                aria-label={`Assistir: ${c.titulo} (${duracaoPorExtenso(c.duracao)})`}
              >
                <div className="hm-video__midia">
                  {c.previa ? (
                    <PreviaVideo src={c.previa.src} poster={c.previa.poster} largura={c.previa.largura} altura={c.previa.altura} fundo={capa}>
                      <span className="hm-video__previa-rotulo">Prévia</span>
                    </PreviaVideo>
                  ) : (
                    capa
                  )}
                  <span className="hm-video__play" aria-hidden="true">
                    <Icone nome="play" />
                  </span>
                  <span className="gt-video__duracao" aria-hidden="true">
                    {c.duracao}
                  </span>
                </div>
                <span className="hm-video__titulo">{c.titulo}</span>
                <span className="hm-video__tags" aria-hidden="true">
                  {c.filtros.map((f) => (
                    <span key={f}>{nomeDoFiltro(f)}</span>
                  ))}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
