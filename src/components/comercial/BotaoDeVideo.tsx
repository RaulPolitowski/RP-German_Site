"use client";

import { useState } from "react";
import { Botao, type PropsBotao } from "@/components/marca/Botao";
import { DialogoDeVideo } from "@/components/marca/DialogoDeVideo";
import { duracaoPorExtenso, rotuloDeTempo } from "@/lib/tempo";

/**
 * "Ver funcionando · 2:28" (vídeo do começo: mostra a duração) ou "Ver o
 * capítulo · 4:43" (trecho do meio: mostra onde começa). Abre o vídeo numa
 * janela (o YouTube só carrega no clique). Para pacotes, turbinas e perguntas.
 */
const INICIO_DE_CAPITULO = 20;
export function BotaoDeVideo({
  id,
  titulo,
  duracao,
  inicio = 0,
  children,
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
  const capitulo = inicio >= INICIO_DE_CAPITULO;
  const rotulo = children ?? (capitulo ? "Ver o capítulo" : "Ver funcionando");
  const tempo = capitulo ? rotuloDeTempo(inicio) : duracao;
  return (
    <>
      <Botao
        variante={variante}
        tamanho={tamanho}
        icone="play"
        extra={tempo}
        className={className}
        aria-label={`${rotulo}: ${titulo}${capitulo ? `, a partir de ${rotuloDeTempo(inicio)}` : `, ${duracaoPorExtenso(duracao)}`}`}
        onClick={() => setAberto(true)}
        data-video={id}
      >
        {rotulo}
      </Botao>
      <DialogoDeVideo aberto={aberto} aoFechar={() => setAberto(false)} id={id} titulo={titulo} duracao={duracao} inicio={inicio} />
    </>
  );
}
