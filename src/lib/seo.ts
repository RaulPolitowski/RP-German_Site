/**
 * Metadata de página (title, description, canonical, Open Graph, Twitter, robots).
 *
 * Uso numa página (src/app/.../page.tsx):
 *   export const metadata = metadadosDaRota("/planos");
 * O título e a descrição vêm de src/dados/rotas.json. O layout acrescenta
 * " | German Tech" ao título (exceto quando tituloAbsoluto = true).
 * O canonical sai na forma oficial do domínio (URL_SITE, ver src/lib/site.ts).
 */
import type { Metadata } from "next";
import { rota } from "@/lib/dados";
import { IMAGEM_OG_PADRAO, NOME_SITE, urlAbsoluta } from "@/lib/site";

export type OpcoesDaPagina = {
  caminho: string;
  titulo: string;
  descricao: string;
  /** false = noindex (página de campanha, links, guia) */
  indexar?: boolean;
  /** true = não acrescenta " | German Tech" */
  tituloAbsoluto?: boolean;
  /** imagem de compartilhamento própria (1200×630); padrão: /og/padrao.png */
  imagem?: { url: string; width: number; height: number; alt: string };
  tipo?: "website" | "article" | "video.other";
};

export function metadadosDaPagina(o: OpcoesDaPagina): Metadata {
  const indexar = o.indexar ?? true;
  const imagem = o.imagem ?? IMAGEM_OG_PADRAO;
  const tituloCompleto = o.tituloAbsoluto ? o.titulo : `${o.titulo} | ${NOME_SITE}`;
  return {
    title: o.tituloAbsoluto ? { absolute: o.titulo } : o.titulo,
    description: o.descricao,
    alternates: { canonical: urlAbsoluta(o.caminho) },
    robots: indexar ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      type: o.tipo ?? "website",
      locale: "pt_BR",
      siteName: NOME_SITE,
      url: urlAbsoluta(o.caminho),
      title: tituloCompleto,
      description: o.descricao,
      images: [{ ...imagem, url: urlAbsoluta(imagem.url) }],
    },
    twitter: {
      card: "summary_large_image",
      title: tituloCompleto,
      description: o.descricao,
      images: [urlAbsoluta(imagem.url)],
    },
  };
}

/** Atalho: metadata de uma rota registrada em rotas.json. */
export function metadadosDaRota(caminho: string, extra?: Partial<OpcoesDaPagina>): Metadata {
  const r = rota(caminho);
  return metadadosDaPagina({
    caminho,
    titulo: r.titulo,
    descricao: r.descricao,
    indexar: r.indexar,
    tituloAbsoluto: "tituloAbsoluto" in r ? Boolean(r.tituloAbsoluto) : false,
    ...extra,
  });
}
