import "./foto.css";
import { cx } from "@/lib/cx";

/**
 * Fotos REAIS da equipe (frente de mídia, midia/fotos/fotos.json), copiadas para
 * public/midia/fotos/ em AVIF e WebP, 2 tamanhos. Sempre com largura/altura
 * (CLS zero) e lazy fora da primeira dobra.
 */
export const FOTOS = {
  "equipe-geral-15-anos": { grande: [1024, 682], pequena: [640, 426], alt: "Equipe da German Tech reunida em frente à empresa, em Toledo (PR), na comemoração dos 15 anos" },
  "equipe-suporte-1": { grande: [1024, 682], pequena: [640, 426], alt: "Cinco colaboradoras do suporte da German Tech em frente à empresa, em Toledo (PR)" },
  "equipe-suporte-2": { grande: [1024, 682], pequena: [640, 426], alt: "Parte da equipe da German Tech na escada da entrada da empresa, em Toledo (PR)" },
  "equipe-suporte-3": { grande: [682, 1024], pequena: [640, 961], alt: "Quatro pessoas da equipe da German Tech na entrada da empresa, em Toledo (PR)" },
  "equipe-suporte-4": { grande: [1024, 682], pequena: [640, 426], alt: "Quatro pessoas da equipe da German Tech, em Toledo (PR)" },
} as const;

export type NomeDaFoto = keyof typeof FOTOS;

export function Foto({
  nome,
  sizes,
  prioridade,
  legenda,
  className,
  moldura,
}: {
  nome: NomeDaFoto;
  sizes: string;
  prioridade?: boolean;
  legenda?: string;
  className?: string;
  moldura?: boolean;
}) {
  const f = FOTOS[nome];
  const [lg, ag] = f.grande;
  const [lp] = f.pequena;
  const base = `/midia/fotos/${nome}`;
  const arquivo = (largura: number) => `${base}-${largura}`;
  return (
    <figure className={cx("gt-foto", moldura && "gt-foto--moldura", className)}>
      <picture>
        <source type="image/avif" srcSet={`${arquivo(lp)}.avif ${lp}w, ${arquivo(lg)}.avif ${lg}w`} sizes={sizes} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${arquivo(lg)}.webp`}
          srcSet={`${arquivo(lp)}.webp ${lp}w, ${arquivo(lg)}.webp ${lg}w`}
          sizes={sizes}
          width={lg}
          height={ag}
          alt={f.alt}
          loading={prioridade ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={prioridade ? "high" : "auto"}
        />
      </picture>
      {legenda && <figcaption>{legenda}</figcaption>}
    </figure>
  );
}
