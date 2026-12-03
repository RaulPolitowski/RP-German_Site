/**
 * PÁGINA DE UM VÍDEO (/videos/<slug>) — uma por vídeo publicado (videos.json,
 * publicar: true). Modelo: C:\temp\site-2027\conteudo\videos.md (parte B).
 *
 * Abertura com o player leve (YouTube só no clique) e os capítulos clicáveis;
 * a dor e o ganho, "o que você vê", para quem é e as páginas ligadas; a
 * transcrição inteira em HTML, por capítulo (src/dados/transcricoes/<slug>.md);
 * vídeos relacionados; o fecho. VideoObject com um Clip por capítulo.
 * O vídeo do upgrade fala com quem JÁ é cliente: fica fora do Google e fecha
 * com "Chamar a equipe".
 */
import { AdiadoAteRolar } from "@/components/videos/AdiadoAteRolar";
import "@/components/videos/videos.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fecho } from "@/components/blocos/Fecho";
import { Trilha } from "@/components/blocos/Trilha";
import { Botao } from "@/components/marca/Botao";
import { Icone } from "@/components/marca/Icone";
import { Secao } from "@/components/marca/Secao";
import { CartaoDor, CartaoVidro, Ganho, TituloCena } from "@/components/marca/pecas";
import { JsonLd } from "@/components/seo/JsonLd";
import { CartaoDaBiblioteca } from "@/components/videos/CartaoDaBiblioteca";
import { FechoDoCliente } from "@/components/videos/FechoDoCliente";
import { PalcoDeVideo } from "@/components/videos/PalcoDeVideo";
import { Transcricao } from "@/components/videos/Transcricao";
import { capitulosVisiveis, indexavel, nomeDoFiltro, notaDoVideo, relacionados, videoDoSite, videosDoSite } from "@/components/videos/catalogo";
import { transcricaoDoVideo } from "@/components/videos/transcricoes";
import { linkComercial } from "@/lib/comercial";
import { videoObjeto } from "@/lib/jsonld";
import { metadadosDaPagina } from "@/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return videosDoSite.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const v = videoDoSite(slug);
  if (!v) return {};
  return metadadosDaPagina({
    caminho: `/videos/${v.slug}`,
    titulo: v.ed.tituloSeo,
    descricao: v.ed.descricaoSeo,
    tipo: "video.other",
    indexar: indexavel(v.slug),
    imagem: { url: `/og/videos/${v.slug}.jpg`, width: 1200, height: 630, alt: `${v.titulo}: vídeo do sistema German Tech` },
  });
}

