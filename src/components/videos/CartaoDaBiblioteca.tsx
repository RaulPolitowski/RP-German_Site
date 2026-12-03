import { Icone } from "@/components/marca/Icone";
import { ImagemDaCapa } from "@/components/marca/ImagemDaCapa";
import { PreviaVideo } from "@/components/marca/PreviaVideo";
import { duracaoPorExtenso } from "@/lib/tempo";
import { cx } from "@/lib/cx";
import { capitulosVisiveis, nomeDoFiltro, type VideoDoSite } from "./catalogo";
import { semQuebraNoHifen } from "./texto";

const TAMANHOS = "(min-width: 1200px) 384px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw";

/**
 * Cartão da biblioteca: a capa própria (tela do sistema, AVIF/WebP) com o
 * título por cima, no canto escuro que a capa reserva para ele; com mouse, a
 * prévia muda de 4 s toca no hover (0 byte de vídeo antes disso). Leva à
 * página do vídeo. `nivel` = nível do título (h3 na grade, h3/h4 em outras seções).
 */
export function CartaoDaBiblioteca({
  video,
  nivel = 3,
  compacto,
  largo,
  semPrevia,
  className,
}: {
  video: VideoDoSite;
  nivel?: 2 | 3 | 4;
  compacto?: boolean;
  /** ocupa a linha toda da grade (a partir de 640 px), com o texto ao lado da capa */
  largo?: boolean;
  /** sem a prévia no hover (cartões abaixo da dobra: menos JavaScript para hidratar) */
  semPrevia?: boolean;
  className?: string;
}) {
  const H = `h${nivel}` as "h2" | "h3" | "h4";
  const capa = video.capa ? <ImagemDaCapa capa={video.capa} sizes={TAMANHOS} /> : null;
  const principal = video.ed.filtros[0];
  return (
    <article className={cx("gt-cartao-bib", compacto && "gt-cartao-bib--compacto", largo && "gt-cartao-bib--largo", className)} data-previa-gatilho>
      <a href={`/videos/${video.slug}`} className="gt-cartao-bib__link" aria-label={`${video.titulo} (${duracaoPorExtenso(video.duracao)})`}>
        <div className="gt-cartao-bib__midia">
          {video.previa && !semPrevia ? (
            <PreviaVideo src={video.previa.src} poster={video.previa.poster} largura={video.previa.largura} altura={video.previa.altura} fundo={capa} />
          ) : (
            capa
          )}
          <span className="gt-cartao-bib__sombra" aria-hidden="true" />
          <span className="gt-cartao-bib__selo" aria-hidden="true">
            Prévia
          </span>
          <span className="gt-cartao-bib__play" aria-hidden="true">
            <Icone nome="play" />
          </span>
          <H className="gt-cartao-bib__titulo">{semQuebraNoHifen(video.titulo)}</H>
          <span className="gt-video__duracao" aria-hidden="true">
            {video.duracao}
          </span>
          <span className="gt-cartao-bib__barra" aria-hidden="true" />
        </div>
        <div className="gt-cartao-bib__texto">
          {largo && video.ed.publico === "cliente" && <span className="gt-rotulo gt-cartao-bib__para">Para quem já é cliente</span>}
          <p>{video.ed.linha}</p>
          <span className="gt-cartao-bib__tags" aria-hidden="true">
            {principal ? nomeDoFiltro(principal) : null}
            <span>{capitulosVisiveis(video).length} capítulos</span>
          </span>
          {largo && (
            <span className="gt-cartao-bib__chamada" aria-hidden="true">
              Assistir e decidir
              <Icone nome="seta" />
            </span>
          )}
        </div>
      </a>
    </article>
  );
}
