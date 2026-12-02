"use client";

import { useState } from "react";
import { Botao, type PropsBotao } from "@/components/marca/Botao";
import { DialogoDeVideo } from "@/components/marca/DialogoDeVideo";
import { rotuloDeTempo } from "@/lib/tempo";

/**
 * "Ver funcionando · 2:28" / "Ver o capítulo · 4:43": abre o vídeo numa janela
 * (o YouTube só carrega no clique). Para cartões de pacote, turbinas e perguntas.
 */
export function BotaoDeVideo({
  id,
  titulo,
  duracao,
  inicio = 0,
  children = "Ver funcionando",
  variante = "secundario",
  tamanho = "pequeno",
  className,
}: {
  id: string;
  titulo: string;
  duracao: string;
  inicio?: number;
  children?: string;
  variante?: PropsBotao["variante"];
  tamanho?: PropsBotao["tamanho"];
  className?: string;
}) {
  const [aberto, setAberto] = useState(false);
  return (
    <>
      <Botao
        variante={variante}
        tamanho={tamanho}
        icone="play"
        extra={inicio > 0 ? rotuloDeTempo(inicio) : duracao}
        className={className}
        aria-label={`${children}: ${titulo}${inicio > 0 ? `, a partir de ${rotuloDeTempo(inicio)}` : `, ${duracao}`}`}
        onClick={() => setAberto(true)}
        data-video={id}
      >
        {children}
      </Botao>
      <DialogoDeVideo aberto={aberto} aoFechar={() => setAberto(false)} id={id} titulo={titulo} duracao={duracao} inicio={inicio} />
    </>
  );
}