export default async function PaginaDoVideo({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const v = videoDoSite(slug);
  if (!v) notFound();
  const caminho = `/videos/${v.slug}`;
  const ed = v.ed;
  const capitulos = capitulosVisiveis(v);
  const trechos = transcricaoDoVideo(v.slug, ed.capituloMinimo ?? 0);
  const cliente = ed.publico === "cliente";
  const origem = `Vídeo ${v.titulo}`;
  const [antes, ganho, depois] = ed.titulo;

  return (
    <>
      <JsonLd dados={videoObjeto({ ...v, capitulos }, caminho)} />

      <Secao nome="abertura" fundo="cinema" opcoesCinema={{ grade: true, suave: true }} espaco="colada" rotuladaPor="titulo-pagina">
        <div className="gt-pv-abertura">
          <Trilha
            itens={[
              { nome: "Vídeos", caminho: "/videos" },
              { nome: v.titulo, caminho },
            ]}
          />
          <div className="gt-pv-cabeca">
            <TituloCena nivel={1} id="titulo-pagina" rotulo={`Vídeo // ${nomeDoFiltro(ed.filtros[0])}`} linhaFina={ed.texto}>
              {v.titulo}
              <span className="gt-pv-duracao">
                <span className="sr-only">, vídeo de </span>
                {v.duracao}
              </span>
            </TituloCena>
          </div>
          <PalcoDeVideo id={v.id} titulo={v.titulo} duracao={v.duracao} capa={v.capa} capitulos={capitulos} inicio={ed.inicio ?? 0} prioridade />
          <p className="gt-palco-aviso">
            <span>
              <Icone nome="youtube" />O vídeo é do YouTube e só carrega quando você toca no play.
            </span>
            <a href={`https://www.youtube.com/watch?v=${v.id}${ed.inicio ? `&t=${ed.inicio}s` : ""}`} target="_blank" rel="noopener">
              Assistir no YouTube<span className="sr-only"> (abre em nova aba)</span>
            </a>
          </p>
        </div>
      </Secao>

      <Secao nome="o-que-voce-ve" tema="claro" fundo="papel" rotuladaPor="t-ganho" className="gt-adiado">
        <div className="gt-pv-dor">
          <div className="gt-pv-dor__texto">
            <CartaoDor>{ed.pergunta}</CartaoDor>
            <TituloCena id="t-ganho" rotulo="O que o vídeo mostra">
              {antes} <Ganho>{ganho}</Ganho>
              {depois ?? ""}
            </TituloCena>
            <h3 className="gt-pv-subtitulo">O que você vê</h3>
            <ul className="gt-pv-lista">
              {ed.oQueVoceVe.map((item) => (
                <li key={item}>
                  <span className="gt-pv-lista__check" aria-hidden="true">
                    <Icone nome="check" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="gt-pv-lado">
            <CartaoVidro rotulo="Para quem é" style={{ display: "grid", gap: 18 }}>
              <p className="gt-pv-lado__para-quem">{ed.paraQuem}</p>
              <div className="gt-acoes">
                <AdiadoAteRolar />
      {cliente ? (
                  <Botao
                    href={linkComercial(`${origem} · Upgrade`, "Já sou cliente e quero fazer o upgrade para o Completo.")}
                    externo
                    icone="whatsapp"
                    data-contato="comercial"
                    data-origem={`${origem} · Upgrade`}
                    bloco
                  >
                    Quero fazer o upgrade
                  </Botao>
                ) : (
                  <Botao href="/demonstracao" bloco>
                    Solicite sua demonstração
                  </Botao>
                )}
              </div>
              <ul className="gt-pv-links" aria-label="Páginas sobre este assunto">
                {ed.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href}>
                      {l.rotulo}
                      <Icone nome="seta" />
                    </a>
                  </li>
                ))}
                <li>
                  <a href="/videos">
                    Ver todos os vídeos
                    <Icone nome="seta" />
                  </a>
                </li>
              </ul>
            </CartaoVidro>
          </div>
        </div>
      </Secao>

      <Secao nome="transcricao" rotuladaPor="t-transcricao" className="gt-adiado">
        <div className="gt-secao__cabeca" style={{ marginBottom: 24 }}>
          <TituloCena id="t-transcricao" rotulo="Transcrição" linhaFina="O texto do vídeo, do jeito que ele é falado, com o capítulo de cada parte.">
            O que o vídeo diz
          </TituloCena>
        </div>
        <Transcricao id={v.id} titulo={v.titulo} trechos={trechos} />
        <p className="gt-pv-nota">{notaDoVideo(v)}</p>
      </Secao>

      <Secao nome="relacionados" fundo="cartao" rotuladaPor="t-relacionados" className="gt-adiado">
        <div className="gt-secao__cabeca" style={{ marginBottom: 28 }}>
          <TituloCena id="t-relacionados" rotulo="Continue assistindo">
            Veja também
          </TituloCena>
        </div>
        <ul className="gt-pv-relacionados">
          {relacionados(v).map((r) => (
            <li key={r.slug}>
              <CartaoDaBiblioteca video={r} semPrevia />
            </li>
          ))}
        </ul>
      </Secao>

      {cliente ? (
        <FechoDoCliente origem={`${origem} · Fecho`} assunto="Já sou cliente e quero fazer o upgrade para o Completo." />
      ) : (
        <Fecho publico="dois" origem={`${origem} · Fecho`} />
      )}
    </>
  );
}
