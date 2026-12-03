import { LOGO_CORES, LOGO_PATHS, LOGO_VIEWBOX } from "@/components/marca/logo-dados";

/**
 * A logo oficial em CAMADAS (para a montagem do hero, protótipo 01): cada parte
 * é um <svg> próprio, empilhado no mesmo quadro. Assim a montagem anima só
 * transform/opacity de elementos HTML — roda no compositor, sem redesenhar os
 * paths a cada quadro (com o <LogoInline> as partes eram grupos dentro de um
 * só SVG e o navegador redesenhava a logo inteira em cada quadro).
 * Os paths oficiais ficam UMA vez nas <defs> e as camadas usam <use>: a logo
 * nunca é redesenhada nem recolorida. Componente de servidor.
 */
export function LogoEmCamadas({ id = "hl", className }: { id?: string; className?: string }) {
  const u = (s: string) => `url(#${id}${s})`;
  const ref = (s: string) => `#${id}${s}`;
  const camada = (classe: string, conteudo: React.ReactNode) => (
    <svg className={`hm-logo__camada ${classe}`} viewBox={LOGO_VIEWBOX} aria-hidden="true" focusable="false" overflow="visible">
      {conteudo}
    </svg>
  );
  return (
    <div className={`hm-logo ${className ?? ""}`} role="img" aria-label="German Tech Sistemas">
      <svg className="hm-logo__defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <path id={`${id}l`} fillRule="evenodd" d={LOGO_PATHS.sinais} />
          <path id={`${id}g`} fillRule="evenodd" d={LOGO_PATHS.german} />
          <path id={`${id}t`} fillRule="evenodd" d={LOGO_PATHS.tech} />
          <path id={`${id}r`} fillRule="evenodd" d={LOGO_PATHS.linha} />
          <clipPath id={`${id}a`}>
            <rect x="-2" y="0" width="70" height="100" />
          </clipPath>
          <clipPath id={`${id}b`}>
            <rect x="800" y="0" width="110" height="100" />
          </clipPath>
          <clipPath id={`${id}c`}>
            <rect x="300" y="112" width="300" height="50" />
          </clipPath>
          <clipPath id={`${id}e`}>
            <rect x="100" y="120" width="200" height="40" />
          </clipPath>
          <clipPath id={`${id}d`}>
            <rect x="600" y="120" width="210" height="40" />
          </clipPath>
        </defs>
      </svg>
      {camada("lg-sinal-esq", <use href={ref("l")} fill={LOGO_CORES.sinaisEscuro} clipPath={u("a")} />)}
      {camada("lg-german", <use href={ref("g")} fill={LOGO_CORES.german} />)}
      {camada("lg-tech", <use href={ref("t")} fill={LOGO_CORES.tech} />)}
      {camada("lg-sinal-dir", <use href={ref("l")} fill={LOGO_CORES.sinaisEscuro} clipPath={u("b")} />)}
      {camada("lg-sistemas", <use href={ref("l")} fill={LOGO_CORES.sinaisEscuro} clipPath={u("c")} />)}
      {camada("lg-traco-esq", <use href={ref("r")} fill={LOGO_CORES.linha} clipPath={u("e")} />)}
      {camada("lg-traco-dir", <use href={ref("r")} fill={LOGO_CORES.linha} clipPath={u("d")} />)}
      {/* reflexo que passa uma vez pelas letras (só opacidade) */}
      {camada(
        "lg-reflexo",
        <>
          <use href={ref("g")} fill="#fff" />
          <use href={ref("t")} fill="#fff" />
        </>,
      )}
    </div>
  );
}
