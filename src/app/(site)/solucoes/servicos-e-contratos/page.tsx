/**
 * SERVIÇOS E CONTRATOS (/solucoes/servicos-e-contratos) — ESQUELETO DA FUNDAÇÃO.
 * Fórmula de toda página de negócio: dor do dono → a German Tech resolve (tela
 * real) → o que você ganha; fecha com "Quer ver tudo isso funcionando no seu
 * negócio? Solicite sua demonstração." (só para quem ainda não é cliente).
 * Dados do segmento: src/dados/segmentos.json ("servicos-e-contratos"). Vídeos: videos.json.
 */
import { CabecaDePagina } from "@/components/blocos/CabecaDePagina";
import { Fecho } from "@/components/blocos/Fecho";
import { Lacuna } from "@/components/blocos/Lacuna";
import { JsonLd } from "@/components/seo/JsonLd";
import { Botao } from "@/components/marca/Botao";
import { Secao } from "@/components/marca/Secao";
import { rota, segmentos, videoPorId } from "@/lib/dados";
import { aplicativo } from "@/lib/jsonld";
import { metadadosDaRota } from "@/lib/seo";

const CAMINHO = "/solucoes/servicos-e-contratos";
export const metadata = metadadosDaRota(CAMINHO);

export default function ServicosEContratos() {
  const r = rota(CAMINHO);
  const s = segmentos.find((x) => x.id === "servicos-e-contratos")!;
  const video = videoPorId(s.videos[0]);
  return (
    <>
      <JsonLd dados={aplicativo({ nome: `German Tech — ${r.titulo}`, descricao: r.descricao, caminho: CAMINHO })} />
      <CabecaDePagina
        trilha={[{ nome: r.nome, caminho: CAMINHO }]}
        rotulo={`Soluções // ${s.nome}`}
        titulo={r.titulo}
        linhaFina={s.mensagem}
        acoes={
          <>
            <Botao href="/demonstracao" tamanho="grande">Solicite sua demonstração</Botao>
            <Botao href={`/videos/${video.slug}`} variante="secundario" tamanho="grande" icone="play" extra={video.duracao}>
              Ver funcionando
            </Botao>
          </>
        }
      />

      <Secao nome="dor" rotuladaPor="t-dor">
        <h2 id="t-dor" className="sr-only">{s.dor}</h2>
        <Lacuna nome="dor" oQue={`A dor do dono em CartaoDor ("${s.dor}") e o que ela custa, com exemplo concreto de ${s.variedade}.`} />
      </Secao>

      <Secao nome="a-german-tech-resolve" fundo="papel" rotuladaPor="t-resolve">
        <h2 id="t-resolve" className="sr-only">A German Tech resolve</h2>
        <Lacuna nome="a-german-tech-resolve" altura={220}
          oQue={`Tela real do sistema (das gravações dos vídeos, dados fictícios) + o vídeo "${video.titulo}" (VideoFacade ou VideoComCapitulos) + SeloGanho "${s.ganho}". Vídeos desta página em videos.json: ${s.videos.join(", ")}.`} />
      </Secao>

      <Secao nome="o-que-vem" rotuladaPor="t-funcoes">
        <h2 id="t-funcoes" className="sr-only">O que vem no sistema</h2>
        <Lacuna nome="o-que-vem" oQue={`As funções que esse negócio usa (até 4 por bloco) e o pacote sugerido (pacotes.json: "${s.pacoteSugerido}"), sem preço; integrações como turbinas.`} />
      </Secao>

      <Secao nome="clientes-do-segmento" fundo="papel" rotuladaPor="t-clientes">
        <h2 id="t-clientes" className="sr-only">Quem já usa</h2>
        <Lacuna nome="clientes-do-segmento" oQue="Depoimento do mesmo segmento e porte (com autorização) e perguntas frequentes do segmento (FAQPage só se as perguntas estiverem visíveis)." />
      </Secao>

      <Fecho publico="novos" origem={`${s.nome} · Fecho`} />
    </>
  );
}
