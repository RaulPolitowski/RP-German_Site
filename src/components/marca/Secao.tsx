import type { ElementType, ReactNode } from "react";
import { CamadasDeCinema, type OpcoesCinema } from "./FundoCinema";
import { cx } from "@/lib/cx";

export type PropsSecao = {
  children: ReactNode;
  /** âncora (#id) e nome técnico da seção */
  id?: string;
  /** nome da seção para quem monta a página (vira data-secao) — ex.: "abertura", "faixa-de-prova" */
  nome?: string;
  /** escuro é o padrão; claro é faixa de respiro (abertura e fecho ficam no escuro) */
  tema?: "escuro" | "claro";
  /** base (padrão), papel (faixa alternada), cartão, ou cinema (fundo de cinema em CSS, sempre escuro) */
  fundo?: "base" | "papel" | "cartao" | "cinema";
  opcoesCinema?: OpcoesCinema;
  /** largura do conteúdo: normal (1200 px), larga (1360 px) ou total (sem contêiner) */
  largura?: "normal" | "larga" | "total";
  /** menos respiro vertical; "colada" = sem respiro */
  espaco?: "normal" | "compacta" | "colada";
  /** id do título da seção (aria-labelledby) */
  rotuladaPor?: string;
  como?: ElementType;
  className?: string;
};

/**
 * Bloco de página. Toda seção do site é uma <Secao>: ela põe o tema (escuro ou
 * claro), o fundo, o respiro vertical e o contêiner centralizado.
 *
 *   <Secao nome="dores" tema="claro" fundo="papel" rotuladaPor="t-dores">
 *     <TituloCena id="t-dores">…</TituloCena>
 *   </Secao>
 */
export function Secao({
  children,
  id,
  nome,
  tema = "escuro",
  fundo = "base",
  opcoesCinema,
  largura = "normal",
  espaco = "normal",
  rotuladaPor,
  como: Tag = "section",
  className,
}: PropsSecao) {
  const cinema = fundo === "cinema";
  const temaFinal = cinema ? "escuro" : tema;
  return (
    <Tag
      id={id}
      data-secao={nome}
      data-tema={temaFinal}
      data-fundo={fundo}
      aria-labelledby={rotuladaPor}
      className={cx(
        "gt-secao",
        cinema && "gt-cinema",
        cinema && opcoesCinema?.suave && "gt-cinema--suave",
        espaco === "compacta" && "gt-secao--compacta",
        espaco === "colada" && "gt-secao--colada",
        className,
      )}
    >
      {cinema && <CamadasDeCinema {...opcoesCinema} />}
      {largura === "total" ? children : <div className={cx("gt-conteudo", largura === "larga" && "gt-conteudo--largo")}>{children}</div>}
    </Tag>
  );
}
