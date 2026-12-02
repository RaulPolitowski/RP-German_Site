/**
 * Configuração do site. Tudo o que muda por ambiente vem de variável de
 * ambiente NO BUILD (export estático: não há servidor para ler depois).
 *
 * NEXT_PUBLIC_SITE_URL — forma oficial do domínio, usada em canonical, Open
 * Graph, sitemap e JSON-LD. Hoje o nginx redireciona www → sem www, então o
 * padrão é SEM www. Se a decisão mudar, troque aqui (ou na variável) e no nginx
 * ao mesmo tempo: os dois precisam bater.
 */
export const URL_SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://germantech.com.br").replace(/\/+$/, "");

export const NOME_SITE = "German Tech";
export const DESCRICAO_PADRAO =
  "Sistema de gestão para loja, restaurante, delivery, quem vende na internet e prestador de serviço: caixa, nota fiscal, estoque e financeiro num sistema só, com equipe própria que configura, treina e atende.";

/** Imagem de compartilhamento padrão (gerada por scripts/gerar-imagens-da-marca.mjs). */
export const IMAGEM_OG_PADRAO = {
  url: "/og/padrao.jpg",
  width: 1200,
  height: 630,
  alt: "German Tech — tudo num sistema só. Sistema de gestão desde 2010.",
};

/** Monta a URL absoluta de um caminho do site ("/planos" → "https://…/planos"). */
export function urlAbsoluta(caminho: string): string {
  if (/^https?:\/\//.test(caminho)) return caminho;
  // a raiz sai SEM barra, igual ao canonical que o Next escreve (trailingSlash: false)
  if (caminho === "/" || caminho === "") return URL_SITE;
  return `${URL_SITE}${caminho.startsWith("/") ? "" : "/"}${caminho}`;
}

/** Ano do build (o export é estático: o rodapé mostra o ano em que foi gerado). */
export const ANO_DO_BUILD = new Date().getFullYear();
