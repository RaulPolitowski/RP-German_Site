/**
 * Acesso tipado aos arquivos de src/dados/. As páginas NUNCA escrevem número,
 * telefone, vídeo ou pacote à mão: leem daqui, para que uma correção num JSON
 * valha para o site inteiro (e para o JSON-LD).
 */
import contatosJson from "@/dados/contatos.json";
import integracoesJson from "@/dados/integracoes.json";
import mapaJson from "@/dados/mapa-do-sistema.json";
import numerosJson from "@/dados/numeros.json";
import pacotesJson from "@/dados/pacotes.json";
import rotasJson from "@/dados/rotas.json";
import segmentosJson from "@/dados/segmentos.json";
import videosJson from "@/dados/videos.json";
import faqJson from "@/dados/faq.json";

export type Video = (typeof videosJson.videos)[number];
export type Capitulo = Video["capitulos"][number];
export type CategoriaVideo = (typeof videosJson.categorias)[number];
export type Rota = (typeof rotasJson.rotas)[number];
export type Setor = (typeof contatosJson.setores)[number];
export type Segmento = (typeof segmentosJson.segmentos)[number];
export type Integracao = (typeof integracoesJson.integracoes)[number];
export type Pacote = (typeof pacotesJson.pacotes)[number];
export type ModuloMapa = (typeof mapaJson.modulos)[number];
export type Numero = (typeof numerosJson.numeros)[number];

/* ---------- vídeos ---------- */
export const categoriasDeVideo: CategoriaVideo[] = videosJson.categorias;
export const todosOsVideos: Video[] = videosJson.videos;
export const videosPublicados: Video[] = videosJson.videos.filter((v) => v.publicar);

export function videoPorId(id: string): Video {
  const v = todosOsVideos.find((x) => x.id === id);
  if (!v) throw new Error(`vídeo ${id} não está em src/dados/videos.json`);
  return v;
}
export function videoPorSlug(slug: string): Video | undefined {
  return videosPublicados.find((x) => x.slug === slug);
}
/** Vídeos que aparecem numa rota da fase 1 (campo "paginas" do videos.json). */
export function videosDaPagina(caminho: string): Video[] {
  return videosPublicados.filter((v) => (v.paginas as string[]).includes(caminho));
}

/* ---------- rotas ---------- */
export const rotas: Rota[] = rotasJson.rotas;
export function rota(caminho: string): Rota {
  const r = rotas.find((x) => x.caminho === caminho);
  if (!r) throw new Error(`a rota ${caminho} não está em src/dados/rotas.json`);
  return r;
}

/* ---------- contatos ---------- */
export const contatos = contatosJson;
export function setor(id: "comercial" | "suporte" | "financeiro" | "qualidade" | "rh"): Setor {
  const s = contatosJson.setores.find((x) => x.id === id);
  if (!s) throw new Error(`setor ${id} não está em contatos.json`);
  return s;
}
export const redes = contatosJson.redes;

/* ---------- números (só os publicados) ---------- */
export const numerosPublicados: Numero[] = numerosJson.numeros.filter((n) => n.publicar);

/* ---------- pacotes, segmentos, integrações, mapa, FAQ ---------- */
export const pacotes: Pacote[] = pacotesJson.pacotes;
export const frasesDeValor: string[] = pacotesJson.frasesDeValor;
export const segmentos: Segmento[] = segmentosJson.segmentos;
export const segmentosPublicados: Segmento[] = segmentosJson.segmentos.filter((s) => s.publicar);
export const integracoesPublicadas: Integracao[] = integracoesJson.integracoes.filter((i) => i.publicar);
export const mapaDoSistema = mapaJson;
export const faq = faqJson;
