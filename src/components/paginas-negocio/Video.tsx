"use client";

import { useState, type ReactNode } from "react";
import { Botao, type PropsBotao } from "@/components/marca/Botao";
import { DialogoDeVideo } from "@/components/marca/DialogoDeVideo";
import { Icone } from "@/components/marca/Icone";
import { ImagemDaCapa, type CapaDoVideo } from "@/components/marca/ImagemDaCapa";
import { VideoFacade } from "@/components/marca/VideoFacade";
import { duracaoPorExtenso, rotuloDeTempo } from "@/lib/tempo";

/** O mínimo para abrir um vídeo (vem do videos.json, montado no servidor). */
export type RefVideo = {
  id: string;
  titulo: string;
  duracao: string;
  /** começar em N segundos (capítulo) */
  inicio?: number;
  /** nome do capítulo, para o leitor de tela */
  capitulo?: string;
};

/** Nome acessível: começa pelo texto visível (WCAG 2.5.3) e diz o vídeo, o trecho e a duração. */
function rotuloAcessivel(v: RefVideo, textoVisivel = "Assistir"): string {
  const trecho = v.inicio ? `, a partir de ${rotuloDeTempo(v.inicio)}` : "";
  const qual = v.capitulo ? `${v.capitulo}, no vídeo ${v.titulo}` : `vídeo ${v.titulo}`;
  return `${textoVisivel}: ${qual} (${duracaoPorExtenso(v.duracao)})${trecho}`;
}

/**
 * Botão que abre o vídeo numa janela, já no capítulo. O player do YouTube só
 * nasce no clique (nenhum pedido ao YouTube antes). Textos permitidos:
 * "Ver funcionando" (com a duração) ou "Ver o capítulo" (com o tempo).
 */
export function BotaoVideo({
  video,
  texto,
  variante = "secundario",
  tamanho,
  extra,
  className,
}: {
  video: RefVideo;
  /** texto visível do botão: "Ver funcionando", "Ver o capítulo"… */
  texto: string;
  variante?: PropsBotao["variante"];
  tamanho?: PropsBotao["tamanho"];
  extra?: ReactNode;
  className?: string;
}) {
  const [aberto, setAberto] = useState(false);
  return (
    <>
      <Botao
        variante={variante}
        tamanho={tamanho}
        icone="play"
        extra={extra}
        className={className}
        aria-haspopup="dialog"
        aria-label={rotuloAcessivel(video, texto)}
        onClick={() => setAberto(true)}
      >
        {texto}
      </Botao>
      <DialogoDeVideo
        aberto={aberto}
        aoFechar={() => setAberto(false)}
        id={video.id}
        titulo={video.titulo}
        duracao={video.duracao}
        inicio={video.inicio ?? 0}
      />
    </>
  );
}

/** Cartão de vídeo de apoio (capa + título + duração) que abre o vídeo numa janela. */
export function CartaoVideo({
  video,
  capa,
  resumo,
  titulo,
}: {
  video: RefVideo;
  capa?: CapaDoVideo | null;
  resumo?: string;
  /** título do cartão (padrão: o título do vídeo) */
  titulo?: string;
}) {
  const [aberto, setAberto] = useState(false);
  const tempo = video.inicio ? `${rotuloDeTempo(video.inicio)} · ${video.duracao}` : video.duracao;
  return (
    <>
      <button
        type="button"
        className="pn-video-cartao"
        aria-haspopup="dialog"
        aria-label={rotuloAcessivel(video, titulo ?? video.titulo)}
        onClick={() => setAberto(true)}
      >
        <span className="pn-video-cartao__midia" aria-hidden="true">
          {capa ? (
            <ImagemDaCapa capa={capa} sizes="(min-width: 1024px) 300px, 92vw" />
          ) : (
            <span className="gt-video__capa-marca">
              <span className="gt-rotulo">Vídeo · German Tech</span>
              <span className="gt-video__capa-titulo">{video.titulo}</span>
            </span>
          )}
          <span className="pn-video-cartao__play">
            <Icone nome="play" />
            {tempo}
          </span>
        </span>
        <span className="pn-video-cartao__titulo">{titulo ?? video.titulo}</span>
        {resumo && <span className="pn-video-cartao__resumo">{resumo}</span>}
      </button>
      <DialogoDeVideo
        aberto={aberto}
        aoFechar={() => setAberto(false)}
        id={video.id}
        titulo={video.titulo}
        duracao={video.duracao}
        inicio={video.inicio ?? 0}
      />
    </>
  );
}

export type Capitulo = { inicio: number; titulo: string };

/**
 * O vídeo do negócio na própria página: player leve (iframe só no clique) com
 * os capítulos ao lado. O capítulo liga o player naquele trecho. `inicio` é
 * onde o play da capa começa (ex.: Marketplaces em 0:13, depois da abertura
 * que cita um canal ainda não liberado).
 */
export function VideoDoNegocio({
  video,
  capa,
  capitulos,
  idTitulo,
}: {
  video: RefVideo;
  capa?: CapaDoVideo | null;
  capitulos: Capitulo[];
  /** id do h3 "Capítulos" */
  idTitulo: string;
}) {
  const [ativo, setAtivo] = useState(false);
  const [inicio, setInicio] = useState(video.inicio ?? 0);
  const [atual, setAtual] = useState<number | null>(null);
  return (
    <div className="pn-video">
      <div>
        <VideoFacade
          key={`${video.id}-${inicio}`}
          id={video.id}
          titulo={video.titulo}
          duracao={video.duracao}
          inicio={inicio}
          capa={capa}
          ativo={ativo}
          aoAtivar={() => setAtivo(true)}
        />
        <p className="pn-video__aviso">O vídeo é do YouTube e só carrega quando você toca no play.</p>
      </div>
      {capitulos.length > 0 && (
        <nav className="pn-video__capitulos" aria-labelledby={idTitulo}>
          <h3 id={idTitulo} className="gt-rotulo">
            Pule para o que importa<span className="sr-only">: {video.titulo}</span>
          </h3>
          <ol className="gt-capitulos" data-lenis-prevent>
            {capitulos.map((c, i) => (
              <li key={c.inicio}>
                <button
                  type="button"
                  aria-current={atual === i ? "true" : undefined}
                  aria-label={`${rotuloDeTempo(c.inicio)} ${c.titulo}: ir para o capítulo, ${c.inicio ? `aos ${duracaoPorExtenso(c.inicio)}` : "no começo do vídeo"}`}
                  onClick={() => {
                    setInicio(c.inicio);
                    setAtual(i);
                    setAtivo(true);
                  }}
                >
                  <time dateTime={`PT${Math.floor(c.inicio / 60)}M${c.inicio % 60}S`}>{rotuloDeTempo(c.inicio)}</time>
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
