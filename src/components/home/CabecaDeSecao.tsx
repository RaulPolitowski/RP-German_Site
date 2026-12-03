import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

/**
 * Abertura de seção da home no padrão do home.md: rótulo mono, a PERGUNTA do
 * dono (a dor, em texto, acima do título), o título (h2, com a palavra do ganho
 * em <Ganho>) e até dois parágrafos.
 */
export function CabecaDeSecao({
  id,
  rotulo,
  pergunta,
  titulo,
  textos = [],
  centro,
  className,
  children,
}: {
  id: string;
  rotulo: string;
  pergunta?: ReactNode;
  titulo: ReactNode;
  textos?: ReactNode[];
  centro?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cx("gt-secao__cabeca hm-cabeca", centro && "gt-secao__cabeca--centro hm-cabeca--centro", className)}>
      <p className="gt-rotulo hm-cabeca__rotulo" data-revelar>
        {rotulo}
      </p>
      {pergunta && (
        <p className="hm-cabeca__pergunta" data-revelar data-revelar-atraso="1">
          {pergunta}
        </p>
      )}
      <h2 id={id} className="gt-titulo gt-titulo--secao hm-cabeca__titulo" data-revelar data-revelar-atraso="2">
        {titulo}
      </h2>
      {textos.map((t, i) => (
        <p key={i} className="hm-cabeca__texto" data-revelar data-revelar-atraso={String(3 + i)}>
          {t}
        </p>
      ))}
      {children}
    </div>
  );
}
