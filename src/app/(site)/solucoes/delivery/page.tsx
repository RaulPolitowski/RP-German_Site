/**
 * DELIVERY (/solucoes/delivery). Texto: C:\temp\site-2027\conteudo\delivery.md.
 * Fala com quem ainda digita o pedido do iFood. Variedade: pizzaria,
 * hamburgueria, lanchonete, restaurante, marmitaria, açaí e sorveteria.
 * Padrões seguros (pendencias.md): sem o cartão "entrega fora da alimentação"
 * (15); Automação de WhatsApp fora das turbinas do Gourmet (9); sem depoimento (54).
 * O capítulo final do vídeo do iFood ("Planos e como ativar") fala com quem já é
 * cliente: a página não aponta para ele.
 */
import { Fecho } from "@/components/blocos/Fecho";
import { Secao } from "@/components/marca/Secao";
import { Ganho, Rotulo } from "@/components/marca/pecas";
import { JsonLd } from "@/components/seo/JsonLd";
import { PacoteRecomendado } from "@/components/paginas-negocio/Pacote";
import {
  Abertura,
  AntesEAgora,
  BotaoDemonstracao,
  BotaoQueroVer,
  CabecaDeSecao,
  Corrente,
  Dores,
  Equipe,
  Palco,
  Perguntas,
  SecaoDeVideo,
  Bloco,
} from "@/components/paginas-negocio/Secoes";
import { BotaoVideo } from "@/components/paginas-negocio/Video";
import { capaDo, capitulos, refVideo, resumoDo } from "@/components/paginas-negocio/apoio";
import { rota, videoPorId } from "@/lib/dados";
import { aplicativo, videoObjeto } from "@/lib/jsonld";
import { RevelarAoRolar } from "@/components/paginas-negocio/Revelar";
import { metadadosDaRota } from "@/lib/seo";

const CAMINHO = "/solucoes/delivery";
const ORIGEM = "Delivery";
const DESCRICAO = "O pedido do iFood entra sozinho, a cozinha vê na tela e o motoboy recebe a rota. Cardápio digital, taxa por bairro e acerto do entregador.";

export const metadata = metadadosDaRota(CAMINHO, {
  titulo: "Sistema para delivery integrado ao iFood",
  descricao: DESCRICAO,
  imagem: { url: "/og/delivery.jpg", width: 1200, height: 630, alt: "Sistema para delivery e iFood da German Tech" },
});

const IFOOD = "H7x7uiM1Fq4";
const GOURMET = "hwVgXrbGw0g";

