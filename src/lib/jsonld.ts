/**
 * Dados estruturados (schema.org, JSON-LD). Renderizar com <JsonLd dados={...} />.
 *
 * Regras (relatório de conteúdo, 5.3):
 * - Organization em todas as páginas (o layout já põe);
 * - LocalBusiness em Sobre e Contato (nome, endereço e telefone iguais ao Perfil da Empresa no Google);
 * - SoftwareApplication nas páginas de solução/função, SEM preço e SEM aggregateRating;
 * - VideoObject (+ Clip por capítulo) em toda página que mostra um vídeo do canal;
 * - FAQPage SÓ onde as perguntas estão visíveis na página;
 * - BreadcrumbList nas páginas internas (o componente <Trilha> já põe);
 * - JobPosting uma por vaga ABERTA (tirar quando fechar).
 * Só entra dado confirmado: campo com "confirmar": true e valor null fica de fora.
 */
import contatos from "@/dados/contatos.json";
import type { Video } from "@/lib/dados";
import { NOME_SITE, URL_SITE, urlAbsoluta } from "@/lib/site";

type Objeto = Record<string, unknown>;

const ID_ORGANIZACAO = `${URL_SITE}/#organizacao`;
const LOGO = urlAbsoluta("/marca/logo-germantech-clara.png");

function telefoneInternacional(numero: string): string {
  // "554530569087" → "+55-45-3056-9087"
  const d = numero.replace(/\D/g, "");
  const ddd = d.slice(2, 4);
  const resto = d.slice(4);
  return `+55-${ddd}-${resto.slice(0, resto.length - 4)}-${resto.slice(-4)}`;
}

function setor(id: string) {
  return contatos.setores.find((s) => s.id === id);
}

function endereco(): Objeto {
  const e = contatos.empresa.endereco;
  return {
    "@type": "PostalAddress",
    streetAddress: e.logradouro,
    addressLocality: e.cidade,
    addressRegion: e.uf,
    addressCountry: e.pais,
    ...(e.cep ? { postalCode: e.cep } : {}),
  };
}

function pontosDeContato(): Objeto[] {
  const lista: Objeto[] = [];
  const comercial = setor("comercial");
  if (comercial && "telefone" in comercial && comercial.telefone) {
    lista.push({
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: telefoneInternacional(comercial.telefone.numero),
      areaServed: "BR",
      availableLanguage: ["pt-BR"],
    });
  }
  const suporte = setor("suporte");
  if (suporte && "whatsapp" in suporte && suporte.whatsapp) {
    lista.push({
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: telefoneInternacional(suporte.whatsapp.numero),
      areaServed: "BR",
      availableLanguage: ["pt-BR"],
    });
  }
  return lista;
}

export function organizacao(): Objeto {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ID_ORGANIZACAO,
    name: NOME_SITE,
    legalName: contatos.empresa.razaoSocial.valor,
    taxID: contatos.empresa.cnpj.valor,
    url: URL_SITE,
    logo: LOGO,
    foundingDate: contatos.empresa.fundacao,
    address: endereco(),
    sameAs: contatos.redes.map((r) => r.url),
    contactPoint: pontosDeContato(),
  };
}

export function siteWeb(): Objeto {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${URL_SITE}/#site`,
    name: NOME_SITE,
    url: URL_SITE,
    inLanguage: "pt-BR",
    publisher: { "@id": ID_ORGANIZACAO },
  };
}

/** LocalBusiness da sede em Toledo/PR (páginas Sobre e Contato). */
export function negocioLocal(): Objeto {
  const comercial = setor("comercial");
  const horario = comercial && "horario" in comercial ? comercial.horario : null;
  const dias = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${URL_SITE}/#sede`,
    name: NOME_SITE,
    url: URL_SITE,
    image: LOGO,
    parentOrganization: { "@id": ID_ORGANIZACAO },
    address: endereco(),
    ...(comercial && "telefone" in comercial && comercial.telefone
      ? { telephone: telefoneInternacional(comercial.telefone.numero) }
      : {}),
    ...(horario && horario.abre && horario.fecha
      ? {
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: horario.diasDaSemana.map((d) => dias[d]),
              opens: horario.abre,
              closes: horario.fecha,
            },
          ],
        }
      : {}),
  };
}

