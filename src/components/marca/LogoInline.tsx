/**
 * Logo oficial com os paths NO HTML, separada em partes animáveis — para a
 * montagem do hero (sinais entram dos lados, lâmina de luz, traços se desenham,
 * SISTEMAS sobe), como no protótipo 01. Grupos com classe:
 *   .lg-sinal-esq  .lg-german  .lg-tech  .lg-sinal-dir  .lg-sistemas
 *   .lg-traco-esq  .lg-traco-dir  (e .lg-lamina quando lamina=true)
 * As partes saem do mesmo path oficial recortado por região: a logo nunca é
 * redesenhada nem recolorida.
 *
 * CUSTO: ~14 KB (gzip) no HTML + o mesmo no payload do React. Use SÓ onde a
 * animação precisa (o hero da home); no resto, <Logo>.
 * Componente de SERVIDOR: não importar em arquivo "use client".
 */
import { LOGO_CORES, LOGO_PATHS, LOGO_VIEWBOX } from "./logo-dados";
import { cx } from "@/lib/cx";

export function LogoInline({
  variante = "escura",
  lamina = false,
  id = "gtl",
  className,
  titulo = "German Tech Sistemas",
}: {
  variante?: "escura" | "clara";
  lamina?: boolean;
  /** prefixo único dos ids internos (mude se houver duas na mesma página) */
  id?: string;
  className?: string;
  titulo?: string;
}) {
  const sinais = variante === "escura" ? LOGO_CORES.sinaisEscuro : LOGO_CORES.sinaisClaro;
  const u = (s: string) => `url(#${id}${s})`;
  return (
    <svg viewBox={LOGO_VIEWBOX} className={cx("gt-logo gt-logo-inline", className)} role="img" aria-label={titulo} focusable="false" overflow="visible">
      <defs>
        <path id={`${id}l`} fill={sinais} fillRule="evenodd" d={LOGO_PATHS.sinais} />
        <clipPath id={`${id}a`}><rect x="-2" y="0" width="70" height="100" /></clipPath>
        <clipPath id={`${id}b`}><rect x="800" y="0" width="110" height="100" /></clipPath>
        <clipPath id={`${id}c`}><rect x="300" y="112" width="300" height="50" /></clipPath>
        <clipPath id={`${id}e`}><rect x="100" y="120" width="200" height="40" /></clipPath>
        <clipPath id={`${id}d`}><rect x="600" y="120" width="210" height="40" /></clipPath>
        {lamina && (
          <>
            <linearGradient id={`${id}g`} x1="0" x2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset=".5" stopColor="#fff" stopOpacity=".85" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <clipPath id={`${id}w`}>
              <path fillRule="evenodd" d={`${LOGO_PATHS.german} ${LOGO_PATHS.tech}`} />
            </clipPath>
          </>
        )}
      </defs>
      <g className="lg-sinal-esq"><use href={`#${id}l`} clipPath={u("a")} /></g>
      <g className="lg-german"><path fill={LOGO_CORES.german} fillRule="evenodd" d={LOGO_PATHS.german} /></g>
      <g className="lg-tech"><path fill={LOGO_CORES.tech} fillRule="evenodd" d={LOGO_PATHS.tech} /></g>
      <g className="lg-sinal-dir"><use href={`#${id}l`} clipPath={u("b")} /></g>
      <g className="lg-sistemas"><use href={`#${id}l`} clipPath={u("c")} /></g>
      <g className="lg-traco-esq"><path fill={LOGO_CORES.linha} fillRule="evenodd" clipPath={u("e")} d={LOGO_PATHS.linha} /></g>
      <g className="lg-traco-dir"><path fill={LOGO_CORES.linha} fillRule="evenodd" clipPath={u("d")} d={LOGO_PATHS.linha} /></g>
      {lamina && (
        <g clipPath={u("w")}>
          <rect className="lg-lamina" x="-260" y="-10" width="200" height="110" fill={u("g")} />
        </g>
      )}
    </svg>
  );
}
