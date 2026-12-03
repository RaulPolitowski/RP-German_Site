/**
 * ATENDENTE DE IA (/solucoes/atendente-de-ia) — o RP Agent, contratado à parte
 * do sistema German Tech. Fatos e rascunho: C:\temp\site-2027\conteudo\produtos-rpagent-gzapone.md
 * (levantamento no código, 03/12/2026). Tom e promessas iguais aos do vídeo
 * (C:\Users\Raul\Videos\rpagent-german-tech\roteiro_v1.md).
 *
 * Decisões do Raul (03/12): pode "a qualquer hora", sempre com a ressalva do
 * computador da loja ligado com o programa (o conector); pode "no mesmo número
 * que você já usa"; pode o resumo da loja às 12h e às 18h; NÃO dizer que a
 * German Tech usa o RP Agent no próprio financeiro; contratado à parte; preço e
 * estoque só com o German Tech na nuvem.
 *
 * NÃO ESCREVER (o produto não faz ou é risco): "fecha o pedido", "Pix emitido",
 * "estoque reservado", "anti-ban"/disparo em massa, "sem instalar nada", "24h",
 * "nunca erra", "identifica o produto pela foto", número de clientes, preço.
 * Marca do WhatsApp: só a palavra, como o canal do cliente; sem logo, sem verde,
 * sem tela que imite aplicativo de mensagens. Sem print do painel (não há tela
 * segura ainda): o palco é o caminho da mensagem com as peças da marca.
 * Sem vender para quem não usa o German Tech (decisão ainda não tomada).
 */
import { FechoDoProduto } from "@/components/blocos/Fecho";
import { Botao } from "@/components/marca/Botao";
import { BotaoComercial } from "@/components/marca/BotaoComercial";
import { Secao } from "@/components/marca/Secao";
import { Ganho, Rotulo } from "@/components/marca/pecas";
import { JsonLd } from "@/components/seo/JsonLd";
import { Abertura, AntesEAgora, Bloco, CabecaDeSecao, Corrente, Dores, Funcoes, PalcoDePassos, Perguntas, SecaoDeVideo } from "@/components/paginas-negocio/Secoes";
import { BotaoVideo } from "@/components/paginas-negocio/Video";
import { capaDo, capitulos, refVideo } from "@/components/paginas-negocio/apoio";
import { RevelarAoRolar } from "@/components/paginas-negocio/Revelar";
import { rota, videoPorId } from "@/lib/dados";
import { aplicativo, videoObjeto } from "@/lib/jsonld";
import { metadadosDaRota } from "@/lib/seo";

const CAMINHO = "/solucoes/atendente-de-ia";
const ORIGEM = "Atendente de IA";
const ASSUNTO = "Quero conhecer o atendente de IA (RP Agent).";
const DESCRICAO = rota(CAMINHO).descricao;

// imagem de compartilhamento: a padrão (/og/padrao.jpg) até a própria ficar pronta
export const metadata = metadadosDaRota(CAMINHO);

/**
 * >>> VÍDEO DO PRODUTO (em produção desde 03/12/2026) <<<
 * Quando o vídeo do RP Agent for publicado no YouTube:
 *   1. acrescente-o ao src/dados/videos.json (id, título, duração, capítulos, capa);
 *   2. ponha o id do YouTube aqui.
 * A página passa a mostrar sozinha o botão "Ver funcionando" na abertura (no
 * lugar de "Ver como funciona"), a seção do vídeo com os capítulos e o
 * VideoObject. Vazio = nada de vídeo na tela (nunca um player vazio).
 */
const VIDEO_DO_PRODUTO: string = "";

