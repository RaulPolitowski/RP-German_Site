/**
 * PÁGINA DE UM VÍDEO (/videos/<slug>) — uma por vídeo publicado de videos.json.
 * Player leve com capítulos clicáveis, resumo, as páginas do site onde o vídeo
 * aparece e o VideoObject com os capítulos como Clip ("momentos importantes").
 * Falta (frente de conteúdo/mídia): a transcrição tirada dos roteiros.
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CabecaDePagina } from "@/components/blocos/CabecaDePagina";
import { Fecho } from "@/components/blocos/Fecho";
import { Lacuna } from "@/components/blocos/Lacuna";
import { JsonLd } from "@/components/seo/JsonLd";
import { Secao } from "@/components/marca/Secao";
import { Chip } from "@/components/marca/pecas";
import { VideoComCapitulos } from "@/components/marca/VideoComCapitulos";
import { rotas, videoPorSlug, videosPublicados } from "@/lib/dados";
import { videoObjeto } from "@/lib/jsonld";
import { metadadosDaPagina } from "@/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return videosPublicados.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const v = videoPorSlug(slug);
  if (!v) return {};
  return metadadosDaPagina({
    caminho: `/videos/${v.slug}`,
    titulo: `${v.titulo} (vídeo, ${v.duracao})`,
    descricao: v.resumo,
    tipo: "video.other",
  });
}

export default async function PaginaDoVideo({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const v = videoPorSlug(slug);
  if (!v) notFound();
  const caminho = `/videos/${v.slug}`;
  const paginas = rotas.filter((r) => (v.paginas as string[]).includes(r.caminho));
  return (
    <>
      <JsonLd dados={videoObjeto(v, caminho)} />
      <CabecaDePagina
        trilha={[
          { nome: "Vídeos", caminho: "/videos" },
          { nome: v.titulo, caminho },
        ]}
        rotulo={`Vídeo // ${v.duracao}`}
        titulo={v.titulo}
        linhaFina={v.resumo}
      />

      <Secao nome="video" rotuladaPor="t-video">
        <h2 id="t-video" className="sr-only">
          Assista
        </h2>
        <VideoComCapitulos id={v.id} titulo={v.titulo} duracao={v.duracao} capitulos={v.capitulos} capa={v.capa} prioridade />
      </Secao>

      {paginas.length > 0 && (
        <Secao nome="onde-aparece" fundo="papel" espaco="compacta" rotuladaPor="t-onde">
          <h2 id="t-onde" className="gt-rotulo" style={{ marginBottom: 14 }}>
            Saiba mais
          </h2>
          <ul className="gt-acoes" style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {paginas.map((p) => (
              <li key={p.caminho}>
                <Chip href={p.caminho} pequeno>
                  {p.nome}
                </Chip>
              </li>
            ))}
          </ul>
        </Secao>
      )}

      <Secao nome="transcricao" rotuladaPor="t-transcricao">
        <h2 id="t-transcricao" className="sr-only">
          O que o vídeo diz
        </h2>
        <Lacuna nome="transcricao" oQue="'Ler o que o vídeo diz': a transcrição tirada dos roteiros (texto exato, não a legenda automática), recolhida num <details>." />
      </Secao>

      <Fecho publico={v.publico === "cliente" ? "dois" : "novos"} origem={`Vídeo ${v.titulo} · Fecho`} />
    </>
  );
}
