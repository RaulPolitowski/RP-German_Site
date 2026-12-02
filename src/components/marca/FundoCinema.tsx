import type { ElementType, ReactNode } from "react";
import { ControleAmbiente } from "./ControleAmbiente";
import { cx } from "@/lib/cx";

export type OpcoesCinema = {
  /** grade em perspectiva (o "chão"); padrão: sim */
  grade?: boolean;
  /** colchetes de canto (enquadramento de câmera) */
  colchetes?: boolean;
  /** brilho mais fraco (seções de apoio) */
  suave?: boolean;
  /** grão de filme; padrão: sim */
  grao?: boolean;
  /**
   * a grade anda devagar (loop de 9 s). Liga também o botão de pausa (todo
   * loop com mais de 5 s tem pausa) e a pausa automática fora da tela.
   * Com "menos movimento" no aparelho, não anda.
   */
  animado?: boolean;
};

/** Só as camadas (para quem já tem o contêiner .gt-cinema, como a <Secao fundo="cinema">). */
export function CamadasDeCinema({ grade = true, colchetes, grao = true }: OpcoesCinema) {
  return (
    <>
      <div className="gt-cinema__fundo" aria-hidden="true">
        <div className="gt-cinema__brilho" />
        {grade && <div className="gt-cinema__chao" />}
        <div className="gt-cinema__horizonte" />
        <div className="gt-cinema__vinheta" />
        {grao && <div className="gt-cinema__grao" />}
      </div>
      {colchetes && (
        <div className="gt-colchetes" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
      )}
    </>
  );
}

/**
 * Fundo de cinema da marca em CSS puro (0 KB de imagem): fundo-base com brilho
 * índigo/violeta, grade em perspectiva, vinheta e grão. Sempre ESCURO (abertura
 * e fecho ficam no escuro). Nada de texto em cima da grade agitada: o conteúdo
 * fica no meio/alto, a grade embaixo.
 */
export function FundoCinema({
  children,
  como: Tag = "div",
  className,
  id,
  ...opcoes
}: OpcoesCinema & { children?: ReactNode; como?: ElementType; className?: string; id?: string }) {
  return (
    <Tag
      id={id}
      data-tema="escuro"
      className={cx(
        "gt-cinema",
        opcoes.suave && "gt-cinema--suave",
        opcoes.animado && "gt-cinema--animado gt-anim-ambiente",
        className,
      )}
    >
      <CamadasDeCinema {...opcoes} />
      {children}
      {opcoes.animado && <ControleAmbiente />}
    </Tag>
  );
}