export default function AtendenteDeIA() {
  const r = rota(CAMINHO);
  return (
    <div className="pn-pagina">
      <RevelarAoRolar />
      <JsonLd dados={aplicativo({ nome: "RP Agent: atendente de IA", descricao: DESCRICAO, caminho: CAMINHO, sistemas: "Web, Windows" })} />
      {VIDEO_DO_PRODUTO && <JsonLd dados={videoObjeto(videoPorId(VIDEO_DO_PRODUTO), CAMINHO)} />}

      <Abertura
        trilha={{ nome: r.nome, caminho: CAMINHO }}
        rotulo={<Rotulo>Soluções // Atendente de IA</Rotulo>}
        pergunta={
          <>
            Quantos clientes ficaram sem resposta no seu WhatsApp hoje <strong>enquanto você atendia no balcão?</strong>
          </>
        }
        titulo={
          <>
            Atendente de IA: o seu cliente <Ganho>respondido na hora</Ganho>
          </>
        }
        apoio="O RP Agent lê o que o cliente escreve, ouve o áudio e olha a foto. Ele consulta o preço e o estoque no seu German Tech e responde no mesmo número que você já usa. Quando o assunto é com gente, chama a sua equipe."
        acoes={
          <>
            <BotaoComercial origem={`${ORIGEM} · Abertura`} assunto={ASSUNTO} tamanho="grande" />
            {VIDEO_DO_PRODUTO ? (
              <BotaoVideo video={refVideo(VIDEO_DO_PRODUTO)} texto="Ver funcionando" tamanho="grande" extra={refVideo(VIDEO_DO_PRODUTO).duracao} />
            ) : (
              <Botao href="#como-funciona" variante="secundario" tamanho="grande">
                Ver como funciona
              </Botao>
            )}
          </>
        }
        nota="Contratado à parte do sistema German Tech. A consulta de preço e estoque funciona com o German Tech na nuvem."
        palco={
          <PalcoDePassos
            rotulo="O caminho de uma mensagem"
            passos={[
              { icone: "conversa", titulo: "O cliente pergunta", chips: ["Texto", "Áudio", "Foto"] },
              { icone: "estoque", titulo: "Consulta o seu German Tech", chips: ["Preço", "Estoque", "Promoção"] },
              { icone: "faisca", titulo: "Responde na hora", texto: "Com o valor do sistema, pela mesma regra do caixa." },
              { icone: "equipe", titulo: "Chama a sua equipe", texto: "Quando o cliente pede uma pessoa ou o assunto pede." },
            ]}
            virada={{ dor: "WhatsApp acumulando?", ganho: "Respondido na hora" }}
            legenda="Ilustração do caminho de uma mensagem. Não é a tela do produto."
          />
        }
        variedade={["Material de construção", "Pet shop", "Moda", "Perfumaria", "+ o seu negócio"]}
      />

      <Dores
        rotulo="WhatsApp lotado"
        titulo={
          <>
            Loja cheia e o WhatsApp <Ganho>em dia</Ganho>
          </>
        }
        itens={[
          {
            dor: "O WhatsApp acumula enquanto você atende?",
            solucao: "Ele responde enquanto você está no balcão, no caixa ou com o fornecedor.",
            ganho: "Cliente respondido na hora",
          },
          {
            dor: "“Tem?” e “quanto custa?” o dia inteiro?",
            solucao: "Ele consulta o preço, o estoque e a promoção no seu German Tech e responde com o valor do sistema, pela mesma regra do caixa.",
            ganho: "Preço certo, sem chute",
          },
          {
            dor: "Cliente que só manda áudio?",
            solucao: "Ele ouve o áudio, olha a foto e lê o comprovante. Ninguém precisa pedir “manda por escrito”.",
            ganho: "O cliente fala do jeito dele",
          },
          {
            dor: "Robô de menu que não entende nada?",
            solucao: "Ele entende a pergunta do jeito que o cliente escreve. Quando não acha a resposta, chama a sua equipe.",
            ganho: "Quando não sabe, chama alguém",
          },
          {
            dor: "Mensagem com a loja fechada?",
            solucao: "Ele pode atender a qualquer hora, com o computador da loja ligado. Prefere só no horário da loja? Quem chega fora dele recebe um aviso.",
            ganho: "Você decide o horário",
          },
        ]}
        acao={
          <BotaoComercial origem={`${ORIGEM} · Dores`} assunto={ASSUNTO} tamanho="grande">
            Quero ver no meu negócio
          </BotaoComercial>
        }
      />

      <Funcoes
        fundo="papel"
        rotulo="Funções"
        titulo={
          <>
            Um atendente que <Ganho>conhece a sua loja</Ganho>
          </>
        }
        texto="Ele responde, consulta o seu sistema, chama a sua equipe e aprende com você."
        grupos={[
          {
            titulo: "Responde o cliente",
            icone: "conversa",
            itens: [
              "Entende texto, áudio, foto e PDF, inclusive o comprovante de Pix.",
              "Respostas curtas, em mensagens separadas, como uma pessoa digitando.",
              "Entende quando o cliente responde à promoção que você postou no status.",
              "Menu de opções no começo da conversa e resposta em áudio, se você quiser.",
            ],
          },
          {
            titulo: "Consulta o seu German Tech",
            icone: "estoque",
            itens: [
              "Preço, estoque disponível e promoção, pela mesma regra do seu caixa.",
              "Você escolhe se mostra o preço para todo mundo ou só para cliente cadastrado.",
              "Faz a conta das quantidades que o cliente pediu e confere com o estoque.",
              "Só consulta: nada é alterado no seu sistema.",
            ],
          },
          {
            titulo: "Passa para a sua equipe",
            icone: "equipe",
            itens: [
              "Transfere quando o cliente pede uma pessoa ou quando não acha a resposta.",
              "A conversa fica marcada para a equipe, e o aviso chega no WhatsApp do gerente.",
              "A equipe assume pelo painel, responde e devolve para o atendente de IA.",
              "Cada pessoa da equipe entra com o próprio login.",
            ],
          },
          {
            titulo: "Você ensina e acompanha",
            icone: "capelo",
            itens: [
              "Ele aprende com os seus documentos e as perguntas mais comuns da loja.",
              "Mandou uma informação ou uma correção pelo WhatsApp? Ele passa a responder do seu jeito.",
              "Se quiser, o resumo da loja chega no seu WhatsApp às 12h e às 18h: os Pix que chegaram, quem pediu preço e não fechou, e o que pediram e não tinha.",
              "Chat de teste para conferir as respostas antes de ligar.",
            ],
          },
        ]}
        nota="A consulta de preço e estoque funciona com o German Tech na nuvem. O atendente de IA usa um programa num computador da loja, que precisa ficar ligado e com internet. A nossa equipe configura tudo com você."
      />

      <AntesEAgora
        titulo={
          <>
            18h31, loja cheia. <Ganho>E o WhatsApp respondido.</Ganho>
          </>
        }
        exemplo="Exemplo com dados fictícios de uma loja de material de construção."
        antes={[
          "Chega “tem tinta branca de 18 litros?”, e você está no caixa.",
          "Quem pega o celular responde o preço de cabeça, e às vezes erra.",
          "Às 22h, quando você consegue olhar, o cliente já comprou em outro lugar.",
        ]}
        agora={[
          "O atendente de IA consulta o German Tech e responde na hora, com o preço e a promoção do sistema.",
          "Pediu desconto ou quer falar com alguém? A conversa vai para a sua equipe, com o aviso no WhatsApp do gerente.",
          "Você atende quem está na loja sem perder quem está no WhatsApp.",
        ]}
        ganho="WhatsApp em dia"
      />

      <Bloco>
        <Secao nome="como-funciona" id="como-funciona" rotuladaPor="t-como-funciona">
          <CabecaDeSecao
            id="t-como-funciona"
            rotulo="Como funciona"
            titulo={
              <>
                No ar <Ganho>em três passos</Ganho>
              </>
            }
            texto="A nossa equipe faz a parte técnica com você. Você só ensina o jeito da sua loja."
          />
          <Corrente
            rotulo="Os três passos para começar"
            etapas={[
              {
                titulo: "Conecta o seu número",
                texto:
                  "No mesmo número que você já usa. A nossa equipe instala o programa num computador da loja, e você lê o QR Code com o celular da empresa. O número continua funcionando no seu celular.",
              },
              {
                titulo: "Ensina o jeito da sua loja",
                texto:
                  "Juntos, a gente define como ele fala, o horário, as perguntas mais comuns e o que ele sempre passa para a equipe. Com o German Tech na nuvem, ligamos o preço e o estoque. Tudo é testado antes de ligar.",
              },
              {
                titulo: "Ele atende, você acompanha",
                texto:
                  "O atendente de IA responde. Você vê as conversas no painel, assume quando quiser e recebe no WhatsApp o aviso quando um cliente pede uma pessoa.",
              },
            ]}
          />
        </Secao>
      </Bloco>

      {VIDEO_DO_PRODUTO && (
        <SecaoDeVideo
          rotulo="Vídeo"
          titulo={
            <>
              O atendente de IA <Ganho>funcionando</Ganho>
            </>
          }
          videos={[
            {
              video: refVideo(VIDEO_DO_PRODUTO),
              capa: capaDo(VIDEO_DO_PRODUTO),
              capitulos: capitulos(
                VIDEO_DO_PRODUTO,
                videoPorId(VIDEO_DO_PRODUTO).capitulos.map((c): [number] => [c.inicio]),
              ),
            },
          ]}
        />
      )}

      <Perguntas
        rotulo="Perguntas de dono"
        titulo="O que todo dono pergunta antes"
        itens={[
          {
            pergunta: "É um robô de menu?",
            resposta:
              "Não. Ele entende o que o cliente escreve, do jeito que escreve, e também o áudio. Se você quiser, ele começa com um menu de opções. Quando não acha a resposta, chama a sua equipe.",
          },
          {
            pergunta: "Funciona no número que eu já uso?",
            resposta: "Sim. Ele atende no mesmo número que você já usa, conectado pelo QR Code. O número continua funcionando no seu celular.",
          },
          {
            pergunta: "Ele atende a qualquer hora?",
            resposta:
              "Pode atender, se você quiser, desde que o computador da loja fique ligado, com internet e com o programa aberto. Se preferir, ele atende só no horário da loja, e quem chega fora dele recebe um aviso.",
          },
          {
            pergunta: "Por que precisa de um computador ligado?",
            resposta:
              "O atendente de IA usa um programa num computador com Windows da loja para receber e enviar as mensagens. Com o computador desligado, ele não responde, mas o seu celular continua recebendo as mensagens normalmente.",
          },
          {
            pergunta: "Ele consulta o meu German Tech?",
            resposta:
              "Sim, quando o seu German Tech está na nuvem: ele consulta preço, estoque e promoção para responder o cliente. Ele só consulta, nada é alterado no seu sistema.",
          },
          {
            pergunta: "Vem junto com o meu pacote do German Tech?",
            resposta: "Não. O atendente de IA é contratado à parte do sistema. O comercial explica tudo antes, por escrito.",
          },
          {
            pergunta: "E se o cliente quiser falar com uma pessoa?",
            resposta:
              "O atendente de IA para, a conversa fica marcada para a sua equipe e o aviso chega no WhatsApp do gerente. Quem assumir vê tudo o que já foi conversado.",
          },
          {
            pergunta: "Ele erra?",
            resposta:
              "Pode errar, como qualquer pessoa nova na loja. Por isso você testa antes de ligar, acompanha pelo painel e corrige pelo próprio WhatsApp.",
          },
        ]}
      />

      <Bloco>
        <FechoDoProduto
          pergunta="Quer ver o atendente de IA respondendo os seus clientes?"
          botao="Falar com o comercial"
          origem={`${ORIGEM} · Fecho`}
          assunto={ASSUNTO}
        />
      </Bloco>
    </div>
  );
}
