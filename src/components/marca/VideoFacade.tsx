"use client";

import { useEffect, useRef, useState } from "react";
import { Icone } from "./Icone";
import { ImagemDaCapa, type CapaDoVideo } from "./ImagemDaCapa";
import { cx } from "@/lib/cx";
import { duracaoPorExtenso, emSegundos, rotuloDeTempo } from "@/lib/tempo";

export type { CapaDoVideo };

export type PropsVideoFacade = {
  /** id do vídeo no YouTube */
  id: string;
  /** título curto do site ("Demonstração completa") */
  titulo: string;
  /** "9:55" ou segundos */
  duracao: string | number;
  /** começar em N segundos (capítulo) */
  inicio?: number;
  /** capa própria (videos.json → capa: AVIF/WebP 640/1280). Sem capa: capa de marca em CSS (0 KB) */
  capa?: CapaDoVideo | string | null;
  /** rótulo acima do título na capa de marca */
  rotulo?: string;
  /** a capa é o conteúdo principal da dobra (carrega já, com prioridade) */
  prioridade?: boolean;
  /** controle externo (capítulos): quando true, o player já está ativo */
  ativo?: boolean;
  aoAtivar?: () => void;
  className?: string;
  /** esconde o rodapé com "Assistir no YouTube" */
  semRodape?: boolean;
};

const ORIGEM_PLAYER = "https://www.youtube-nocookie.com";

export function urlDoPlayer(id: string, inicio = 0, autoplay = true): string {
  const p = new URLSearchParams({
    rel: "0",
    modestbranding: "1",
    cc_load_policy: "1",
    hl: "pt-BR",
    cc_lang_pref: "pt",
    playsinline: "1",
  });
  if (autoplay) p.set("autoplay", "1");
  if (inicio > 0) p.set("start", String(Math.floor(inicio)));
  return `${ORIGEM_PLAYER}/embed/${id}?${p.toString()}`;
}

let preconectado = false;
function preconectar() {
  if (preconectado) return;
  preconectado = true;
  for (const href of [ORIGEM_PLAYER, "https://www.google.com", "https://i.ytimg.com"]) {
    const l = document.createElement("link");
    l.rel = "preconnect";
    l.href = href;
    l.crossOrigin = "";
    document.head.appendChild(l);
  }
}

/**
 * Player LEVE do YouTube ("fachada"): mostra só a capa e o botão; o iframe de
 * youtube-nocookie.com nasce no clique. Poupa 500 KB a 1 MB por vídeo e não
 * contata o YouTube antes de a pessoa pedir (LGPD). Espaço 16:9 reservado
 * (CLS zero). Legenda em português ligada (cc_load_policy=1).
 */
export function VideoFacade({
  id,
  titulo,
  duracao,
  inicio = 0,
  capa,
  rotulo = "Vídeo · German Tech",
  prioridade,
  ativo: ativoExterno,
  aoAtivar,
  className,
  semRodape,
}: PropsVideoFacade) {
  const [ativoInterno, setAtivoInterno] = useState(false);
  const ativo = ativoExterno ?? ativoInterno;
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const pediuFoco = useRef(false);
  const total = emSegundos(duracao);
  const textoDuracao = typeof duracao === "number" ? rotuloDeTempo(duracao) : duracao;
  const trecho = inicio > 0 ? `, a partir de ${rotuloDeTempo(inicio)}` : "";

  useEffect(() => {
    if (ativo && pediuFoco.current) {
      iframeRef.current?.focus();
      pediuFoco.current = false;
    }
  }, [ativo]);

  const ativar = () => {
    pediuFoco.current = true;
    preconectar();
    setAtivoInterno(true);
    aoAtivar?.();
  };

  return (
    <div className={cx("gt-video", className)}>
      <div className="gt-video__quadro">
        {ativo ? (
          <iframe
            ref={iframeRef}
            src={urlDoPlayer(id, inicio)}
            title={`${titulo} (vídeo do YouTube)`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            className="gt-video__botao"
            aria-label={`Assistir ao vídeo: ${titulo} (${duracaoPorExtenso(total)})${trecho}`}
            onClick={ativar}
            onPointerEnter={preconectar}
            onFocus={preconectar}
          >
            {capa ? (
              <ImagemDaCapa capa={capa} prioridade={prioridade} className="gt-video__capa" />
            ) : (
              <span className="gt-video__capa-marca" aria-hidden="true">
                <span className="gt-rotulo">{rotulo}</span>
                <span className="gt-video__capa-titulo">{titulo}</span>
              </span>
            )}
            <span className="gt-video__play" aria-hidden="true">
              <Icone nome="play" />
            </span>
            <span className="gt-video__duracao" aria-hidden="true">
              {inicio > 0 ? `${rotuloDeTempo(inicio)} · ` : ""}
              {textoDuracao}
            </span>
          </button>
        )}
      </div>
      {!semRodape && (
        <p className="gt-video__rodape">
          <span>{titulo}</span>
          <a href={`https://www.youtube.com/watch?v=${id}${inicio ? `&t=${inicio}s` : ""}`} target="_blank" rel="noopener">
            Assistir no YouTube<span className="sr-only"> (abre em nova aba)</span>
          </a>
        </p>
      )}
    </div>
  );
}
