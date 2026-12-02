import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Icone, type NomeIcone } from "./Icone";
import { cx } from "@/lib/cx";

export type PropsBotao = {
  children: ReactNode;
  /** com href vira <a>; sem href, <button> */
  href?: string;
  /** primário = gradiente da marca (a ação principal, UM por bloco); secundário = contorno */
  variante?: "primario" | "secundario";
  tamanho?: "normal" | "grande" | "pequeno";
  icone?: NomeIcone;
  iconeFim?: NomeIcone;
  /** texto miúdo em mono depois do rótulo (ex.: a duração "9:55") */
  extra?: ReactNode;
  /** ocupa a largura toda */
  bloco?: boolean;
  /** abre em nova aba (avisa o leitor de tela) */
  externo?: boolean;
  className?: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className">;

/**
 * Botão da marca. Textos padronizados (não inventar outros):
 * "Solicite sua demonstração" (quem não é cliente), "Chamar a equipe" e
 * "Área do cliente" (quem já é). Foco visível vem da regra global (:focus-visible).
 * Nunca animar em loop; nunca verde (verde é só ganho).
 */
export function Botao({
  children,
  href,
  variante = "primario",
  tamanho = "normal",
  icone,
  iconeFim,
  extra,
  bloco,
  externo,
  className,
  type,
  ...resto
}: PropsBotao) {
  const classes = cx(
    "gt-botao",
    `gt-botao--${variante}`,
    tamanho !== "normal" && `gt-botao--${tamanho}`,
    bloco && "gt-botao--bloco",
    className,
  );
  const conteudo = (
    <>
      {icone && <Icone nome={icone} />}
      <span>{children}</span>
      {extra && <span className="gt-botao__extra">{extra}</span>}
      {iconeFim && <Icone nome={iconeFim} />}
      {externo && <span className="sr-only"> (abre em nova aba)</span>}
    </>
  );
  if (href) {
    const { onClick, ...dataAttrs } = resto as Record<string, unknown> & { onClick?: never };
    void onClick;
    return (
      <a href={href} className={classes} {...(externo ? { target: "_blank", rel: "noopener" } : {})} {...(dataAttrs as object)}>
        {conteudo}
      </a>
    );
  }
  return (
    <button type={type ?? "button"} className={classes} {...resto}>
      {conteudo}
    </button>
  );
}
