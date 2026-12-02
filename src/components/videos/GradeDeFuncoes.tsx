"use client";

import { useState } from "react";
import { Botao } from "@/components/marca/Botao";
import { DialogoDeVideo } from "@/components/marca/DialogoDeVideo";
import { Icone } from "@/components/marca/Icone";
import { ImagemDaCapa, type CapaDoVideo } from "@/components/marca/ImagemDaCapa";
import { PreviaVideo } from "@/components/marca/PreviaVideo";
import { duracaoPorExtenso, rotuloDeTempo } from "@/lib/tempo";

export type FuncaoComVideo = {
  nome: string;
  frase: string;
  video: { id: string; slug: string; titulo: string; duracao: string; inicio: number; capa: CapaDoVideo | null; previa: { src: string; poster: string; largura: number; altura: number } | null };
  /** botão de ação (WhatsApp com origem) */
  acao: { href: string; rotulo: string; origem: string; contato: string };
};

const TAMANHOS = "(min-width: 1200px) 380px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw";

/**
 * Cartões de função com vídeo (Área do cliente): a capa abre o vídeo numa
 * janela, já no trecho certo; o botão chama a equipe pelo WhatsApp com a origem.
 */
export function GradeDeFuncoes({ funcoes, nivel = 3 }: { funcoes: FuncaoComVideo[]; nivel?: 3 | 4 }) {
  const [aberto, setAberto] = useState<FuncaoComVideo | null>(null);
  const H = `h${nivel}` as "h3" | "h4";
  return (
    <>
      <ul className="gt-funcoes">
        {funcoes.map((f) => {
          const v = f.video;
          const trecho = v.inicio > 0 ? `, a partir de ${rotuloDeTempo(v.inicio)}` : "";
          return (
            <li key={f.nome} className="gt-funcao" data-previa-gatilho>
              <div className="gt-funcao__midia">
                {v.previa ? (
                  <PreviaVideo
                    src={v.previa.src}
                    poster={v.previa.poster}
                    largura={v.previa.largura}
                    altura={v.previa.altura}
                    fundo={v.capa ? <ImagemDaCapa capa={v.capa} sizes={TAMANHOS} /> : undefined}
                  />
                ) : (
                  v.capa && <ImagemDaCapa capa={v.capa} sizes={TAMANHOS} />
                )}
                <button
                  type="button"
                  className="gt-funcao__assistir"
                  onClick={() => setAberto(f)}
                  aria-label={`Assistir ao vídeo: ${v.titulo} (${duracaoPorExtenso(v.duracao)})${trecho}`}
                >
                  <span className="gt-funcao__play" aria-hidden="true">
                    <Icone nome="play" />
                  </span>
                  <span className="gt-video__duracao" aria-hidden="true">
                    {v.inicio > 0 ? `${rotuloDeTempo(v.inicio)} · ` : ""}
                    {v.duracao}
                  </span>
                </button>
              </div>
              <div className="gt-funcao__texto">
                <H className="gt-funcao__nome">{f.nome}</H>
                <p>{f.frase}</p>
              </div>
              <div className="gt-funcao__acoes">
                <Botao href={f.acao.href} externo variante="secundario" icone="whatsapp" data-contato={f.acao.contato} data-origem={f.acao.origem} tamanho="pequeno">
                  {f.acao.rotulo}
                  <span className="sr-only">: {f.nome}</span>
                </Botao>
                <a className="gt-link gt-funcao__pagina" href={`/videos/${v.slug}`}>
                  Ver o vídeo e o texto<span className="sr-only"> de {f.nome}</span>
                </a>
              </div>
            </li>
          );
        })}
      </ul>
      <DialogoDeVideo
        aberto={aberto !== null}
        aoFechar={() => setAberto(null)}
        id={aberto?.video.id ?? funcoes[0]?.video.id ?? ""}
        titulo={aberto?.video.titulo ?? "Vídeo"}
        duracao={aberto?.video.duracao ?? "0:00"}
        inicio={aberto?.video.inicio ?? 0}
      />
    </>
  );
}
