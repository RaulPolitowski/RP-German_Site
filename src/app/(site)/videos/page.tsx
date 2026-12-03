/**
 * VÍDEOS (/videos) — a biblioteca: a demonstração completa em destaque, com os
 * capítulos clicáveis; a grade dos vídeos publicados (videos.json, publicar:
 * true) com filtro por assunto e busca; a faixa dos Reels; o fecho de dois
 * públicos. Nada de vídeo antes do clique: capas AVIF, prévias mudas de 4 s só
 * no hover (mouse), YouTube só quando a pessoa toca no play.
 * Texto: C:\temp\site-2027\conteudo\videos.md (parte A). Texto de cada vídeo:
 * src/components/videos/catalogo.ts.
 */
import { AdiadoAteRolar } from "@/components/videos/AdiadoAteRolar";
import "@/components/videos/videos.css";
import { Fecho } from "@/components/blocos/Fecho";
import { Trilha } from "@/components/blocos/Trilha";
import { Botao } from "@/components/marca/Botao";
import { Icone } from "@/components/marca/Icone";
import { Secao } from "@/components/marca/Secao";
import { Ganho, TituloCena } from "@/components/marca/pecas";
import { JsonLd } from "@/components/seo/JsonLd";
import { BotaoDeTrecho } from "@/components/videos/BotaoDeTrecho";
import { CartaoDaBiblioteca } from "@/components/videos/CartaoDaBiblioteca";
import { FaixaDeReels, type ItemDaFaixa } from "@/components/videos/FaixaDeReels";
import { FiltroDaBiblioteca, type ChipDeFiltro } from "@/components/videos/FiltroDaBiblioteca";
import { PalcoDeVideo } from "@/components/videos/PalcoDeVideo";
import { FILTROS, capitulosVisiveis, indexavel, nomeDoFiltro, videoDoSite, videosDoSite, type VideoDoSite } from "@/components/videos/catalogo";
import { normalizarBusca, semQuebraNoHifen } from "@/components/videos/texto";
import { redes, rota } from "@/lib/dados";
import { videoObjeto } from "@/lib/jsonld";
import { metadadosDaRota } from "@/lib/seo";
import { ConviteRedes } from "@/components/blocos/ConviteRedes";
import { urlAbsoluta } from "@/lib/site";

const CAMINHO = "/videos";
export const metadata = metadadosDaRota(CAMINHO, {
  imagem: { url: "/og/videos.jpg", width: 1200, height: 630, alt: "Vídeos do sistema German Tech: veja cada função funcionando" },
});

/** Texto que a busca procura em cada cartão (sem acento, minúsculo). */
function textoDaBusca(v: VideoDoSite): string {
  return normalizarBusca(
    [v.titulo, v.ed.linha, v.resumo, v.ed.filtros.map(nomeDoFiltro).join(" "), capitulosVisiveis(v).map((c) => c.titulo).join(" "), v.ed.palavras ?? ""].join(" "),
  );
}

/** Lista dos vídeos (página-resumo → páginas de cada vídeo), para o Google montar o carrossel. */
function listaDeVideos(lista: VideoDoSite[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Vídeos do sistema German Tech",
    itemListElement: lista.map((v, i) => ({ "@type": "ListItem", position: i + 1, url: urlAbsoluta(`/videos/${v.slug}`), name: v.titulo })),
  };
}

