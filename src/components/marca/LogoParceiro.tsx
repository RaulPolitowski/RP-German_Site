/**
 * Logo OFICIAL de um parceiro (iFood, marketplaces, Stone, bancos, WhatsApp) numa
 * plaquinha branca: as logos são feitas para fundo branco e assim valem nos dois
 * temas. Os arquivos ficam em public/marca/parceiros/ e a lista em
 * src/dados/logos-parceiros.json (fonte e regras de uso de cada uma).
 *
 * Tamanho por ÁREA, não por altura: uma logo larga (Mercado Livre) e uma quadrada
 * (WhatsApp) ficam com o mesmo peso visual dentro da mesma placa.
 *
 * Regra de marca: nunca recolorir, esticar ou cortar a logo; ela só indica com
 * o que o German Tech se integra (sem parceiro animando ou "endossando").
 */
import type { CSSProperties } from "react";
import { cx } from "@/lib/cx";
import { Icone, type NomeIcone } from "./Icone";
import logos from "@/dados/logos-parceiros.json";

type DadosDaLogo = { nome: string; arquivo: string; proporcao: number };
const LOGOS = logos.logos as Record<string, DadosDaLogo>;

export type IdDoParceiro = keyof typeof logos.logos;

export const TAMANHOS_DA_PLACA = {
  /** dentro do texto (tabela, lista do hub) */
  mini: { largura: 64, altura: 22, area: 900 },
  /** grade de bancos, hub */
  pequena: { largura: 96, altura: 34, area: 1900 },
  /** três lado a lado num cartão estreito (marketplaces) */
  trio: { largura: 74, altura: 30, area: 1400 },
  /** topo do cartão */
  media: { largura: 132, altura: 46, area: 3300 },
  /** ícone de rede (YouTube, Instagram): placa quadrada com o espaço livre que as marcas pedem */
  quadrada: { largura: 48, altura: 48, area: 2304 },
} as const;

/** largura × altura da logo para caber na placa com o mesmo peso visual das outras */
export function medidaDaLogo(proporcao: number, t: { largura: number; altura: number; area: number }) {
  let altura = Math.min(t.altura, Math.sqrt(t.area / proporcao));
  let largura = altura * proporcao;
  if (largura > t.largura) {
    largura = t.largura;
    altura = largura / proporcao;
  }
  return { largura: Math.round(largura), altura: Math.round(altura) };
}

export function LogoParceiro({
  id,
  tamanho = "media",
  decorativa,
  className,
}: {
  id: IdDoParceiro;
  tamanho?: keyof typeof TAMANHOS_DA_PLACA;
  /** o nome já está escrito ao lado: a logo não repete para o leitor de tela */
  decorativa?: boolean;
  className?: string;
}) {
  const l = LOGOS[id];
  if (!l) return null;
  const t = TAMANHOS_DA_PLACA[tamanho];
  const m = medidaDaLogo(l.proporcao, t);
  return (
    <span
      className={cx("gt-logo-parceiro", `gt-logo-parceiro--${tamanho}`, className)}
      style={{ "--placa-l": `${t.largura}px`, "--placa-a": `${t.altura}px` } as CSSProperties}
      title={decorativa ? undefined : l.nome}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={l.arquivo} alt={decorativa ? "" : l.nome} width={m.largura} height={m.altura} loading="lazy" decoding="async" />
    </span>
  );
}

/**
 * PLACA DA CASA: um produto da própria German Tech (ex.: Catálogo on-line) no
 * mesmo formato das logos de parceiro (placa branca, mesma altura), para não
 * destoar ao lado delas. Ícone + nome nas cores da marca.
 */
export function PlacaDaCasa({
  icone,
  texto,
  tamanho = "pequena",
  className,
}: {
  icone: NomeIcone;
  texto: string;
  tamanho?: keyof typeof TAMANHOS_DA_PLACA;
  className?: string;
}) {
  const t = TAMANHOS_DA_PLACA[tamanho];
  return (
    <span className={cx("gt-logo-parceiro", `gt-logo-parceiro--${tamanho}`, "gt-placa-da-casa", className)} style={{ "--placa-a": `${t.altura}px` } as CSSProperties}>
      <span className="gt-placa-da-casa__icone" aria-hidden="true">
        <Icone nome={icone} />
      </span>
      {texto}
    </span>
  );
}
