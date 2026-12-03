import { Botao, type PropsBotao } from "@/components/marca/Botao";
import { duracaoPorExtenso, rotuloDeTempo } from "@/lib/tempo";
import type { DestinoDeVideo } from "./conteudo";

/** Link do YouTube no trecho: é o destino sem JS; com JS o <PlayerDaPagina> abre a janela no trecho. */
export function urlDoYoutube(id: string, inicio = 0): string {
  return `https://www.youtube.com/watch?v=${id}${inicio > 0 ? `&t=${inicio}s` : ""}`;
}

/** Atributos que o <PlayerDaPagina> lê para abrir o vídeo certo. */
export function atributosDeVideo(d: DestinoDeVideo) {
  return {
    href: urlDoYoutube(d.id, d.inicio),
    "data-video": d.id,
    "data-inicio": String(d.inicio),
    "data-titulo": d.titulo,
    "data-duracao": d.duracao,
  };
}

/** Nome acessível que começa pelo texto visível: "Ver o capítulo: Emissor de notas, a partir de 1:17". */
export function rotuloDeVideo(d: DestinoDeVideo, textoVisivel: string): string {
  const trecho = d.inicio > 0 ? `, a partir de ${rotuloDeTempo(d.inicio)}` : `, ${duracaoPorExtenso(d.duracao)}`;
  return `${textoVisivel}: ${d.titulo}${trecho}`;
}

/**
 * Botão que abre um vídeo no trecho (destino "video:<id>#<s>" do home.md).
 * Servidor: só um <a> com data-video; quem abre a janela é o <PlayerDaPagina>.
 */
export function BotaoDeVideo({
  destino,
  texto,
  extra,
  ...resto
}: Omit<PropsBotao, "href" | "children" | "onClick"> & { destino: DestinoDeVideo; texto: string }) {
  const { href, ...dados } = atributosDeVideo(destino);
  return (
    <Botao
      href={href}
      icone="play"
      extra={extra ?? (destino.inicio > 0 ? rotuloDeTempo(destino.inicio) : destino.duracao)}
      aria-label={rotuloDeVideo(destino, texto)}
      {...dados}
      {...resto}
    >
      {texto}
    </Botao>
  );
}
