"use client";

import { useEffect, useRef } from "react";
import { Icone } from "./Icone";
import { VideoFacade } from "./VideoFacade";

/**
 * Vídeo do YouTube numa janela (<dialog> modal: prende o foco, Esc fecha, o
 * foco volta para quem abriu). O player só existe enquanto a janela está aberta
 * (fechar para o vídeo). Controle: aberto + aoFechar.
 */
export function DialogoDeVideo({
  aberto,
  aoFechar,
  id,
  titulo,
  duracao,
  inicio = 0,
}: {
  aberto: boolean;
  aoFechar: () => void;
  id: string;
  titulo: string;
  duracao: string | number;
  inicio?: number;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const quemAbriu = useRef<Element | null>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (aberto && !d.open) {
      quemAbriu.current = document.activeElement;
      d.showModal();
    } else if (!aberto && d.open) {
      d.close();
    }
  }, [aberto]);

  return (
    <dialog
      ref={ref}
      className="gt-dialogo-video"
      aria-label={titulo}
      onClose={() => {
        aoFechar();
        (quemAbriu.current as HTMLElement | null)?.focus?.();
      }}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
    >
      <div className="gt-dialogo-video__barra" data-tema="escuro">
        <span>{titulo}</span>
        <button type="button" className="gt-dialogo-video__fechar" aria-label="Fechar o vídeo" onClick={() => ref.current?.close()}>
          <Icone nome="fechar" />
        </button>
      </div>
      {aberto && <VideoFacade id={id} titulo={titulo} duracao={duracao} inicio={inicio} ativo semRodape />}
    </dialog>
  );
}
