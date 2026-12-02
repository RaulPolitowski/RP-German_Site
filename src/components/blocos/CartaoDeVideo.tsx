import { Icone } from "@/components/marca/Icone";
import { ImagemDaCapa } from "@/components/marca/ImagemDaCapa";
import { PreviaVideo } from "@/components/marca/PreviaVideo";
import { categoriasDeVideo, type Video } from "@/lib/dados";
import { duracaoPorExtenso } from "@/lib/tempo";

const TAMANHOS = "(min-width: 1200px) 380px, (min-width: 700px) 45vw, 100vw";

/**
 * Cartão de um vídeo da biblioteca: leva à página do vídeo (/videos/<slug>).
 * Mostra a capa própria (videos.json → capa); com mouse, a prévia muda toca
 * por cima no hover (videos.json → previa). Sem capa, a capa de marca em CSS.
 */
export function CartaoDeVideo({ video, nivelTitulo = 3 }: { video: Video; nivelTitulo?: 2 | 3 }) {
  const H = nivelTitulo === 2 ? "h2" : "h3";
  const categorias = video.categorias
    .map((c) => categoriasDeVideo.find((x) => x.id === c)?.nome)
    .filter(Boolean)
    .join(" · ");
  const capa = video.capa ? <ImagemDaCapa capa={video.capa} sizes={TAMANHOS} /> : null;
  return (
    <article className="gt-cartao-video" data-previa-gatilho>
      <a href={`/videos/${video.slug}`} className="gt-cartao-video__link" aria-label={`${video.titulo} (${duracaoPorExtenso(video.duracao)})`}>
        <div className="gt-cartao-video__midia">
          {video.previa ? (
            <PreviaVideo src={video.previa.src} poster={video.previa.poster} largura={video.previa.largura} altura={video.previa.altura} fundo={capa} />
          ) : (
            capa ?? (
              <span className="gt-video__capa-marca" aria-hidden="true">
                <span className="gt-rotulo">{categorias}</span>
                <span className="gt-video__capa-titulo">{video.titulo}</span>
              </span>
            )
          )}
          <span className="gt-video__duracao" aria-hidden="true">
            {video.duracao}
          </span>
        </div>
        <div className="gt-cartao-video__texto">
          <H className="gt-cartao-video__titulo">
            <Icone nome="play" />
            {video.titulo}
          </H>
          <p>{video.resumo}</p>
        </div>
      </a>
    </article>
  );
}
