/**
 * Peças da marca (guia "German Tech — Identidade Visual", grupo Peças), em
 * escala de tela. Sem estado: servem em componente de servidor e de cliente.
 *
 *   <Chip icone="estoque">Estoque</Chip>               nome de módulo, função ou pacote
 *   <CartaoVidro rotulo="PREMIUM">…</CartaoVidro>      painel/lista sobre o fundo de cinema
 *   <CartaoClaro rotulo="Vendas do dia" valor="R$ 1.038,66" />   UM número por cartão
 *   <SeloGanho>Financeiro em dia</SeloGanho>           UM por seção, ao lado da prova
 *   <CartaoDor>Caixa furado?</CartaoDor>               a dor do dono, que depois vira solução
 *   <TituloCena rotulo="…">Tudo num <Ganho>sistema só</Ganho></TituloCena>
 *   <Rotulo>German Tech // sistema de gestão</Rotulo>
 */
import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { Icone, type NomeIcone } from "./Icone";
import { cx } from "@/lib/cx";

/* ---------------- Chip ---------------- */
export type PropsChip = {
  children: ReactNode;
  icone?: NomeIcone;
  /** número à esquerda (ex.: ordem do pacote) */
  numero?: number | string;
  pequeno?: boolean;
  /** inativo (mapa do sistema antes de acender) */
  apagado?: boolean;
  href?: string;
  className?: string;
};

export function classesDoChip(o: { pequeno?: boolean; apagado?: boolean; semIcone?: boolean; className?: string }) {
  return cx("gt-chip", o.pequeno && "gt-chip--pequeno", o.apagado && "gt-chip--apagado", o.semIcone && "gt-chip--sem-icone", o.className);
}

/** Etiqueta com o gradiente principal. Texto curto, sem pontuação no fim; nunca verde nem vermelho. */
export function Chip({ children, icone, numero, pequeno, apagado, href, className }: PropsChip) {
  const classes = classesDoChip({ pequeno, apagado, semIcone: !icone && numero === undefined, className });
  const conteudo = (
    <>
      {numero !== undefined && <span className="gt-chip__num" aria-hidden="true">{numero}</span>}
      {icone && <Icone nome={icone} />}
      {children}
    </>
  );
  return href ? (
    <a href={href} className={classes}>{conteudo}</a>
  ) : (
    <span className={classes}>{conteudo}</span>
  );
}

/* ---------------- Cartão de vidro ---------------- */
export function CartaoVidro({
  children,
  rotulo,
  como: Tag = "div",
  className,
  ...resto
}: { children: ReactNode; rotulo?: ReactNode; como?: ElementType; className?: string } & HTMLAttributes<HTMLElement>) {
  return (
    <Tag className={cx("gt-vidro", className)} data-tema="escuro" {...resto}>
      {rotulo && <span className="gt-rotulo gt-vidro__rotulo">{rotulo}</span>}
      {children}
    </Tag>
  );
}

/* ---------------- Cartão claro (números) ---------------- */
export function CartaoClaro({
  rotulo,
  valor,
  icone,
  nota,
  como: Tag = "div",
  className,
}: {
  rotulo: ReactNode;
  valor: ReactNode;
  icone?: NomeIcone;
  /** linha de apoio; para número de painel: "exemplo do painel de demonstração" */
  nota?: ReactNode;
  como?: ElementType;
  className?: string;
}) {
  return (
    <Tag className={cx("gt-cartao-claro", className)}>
      <span className="gt-cartao-claro__rotulo">
        {icone && <Icone nome={icone} />}
        {rotulo}
      </span>
      <strong className="gt-cartao-claro__valor">{valor}</strong>
      {nota && <p className="gt-cartao-claro__nota">{nota}</p>}
    </Tag>
  );
}

/* ---------------- Selo de ganho ---------------- */
/** Pílula verde "VOCÊ GANHA" + o benefício. É o ÚNICO verde como superfície. Um por seção. */
export function SeloGanho({ children, rotulo = "Você ganha", className }: { children: ReactNode; rotulo?: string; className?: string }) {
  return (
    <span className={cx("gt-selo-ganho", className)}>
      <span className="gt-selo-ganho__seta">
        <Icone nome="seta-cima" />
      </span>
      <span>
        <span className="gt-selo-ganho__rotulo">{rotulo}</span>
        {children}
      </span>
    </span>
  );
}

/* ---------------- Cartão de dor ---------------- */
/** A pergunta da dor do dono ("Caixa furado?"). Só na abertura ou no "antes". Vermelho só aqui. */
export function CartaoDor({ children, como: Tag = "p", className }: { children: ReactNode; como?: ElementType; className?: string }) {
  return (
    <Tag className={cx("gt-dor", className)}>
      <Icone nome="alerta" />
      {children}
    </Tag>
  );
}

/* ---------------- Rótulo ---------------- */
/** JetBrains Mono 600, caixa alta: HUD, legenda de dado, cabeçalho de cartão. Texto curto; "//" separa duas partes. */
export function Rotulo({ children, como: Tag = "span", className, id }: { children: ReactNode; como?: ElementType; className?: string; id?: string }) {
  return (
    <Tag className={cx("gt-rotulo", className)} id={id}>
      {children}
    </Tag>
  );
}

/* ---------------- Título de cena ---------------- */
/** A palavra do GANHO dentro de um título (fica verde). Só uma por título. */
export function Ganho({ children }: { children: ReactNode }) {
  return <b className="gt-ganho">{children}</b>;
}

const TAMANHO_PADRAO = { 1: "pagina", 2: "secao", 3: "sub", 4: "sub" } as const;

export function TituloCena({
  children,
  nivel = 2,
  tamanho,
  rotulo,
  linhaFina,
  centro,
  id,
  className,
}: {
  /** o título; envolva a palavra do ganho em <Ganho> */
  children: ReactNode;
  /** nível do heading (1 = h1). Uma página tem UM h1. */
  nivel?: 1 | 2 | 3 | 4;
  /** "display" só no h1 da home */
  tamanho?: "display" | "pagina" | "secao" | "sub";
  rotulo?: ReactNode;
  linhaFina?: ReactNode;
  centro?: boolean;
  id?: string;
  className?: string;
}) {
  const H = `h${nivel}` as ElementType;
  const t = tamanho ?? TAMANHO_PADRAO[nivel];
  return (
    <div className={cx("gt-titulo-cena", centro && "gt-titulo-cena--centro", className)}>
      {rotulo && <span className="gt-rotulo">{rotulo}</span>}
      <H id={id} className={cx("gt-titulo", `gt-titulo--${t}`)}>
        {children}
      </H>
      {linhaFina && <p className="gt-titulo-cena__linha-fina">{linhaFina}</p>}
    </div>
  );
}