/** SoftwareApplication (sem preço, sem nota: o site não mostra preço). */
export function aplicativo(o: {
  nome?: string;
  descricao: string;
  caminho: string;
  categoria?: string;
  /** onde roda; padrão = o sistema German Tech (produto à parte diz o dele) */
  sistemas?: string;
}): Objeto {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: o.nome ?? NOME_SITE,
    description: o.descricao,
    url: urlAbsoluta(o.caminho),
    applicationCategory: o.categoria ?? "BusinessApplication",
    operatingSystem: o.sistemas ?? "Windows, Web, Android, iOS",
    inLanguage: "pt-BR",
    publisher: { "@id": ID_ORGANIZACAO },
  };
}

export function duracaoIso(segundos: number): string {
  const h = Math.floor(segundos / 3600);
  const m = Math.floor((segundos % 3600) / 60);
  const s = segundos % 60;
  return `PT${h ? `${h}H` : ""}${m ? `${m}M` : ""}${s || (!h && !m) ? `${s}S` : ""}`;
}

/** VideoObject com os capítulos como Clip ("momentos importantes" no Google). */
export function videoObjeto(v: Video, caminhoDaPagina: string): Objeto {
  const capa = v.capa ? urlAbsoluta(v.capa.webp1280) : `https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`;
  const urlYoutube = `https://www.youtube.com/watch?v=${v.id}`;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: v.tituloYoutube,
    description: v.resumo,
    thumbnailUrl: [capa],
    uploadDate: `${v.publicado}T12:00:00-03:00`,
    duration: duracaoIso(v.duracaoSegundos),
    embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`,
    contentUrl: urlYoutube,
    url: urlAbsoluta(caminhoDaPagina),
    inLanguage: "pt-BR",
    publisher: { "@id": ID_ORGANIZACAO },
    ...(v.capitulos.length
      ? {
          hasPart: v.capitulos.map((c, i) => ({
            "@type": "Clip",
            name: c.titulo,
            startOffset: c.inicio,
            endOffset: v.capitulos[i + 1]?.inicio ?? v.duracaoSegundos,
            url: `${urlYoutube}&t=${c.inicio}s`,
          })),
        }
      : {}),
  };
}

export function perguntasFrequentes(perguntas: { pergunta: string; resposta: string }[]): Objeto {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: perguntas.map((p) => ({
      "@type": "Question",
      name: p.pergunta,
      acceptedAnswer: { "@type": "Answer", text: p.resposta },
    })),
  };
}

export type ItemDaTrilha = { nome: string; caminho: string };

export function trilha(itens: ItemDaTrilha[]): Objeto {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: itens.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.nome,
      item: urlAbsoluta(it.caminho),
    })),
  };
}

export type Vaga = {
  titulo: string;
  descricaoHtml: string;
  publicadaEm: string; // AAAA-MM-DD
  validaAte?: string;
  tipo: "FULL_TIME" | "PART_TIME" | "INTERN" | "CONTRACTOR";
};

/** JobPosting de uma vaga ABERTA, na sede de Toledo/PR. */
export function vaga(v: Vaga): Objeto {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: v.titulo,
    description: v.descricaoHtml,
    datePosted: v.publicadaEm,
    ...(v.validaAte ? { validThrough: v.validaAte } : {}),
    employmentType: v.tipo,
    hiringOrganization: { "@type": "Organization", name: NOME_SITE, sameAs: `${URL_SITE}/`, logo: LOGO },
    jobLocation: { "@type": "Place", address: endereco() },
  };
}
