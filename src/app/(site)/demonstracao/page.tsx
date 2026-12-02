/**
 * DEMONSTRAÇÃO (/demonstracao) — ESQUELETO. É a página de conversão: vídeo de
 * 10 min + WhatsApp do comercial com a origem + formulário curto (nome,
 * WhatsApp, tipo de negócio, cidade) com aviso de privacidade. Fora do horário
 * do comercial, a página diz quando a pessoa será respondida (<AvisoDeHorario>).
 * Sem o "Já é cliente?" (só quem ainda não é cliente).
 */
import { AvisoDeHorario } from "@/components/blocos/AvisoDeHorario";
import { CabecaDePagina } from "@/components/blocos/CabecaDePagina";
import { Lacuna } from "@/components/blocos/Lacuna";
import { JsonLd } from "@/components/seo/JsonLd";
import { BotaoComercial } from "@/components/marca/BotaoComercial";
import { Secao } from "@/components/marca/Secao";
import { TituloCena } from "@/components/marca/pecas";
import { VideoComCapitulos } from "@/components/marca/VideoComCapitulos";
import { ASSUNTOS } from "@/lib/comercial";
import { rota, videoPorId } from "@/lib/dados";
import { videoObjeto } from "@/lib/jsonld";
import { metadadosDaRota } from "@/lib/seo";

const CAMINHO = "/demonstracao";
export const metadata = metadadosDaRota(CAMINHO);

export default function Demonstracao() {
  const r = rota(CAMINHO);
  const demo = videoPorId("mG36BchA98g");
  return (
    <>
      <JsonLd dados={videoObjeto(demo, CAMINHO)} />
      <CabecaDePagina
        trilha={[{ nome: r.nome, caminho: CAMINHO }]}
        rotulo="Demonstração // sem compromisso"
        titulo="Solicite sua demonstração"
        linhaFina="Veja o sistema funcionando e fale com o comercial: a gente mostra o pacote certo para o seu negócio."
        acoes={
          <BotaoComercial origem="Demonstração · Abertura" assunto={ASSUNTOS.demonstracao} tamanho="grande">
            Chamar o comercial no WhatsApp
          </BotaoComercial>
        }
      >
        <AvisoDeHorario setor="comercial" />
      </CabecaDePagina>

      <Secao nome="video-da-demonstracao" rotuladaPor="t-video">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-video" rotulo={`Demonstração completa // ${demo.duracao}`}>
            O sistema inteiro, do caixa ao painel
          </TituloCena>
        </div>
        <VideoComCapitulos id={demo.id} titulo={demo.titulo} duracao={demo.duracao} capitulos={demo.capitulos} capa={demo.capa} />
      </Secao>

      <Secao nome="formulario" fundo="papel" rotuladaPor="t-form">
        <h2 id="t-form" className="sr-only">
          Peça o contato do comercial
        </h2>
        <Lacuna
          nome="formulario"
          altura={220}
          oQue="Formulário curto (nome, WhatsApp, tipo de negócio, cidade) com aviso de privacidade e link para /privacidade. O site é estático: o envio monta a mensagem e abre o WhatsApp do comercial (linkComercial com as respostas em extra) — ou um serviço de formulário aprovado. Nunca mostrar 'enviado' sem ter enviado."
        />
      </Secao>

      <Secao nome="prova" rotuladaPor="t-prova">
        <h2 id="t-prova" className="sr-only">
          Quem já usa
        </h2>
        <Lacuna
          nome="prova"
          oQue="Depoimentos de clientes de vários segmentos (com autorização) e o que acontece depois do pedido: contato do comercial, demonstração no seu negócio, configuração e treinamento."
        />
      </Secao>
    </>
  );
}