export default function Videos() {
  const r = rota(CAMINHO);
  const demo = videoDoSite("demonstracao-completa");
  if (!demo) throw new Error("a biblioteca precisa da demonstração completa publicada em videos.json");
  const lista = videosDoSite;
  const youtube = redes.find((x) => x.id === "youtube");
  const instagram = redes.find((x) => x.id === "instagram");

  const filtros: ChipDeFiltro[] = FILTROS.map((f) => ({ id: f.id, nome: f.nome, quantos: lista.filter((v) => v.ed.filtros.includes(f.id)).length })).filter(
    (f) => f.quantos > 0,
  );

  const reels: ItemDaFaixa[] = lista
    .filter((v) => v.reel)
    .map((v) => ({
      id: v.id,
      slug: v.slug,
      titulo: v.titulo,
      duracao: v.duracao,
      capa: v.reel!.capa,
      previa: v.reel!.previa,
      largura: v.reel!.largura,
      altura: v.reel!.altura,
    }));

  return (
    <>
      <JsonLd dados={videoObjeto({ ...demo, capitulos: capitulosVisiveis(demo) }, CAMINHO)} />
      <JsonLd dados={listaDeVideos(lista.filter((v) => indexavel(v.slug)))} />

      <Secao nome="abertura" fundo="cinema" opcoesCinema={{ grade: true, suave: true }} espaco="colada" rotuladaPor="titulo-pagina">
        <div className="gt-bib-abertura">
          <Trilha itens={[{ nome: r.nome, caminho: CAMINHO }]} />
          <div className="gt-bib-abertura__topo">
            <TituloCena nivel={1} id="titulo-pagina" rotulo="Vídeos // telas reais do sistema">
              Vídeos: veja o German Tech <Ganho>funcionando</Ganho>
            </TituloCena>
            <div className="gt-bib-abertura__lado">
              <p>Telas reais do sistema, com dados de demonstração. Escolha o assunto ou comece pela demonstração completa.</p>
              <div className="gt-acoes gt-acoes--empilhar">
                <BotaoDeTrecho id={demo.id} segundos={0} href="#destaque" className="gt-botao gt-botao--primario">
                  <Icone nome="play" />
                  <span>Começar pela demonstração</span>
                  <span className="gt-botao__extra">{demo.duracao}</span>
                </BotaoDeTrecho>
                {youtube && (
                  <Botao href={youtube.url} externo variante="secundario" icone="youtube">
                    Canal no YouTube
                  </Botao>
                )}
              </div>
            </div>
          </div>

          <div id="destaque">
            <PalcoDeVideo
              variante="destaque"
              id={demo.id}
              titulo={demo.titulo}
              duracao={demo.duracao}
              capa={demo.capa}
              capitulos={capitulosVisiveis(demo)}
              prioridade
              tituloNaCapa={semQuebraNoHifen(demo.titulo)}
              rotuloNaCapa={`Comece por aqui · ${demo.duracao}`}
              tituloDaLista="Capítulos"
            />
            <p className="gt-bib-abertura__mais">
              <span>O vídeo é do YouTube e só carrega quando você toca no play.</span>
              <a className="gt-link" href={`/videos/${demo.slug}`}>
                Ler o que a demonstração diz, capítulo por capítulo
              </a>
            </p>
          </div>
        </div>
      </Secao>

      <Secao nome="biblioteca" id="todos" rotuladaPor="t-biblioteca" className="gt-bib-secao gt-adiado">
        <div className="gt-bib-cabeca">
          <TituloCena id="t-biblioteca" rotulo="Biblioteca // cada função em poucos minutos">
            Todos os vídeos
          </TituloCena>
        </div>
        <FiltroDaBiblioteca filtros={filtros} total={lista.length} alvo="grade-videos" />
        <ul className="gt-bib-grade" id="grade-videos">
          {lista.map((v) => (
            <li
              key={v.slug}
              className={v.ed.publico === "cliente" ? "gt-bib-grade__largo" : undefined}
              data-slug={v.slug}
              data-filtros={v.ed.filtros.join(" ")}
              data-busca={textoDaBusca(v)}
            >
              <CartaoDaBiblioteca video={v} largo={v.ed.publico === "cliente"} />
            </li>
          ))}
        </ul>
        <div className="gt-bib-vazio" id="grade-videos-vazio" hidden>
          <p>Ainda não temos vídeo deste assunto.</p>
          <a className="gt-link" href="/demonstracao">
            Peça uma demonstração
          </a>
        </div>
      </Secao>

      {reels.length > 0 && (
        <Secao nome="reels" fundo="papel" rotuladaPor="t-reels" className="gt-adiado">
          <div className="gt-secao__cabeca" style={{ marginBottom: 24 }}>
            <TituloCena id="t-reels" rotulo="Em 30 segundos" linhaFina="Escolha pela capa: cada uma abre o vídeo completo da mesma função.">
              Viu no Instagram? <Ganho>Está aqui também.</Ganho>
            </TituloCena>
          </div>
          <FaixaDeReels itens={reels} perfil={instagram ? { url: instagram.url, usuario: instagram.usuario } : undefined} />
        </Secao>
      )}

      <AdiadoAteRolar />
      <ConviteRedes origem="videos" />
      <Fecho publico="dois" origem="Vídeos · Fecho" />
    </>
  );
}
