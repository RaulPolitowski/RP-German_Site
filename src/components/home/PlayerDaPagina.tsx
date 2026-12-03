"use client";

import { useEffect, useState } from "react";
import { DialogoDeVideo } from "@/components/marca/DialogoDeVideo";

type Pedido = { id: string; titulo: string; duracao: string; inicio: number };

/**
 * UM player para a página inteira. Todo link com [data-video] (os botões "Ver o
 * capítulo", "Ver funcionando", os cartões da galeria…) abre o vídeo numa janela
 * no trecho certo, sem recarregar. Sem JS, o link continua indo para o YouTube
 * no mesmo trecho (o href é o watch?v=…&t=…). Nada do YouTube carrega antes do
 * clique (o iframe nasce dentro da janela).
 *
 *   <a href={urlDoYoutube(id, s)} data-video={id} data-inicio={s} data-titulo="…" data-duracao="9:55">…</a>
 */
export function PlayerDaPagina() {
  const [pedido, setPedido] = useState<Pedido | null>(null);

  useEffect(() => {
    const aoClicar = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest<HTMLElement>("[data-video]");
      if (!a) return;
      e.preventDefault();
      setPedido({
        id: a.dataset.video ?? "",
        titulo: a.dataset.titulo ?? "Vídeo da German Tech",
        duracao: a.dataset.duracao ?? "",
        inicio: Number(a.dataset.inicio ?? 0) || 0,
      });
    };
    document.addEventListener("click", aoClicar);
    return () => document.removeEventListener("click", aoClicar);
  }, []);

  return (
    <DialogoDeVideo
      aberto={pedido !== null}
      aoFechar={() => setPedido(null)}
      id={pedido?.id ?? ""}
      titulo={pedido?.titulo ?? ""}
      duracao={pedido?.duracao ?? "0:00"}
      inicio={pedido?.inicio ?? 0}
    />
  );
}