export default function Delivery() {
  const r = rota(CAMINHO);
  return (
    <div className="pn-pagina">
      <RevelarAoRolar />
      <JsonLd dados={aplicativo({ nome: "German Tech para delivery e iFood", descricao: DESCRICAO, caminho: CAMINHO })} />
      {[IFOOD, GOURMET].map((id) => (
        <JsonLd key={id} dados={videoObjeto(videoPorId(id), CAMINHO)} />
      ))}

      <Abertura
        marcas={["ifood", "whatsapp"]}
        trilha={{ nome: r.nome, caminho: CAMINHO }}
        rotulo={<Rotulo>Soluções // Delivery e iFood</Rotulo>}
        pergunta={
          <>
            O seu delivery do iFood ainda depende de alguém lendo o tablet e <strong>digitando tudo de novo?</strong>
          </>
        }
        titulo={
          <>
            Sistema para delivery: o pedido do iFood <Ganho>entra sozinho</Ganho>
          </>
        }
        apoio="Do apito até a porta do cliente: a cozinha vê na tela, o motoboy recebe a rota e a nota sai com um clique. No mesmo caixa, no mesmo estoque e no mesmo financeiro."
        acoes={
          <>
            <BotaoDemonstracao />
            <BotaoVideo video={refVideo(IFOOD)} texto="Ver funcionando" tamanho="grande" extra="2:28" />
          </>
        }
        palco={<Palco principal="ifood-gestao-do-delivery" virada={{ dor: "Ainda digita o pedido?", ganho: "Ninguém digita nada" }} />}
        variedade={["Pizzaria", "Hamburgueria", "Lanchonete", "Restaurante", "Marmitaria", "Açaí e sorveteria", "+ o seu delivery"]}
      />

      <Dores
        rotulo="Sexta à noite"
        titulo={
          <>
            O pico do delivery <Ganho>sob controle</Ganho>
          </>
        }
        itens={[
          {
            dor: "Ainda digita o pedido do iFood?",
            solucao: "O pedido chega, o sistema apita e um clique transforma em delivery: cliente, endereço, itens, troco e pagamento já preenchidos.",
            ganho: "Ninguém digita nada",
          },
          {
            dor: "Motoboy ligando para perguntar?",
            solucao: "O motoboy recebe no WhatsApp o pedido, o endereço e a rota no Google Maps.",
            ganho: "Motoboy com a rota na mão",
          },
          {
            dor: "Pedido atrasado sem você ver?",
            solucao: "Num painel só: o que está sendo feito, o que está pronto, o que saiu e o que está atrasado.",
            ganho: "Atraso à vista",
          },
          {
            dor: "Quanto o iFood levou de verdade?",
            solucao: "Repasses do iFood: quanto vendeu, quanto o iFood cobrou e quando o dinheiro cai na conta.",
            ganho: "Conta clara com o iFood",
          },
          {
            dor: "Acerto do motoboy no papel?",
            solucao: "O sistema soma as taxas de entrega de cada motoboy e lança no financeiro.",
            ganho: "Acerto já somado",
          },
        ]}
        acao={<BotaoQueroVer />}
      />

      <Bloco>
        <Secao nome="funcoes" id="funcoes" fundo="papel" rotuladaPor="t-funcoes">
          <CabecaDeSecao
            id="t-funcoes"
            rotulo="Funções"
            titulo={
              <>
                Todo pedido, <Ganho>um caminho só</Ganho>
              </>
            }
            texto="iFood, cardápio próprio, telefone e WhatsApp entram no mesmo painel."
          />
          <Corrente
            rotulo="O caminho do pedido"
            etapas={[
              {
                titulo: "O pedido chega",
                itens: [
                  "Pedido do iFood com aceite em um clique, ou automático, já imprimindo o comprovante.",
                  "Cardápio digital: o cliente pede pelo seu link, sem baixar aplicativo, e recebe a confirmação no WhatsApp.",
                  "Pedido por telefone com o endereço e a taxa do bairro.",
                ],
                video: refVideo(IFOOD, 37),
              },
              {
                titulo: "A cozinha prepara",
                itens: ["Tela de preparo com cada item, sem papel.", "Num painel só: em preparo, pronto, saiu e atrasado."],
                video: refVideo(IFOOD, 53),
              },
              {
                titulo: "O motoboy sai",
                itens: [
                  "Pedido, endereço e rota no WhatsApp do motoboy.",
                  "Marcou “saiu para entrega”, o iFood é avisado na hora. Na porta, o código de entrega confirma.",
                  "Acerto do motoboy somando as taxas e lançando no financeiro.",
                ],
                video: refVideo(IFOOD, 65),
              },
              {
                titulo: "O dinheiro fecha",
                itens: [
                  "Nota fiscal com um clique e estoque baixando sozinho.",
                  "Pedido cancelado no iFood é cancelado no sistema, devolvendo caixa e estoque.",
                  "Item pausado no sistema fica indisponível no iFood, com preço próprio para o iFood no produto.",
                  "Repasses do iFood: o que vendeu, o que foi cobrado e quando cai na conta.",
                ],
                video: refVideo(IFOOD, 101),
              },
            ]}
          />
          <p className="pn-nota pn-funcoes__nota">
            Os avisos pelo WhatsApp e a taxa de entrega por bairro dependem da configuração da sua empresa. A nossa equipe configura com você.
          </p>
        </Secao>
      </Bloco>

      <AntesEAgora
        titulo={
          <>
            30 pedidos numa hora. <Ganho>E ninguém digitou.</Ganho>
          </>
        }
        exemplo="Exemplo com dados fictícios de uma hamburgueria numa sexta à noite."
        antes={["Alguém lê o tablet e digita no caixa.", "O motoboy liga para confirmar o endereço.", "No domingo, o acerto das entregas é feito no caderno."]}
        agora={[
          "O pedido apita e vira delivery com um clique.",
          "A cozinha vê na tela e o motoboy sai com a rota no WhatsApp.",
          "O acerto das entregas já está somado.",
        ]}
        ganho="Delivery no automático"
      />

      <SecaoDeVideo
        rotulo="Vídeo"
        titulo={
          <>
            O delivery do iFood <Ganho>no automático</Ganho>
          </>
        }
        videos={[
          {
            video: refVideo(IFOOD),
            capa: capaDo(IFOOD),
            capitulos: capitulos(IFOOD, [
              [0, "O delivery ainda no papel?"],
              [23, "Sem integração"],
              [37, "O pedido chega e vira delivery"],
              [53, "Sexta à noite e a cozinha"],
              [65, "Motoboy, rota e entrega"],
              [90, "Nota, estoque e cancelamento"],
              [101, "Cardápio e quanto você vai receber"],
            ]),
          },
        ]}
        apoio={[
          {
            video: refVideo(GOURMET, 103, "Cardápio digital"),
            capa: capaDo(GOURMET),
            titulo: "Cardápio digital",
            resumo: "O cliente pede pelo seu link, com entrega ou retirada, e o pedido chega pronto.",
          },
          {
            video: refVideo(GOURMET, 128, "Gestão do delivery e dos motoboys"),
            capa: capaDo(GOURMET),
            titulo: "Delivery e motoboys",
            resumo: resumoDo(GOURMET),
          },
        ]}
      />

      <PacoteRecomendado
        titulo={
          <>
            O pacote que já vem <Ganho>com o iFood</Ganho>
          </>
        }
        texto={[
          "Para alimentação, o Gourmet já vem com iFood, cardápio digital e gestão do delivery.",
          "Valor sob medida para o seu volume de pedidos. Você paga pelo que usa.",
        ]}
        opcoes={[
          {
            pacote: "gourmet",
            destaque: true,
            texto: "Para pizzaria, hamburgueria, lanchonete, restaurante e marmitaria: o delivery inteiro, do pedido ao acerto, no mesmo caixa.",
            itens: ["iFood", "Cardápio digital", "Delivery e motoboys", "Cozinha e bar", "Caixa, estoque e nota"],
          },
        ]}
        turbinas={["Maquininha integrada (TEF)"]}
        origem={ORIGEM}
        especialista="delivery"
        segmentoConfigurador="delivery"
      />

      <Equipe
        titulo={
          <>
            Pico de sexta <Ganho>com suporte</Ganho>
          </>
        }
        itens={[
          { icone: "fone", texto: "Suporte todo dia até as 22h, inclusive fim de semana e feriado." },
          { icone: "link", texto: "A nossa equipe liga a integração com o iFood e configura a taxa por bairro com você." },
          { icone: "capelo", texto: "Treinamento gratuito para quem atende, para a cozinha e para você." },
        ]}
        foto="equipe-suporte-2"
      />

      <Perguntas
        rotulo="Perguntas de dono de delivery"
        titulo="O que todo dono pergunta antes"
        itens={[
          {
            pergunta: "O iFood já tem um gestor de pedidos.",
            resposta:
              "O gestor do iFood mostra o pedido do iFood. O German Tech junta iFood, telefone, WhatsApp e cardápio próprio num caixa só, com estoque, nota e acerto do motoboy.",
          },
          {
            pergunta: "Vendo muito pelo WhatsApp, não só pelo iFood.",
            resposta: "Mande o link do cardápio digital: o cliente monta o pedido sozinho e ele chega pronto no sistema.",
          },
          { pergunta: "Cobro taxa diferente por bairro.", resposta: "O pedido por telefone já sai com o endereço e a taxa do bairro." },
          {
            pergunta: "Vou ter que cadastrar o cardápio duas vezes?",
            resposta: "Não. Pause um item no sistema e ele fica indisponível no iFood. O preço do iFood fica no próprio produto.",
          },
          {
            pergunta: "E se o pedido for cancelado no iFood?",
            resposta: "Ele é cancelado no sistema também, e o caixa e o estoque voltam.",
          },
        ]}
      />

      <Bloco>
        <Fecho publico="novos" origem={`${ORIGEM} · Fecho`} />
      </Bloco>
    </div>
  );
}
