/**
 * TODO caminho que leva ao WhatsApp passa por aqui.
 *
 * A mensagem já chega à consultora dizendo DE ONDE a pessoa veio (a página ou
 * a seção) e O QUE ela quer. Assim o comercial sabe medir de onde vêm os
 * pedidos de demonstração (indicador do plano: 100% dos links com origem).
 * Os parâmetros utm_* da URL (Reels, anúncios) são acrescentados no clique por
 * <RastreioDeOrigem>, no navegador.
 *
 * Regra de texto: o botão de falar com o comercial é CONTATO, nunca o produto
 * "WhatsApp" (o produto é sempre "Automação de WhatsApp").
 */
import contatos from "@/dados/contatos.json";

type IdSetor = "comercial" | "suporte" | "financeiro" | "qualidade";

function numeroDoSetor(id: IdSetor): string {
  const s = contatos.setores.find((x) => x.id === id);
  const numero = s && "whatsapp" in s ? s.whatsapp?.numero : undefined;
  if (!numero) throw new Error(`o setor ${id} não tem WhatsApp em contatos.json`);
  return numero;
}

export const WHATSAPP_COMERCIAL = numeroDoSetor("comercial");

/** Linhas extras: texto solto ou pares "Chave: valor" (ex.: respostas do configurador). */
export type Extra = string | Record<string, string | string[] | undefined>;

function linhasExtras(extra?: Extra): string[] {
  if (!extra) return [];
  if (typeof extra === "string") return [extra];
  return Object.entries(extra)
    .filter(([, v]) => v !== undefined && v !== "" && !(Array.isArray(v) && v.length === 0))
    .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`);
}

/** O texto que vai na conversa (exportado para teste e para o configurador). */
export function mensagemComercial(origem: string, assunto: string, extra?: Extra): string {
  return [`Olá! Vim pelo site da German Tech (${origem}).`, assunto, ...linhasExtras(extra)].join("\n");
}

/**
 * Link do WhatsApp do COMERCIAL com a origem na mensagem.
 * @param origem  onde a pessoa estava: "Restaurantes e bares", "Home · Abertura", "Instagram (links)"
 * @param assunto o que ela quer, em primeira pessoa: "Quero ver o sistema funcionando no meu restaurante."
 * @param extra   linhas a mais (respostas do configurador, campanha…)
 */
export function linkComercial(origem: string, assunto: string, extra?: Extra): string {
  return `https://wa.me/${WHATSAPP_COMERCIAL}?text=${encodeURIComponent(mensagemComercial(origem, assunto, extra))}`;
}

/** Link do WhatsApp de outro setor (suporte, financeiro, qualidade), também com a origem. */
export function linkSetor(id: IdSetor, origem: string, assunto: string): string {
  return `https://wa.me/${numeroDoSetor(id)}?text=${encodeURIComponent(mensagemComercial(origem, assunto))}`;
}

/** Assuntos padrão (para não nascerem 13 textos diferentes de novo). */
export const ASSUNTOS = {
  demonstracao: "Quero solicitar uma demonstração.",
  proposta: "Quero a proposta do meu pacote.",
  ativarFuncao: "Já sou cliente e quero ativar uma função nova.",
  duvida: "Tenho uma dúvida sobre o sistema.",
} as const;
