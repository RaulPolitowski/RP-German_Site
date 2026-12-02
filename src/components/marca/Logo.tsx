import type { CSSProperties } from "react";
import { cx } from "@/lib/cx";

export type PropsLogo = {
  /** "escura" para fundo escuro (padrão do site), "clara" para fundo claro */
  variante?: "escura" | "clara";
  /** largura em px (ou CSS). Mínimo em tela: 160 px (guia); o componente não deixa passar de 132 px */
  largura?: number | string;
  className?: string;
  /** texto para leitor de tela */
  titulo?: string;
  /** true quando o nome já está escrito ao lado (link com aria-label, por exemplo) */
  decorativa?: boolean;
};

/**
 * Logo oficial "‹ GERMANTECH /› SISTEMAS" em SVG (vetor, nítida em qualquer tela).
 * O desenho vem de /marca/logo-germantech.svg (sprite gerado da logo oficial por
 * scripts/gerar-logo.mjs) e é baixado UMA vez para o site inteiro.
 * Nunca recolorir, distorcer, pôr sombra ou colocar sobre a grade agitada.
 * Para a montagem animada do hero, use <LogoInline>.
 */
export function Logo({ variante = "escura", largura, className, titulo = "German Tech Sistemas", decorativa = false }: PropsLogo) {
  const estilo = largura
    ? ({ "--logo-largura": typeof largura === "number" ? `${largura}px` : largura } as CSSProperties)
    : undefined;
  return (
    <svg
      viewBox="0 0 908 161"
      className={cx("gt-logo", `gt-logo--${variante}`, className)}
      style={estilo}
      role={decorativa ? undefined : "img"}
      aria-label={decorativa ? undefined : titulo}
      aria-hidden={decorativa ? true : undefined}
      focusable="false"
    >
      <use href="/marca/logo-germantech.svg#logo" />
    </svg>
  );
}
