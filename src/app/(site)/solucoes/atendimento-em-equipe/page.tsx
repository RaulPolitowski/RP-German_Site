/**
 * ATENDIMENTO EM EQUIPE (/solucoes/atendimento-em-equipe) — o GzapOne, para a
 * equipe atender junto o WhatsApp da empresa. Fatos e rascunho:
 * C:\temp\site-2027\conteudo\produtos-rpagent-gzapone.md (levantamento no
 * código, 03/12/2026). Tom e promessas iguais aos do vídeo
 * (C:\Users\Raul\Videos\gzapone-german-tech\roteiro_v1.md, conferido na 1.13.0).
 *
 * Decisões do Raul (03/12): JÁ ESTÁ À VENDA; o nome "GzapOne" é definitivo; a
 * chamada é "Solicite sua demonstração" — o botão abre o WhatsApp do
 * COMERCIAL com a origem (a página /demonstracao mostra o sistema German Tech).
 *
 * NÃO ESCREVER (o produto não faz ou é risco): "tem IA"/robô que responde
 * sozinho (só a saudação e a mensagem final são automáticas), "integra com o
 * seu sistema" (não conversa com o German Tech do cliente), "ninguém mais
 * responde" (depois de pegar, um colega ainda pode escrever: o certo é "sai da
 * fila dos outros"), "a mensagem cai sozinha na equipe certa" (cada NÚMERO é
 * uma equipe), disparo em massa, "oficial", número de clientes, preço.
 * Padrões seguros ainda sem decisão: sem dizer onde roda o servidor; sem limite
 * de números ou de pessoas; sem dizer que nasceu da ferramenta da equipe da
 * German Tech; sem o logo provisório. Sem print: a tela de Conversas ainda usa
 * o papel de parede com o logo do WhatsApp desenhado.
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

const CAMINHO = "/solucoes/atendimento-em-equipe";
const ORIGEM = "Atendimento em equipe";
const ASSUNTO = "Quero solicitar uma demonstração do GzapOne.";
const DESCRICAO = rota(CAMINHO).descricao;

// imagem de compartilhamento: a padrão (/og/padrao.jpg) até a própria ficar pronta
export const metadata = metadadosDaRota(CAMINHO);

/**
 * >>> VÍDEO DO PRODUTO (em produção desde 03/12/2026) <<<
 * Quando o vídeo do GzapOne for publicado no YouTube:
 *   1. acrescente-o ao src/dados/videos.json (id, título, duração, capítulos, capa);
 *   2. ponha o id do YouTube aqui.
 * A página passa a mostrar sozinha o botão "Ver funcionando" na abertura (no
 * lugar de "Ver como funciona"), a seção do vídeo com os capítulos e o
 * VideoObject. Vazio = nada de vídeo na tela (nunca um player vazio).
 */
const VIDEO_DO_PRODUTO: string = "";

export default function AtendimentoEmEquipe() {
  const r = rota(CAMINHO);
  return (
    <div className="pn-pagina">
      <RevelarAoRolar />
      <JsonLd dados={aplicativo({ nome: "GzapOne: atendimento em equipe", descricao: DESCRICAO, caminho: CAMINHO, sistemas: "Web" })} />
      {VIDEO_DO_PRODUTO && <JsonLd dados={videoObjeto(videoPorId(VIDEO_DO_PRODUTO), CAMINHO)} />}

      <Abertura
        trilha={{ nome: r.nome, caminho: CAMINHO }}
        rotulo={<Rotulo>Soluções // Atendimento em equipe</Rotulo>}
        pergunta={
          <>
            O WhatsApp da sua empresa ainda vive num celular só, <strong>passando de mão em mão?</strong>
          </>
        }
        titulo={
          <>
            Atendimento em equipe: um número, <Ganho>todo mundo atendendo</Ganho>
          </>
        }
        apoio="Com o GzapOne, a equipe inteira atende o WhatsApp da empresa, do computador ou do celular. Cada número tem a sua fila: alguém pega, resolve e registra. E você vê quem atendeu e quanto o cliente esperou."
        acoes={
          <>
            <BotaoComercial origem={`${ORIGEM} · Abertura`} assunto={ASSUNTO} tamanho="grande">
              Solicite sua demonstração
            </BotaoComercial>
            {VIDEO_DO_PRODUTO ? (
              <BotaoVideo video={refVideo(VIDEO_DO_PRODUTO)} texto="Ver funcionando" tamanho="grande" extra={refVideo(VIDEO_DO_PRODUTO).duracao} />
            ) : (
              <Botao href="#como-funciona" variante="secundario" tamanho="grande">
                Ver como funciona
              </Botao>
            )}
          </>
        }
        nota="Funciona no navegador e não depende do sistema German Tech."
        palco={
          <PalcoDePassos
            rotulo="O caminho de um atendimento"
            passos={[
              { icone: "conversa", titulo: "O cliente escreve", texto: "Cada número da empresa tem a sua fila.", chips: ["Vendas", "Financeiro", "Suporte"] },
              { icone: "usuario", titulo: "Alguém pega", texto: "E o cliente sai da fila dos outros." },
              { icone: "check", titulo: "Resolve e registra", chips: ["Categoria", "Problema", "Solução"] },
              { icone: "painel", titulo: "Você acompanha", chips: ["Espera", "Quem atendeu", "Horários de pico"] },
            ]}
            virada={{ dor: "Celular de mão em mão?", ganho: "Cada cliente com dono" }}
            legenda="Ilustração do caminho de um atendimento. Não é a tela do produto."
          />
        }
        variedade={["Vendas", "Financeiro e cobrança", "Suporte", "Recepção", "+ a sua equipe"]}
        rotuloVariedade="Para equipes de"
      />

      <Dores
        rotulo="Celular de mão em mão"
        titulo={
          <>
            Cada cliente <Ganho>na mão certa</Ganho>
          </>
        }
        itens={[
          {
            dor: "Quem respondeu esse cliente?",
            solucao: "Cada atendimento tem um responsável, e a resposta sai com o nome de quem atendeu.",
            ganho: "Cada cliente com dono",
          },
          {
            dor: "Duas pessoas respondendo o mesmo cliente?",
            solucao: "Quem pega o atendimento tira o cliente da fila dos outros. Todo mundo vê quem está cuidando de cada um.",
            ganho: "Fila sem confusão",
          },
          {
            dor: "Cliente esperando sem ninguém ver?",
            solucao: "Aos 10 minutos de espera, o atendimento fica marcado como atrasado. Aos 20, em vermelho, com aviso no computador de quem atende.",
            ganho: "Atraso à vista",
          },
          {
            dor: "Cliente contando tudo de novo?",
            solucao: "O histórico mostra os atendimentos anteriores do cliente e da empresa dele, com o problema e a solução.",
            ganho: "O cliente não repete a história",
          },
          {
            dor: "Quantos atendimentos por dia?",
            solucao: "O painel mostra quantos atendimentos a equipe fez, quanto o cliente esperou, quem atende mais, os horários de pico e os assuntos mais comuns.",
            ganho: "Decisão com número",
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
            O WhatsApp da empresa <Ganho>organizado como um setor</Ganho>
          </>
        }
        texto="Da primeira mensagem ao painel com os números, tudo num lugar só."
        grupos={[
          {
            titulo: "A mensagem chega",
            icone: "conversa",
            itens: [
              "Cada número da empresa é uma equipe, com a sua fila.",
              "Abas Meus, Espera, Agenda e Todos, com contadores.",
              "Saudação com número de protocolo e mensagem final, por equipe.",
              "Os grupos do WhatsApp no mesmo lugar.",
            ],
          },
          {
            titulo: "A equipe atende",
            icone: "equipe",
            itens: [
              "Foto, vídeo, documento, áudio, enquete e reação na conversa.",
              "Mensagens rápidas, notas internas que o cliente não vê e conversa entre colegas.",
              "Atendimento por telefone registrado no mesmo histórico.",
              "Aviso no computador, som e título da aba quando alguém espera.",
            ],
          },
          {
            titulo: "Passa para quem resolve",
            icone: "rota",
            itens: [
              "Transfere para um colega que está online ou encaminha para outra equipe.",
              "Agenda o retorno com dia, hora e motivo: dez minutos antes, o atendimento volta para a fila.",
              "Liga o atendimento à empresa do cliente, pelo CNPJ ou pelo CPF.",
            ],
          },
          {
            titulo: "Fecha e mede",
            icone: "painel",
            itens: [
              "Finaliza com categoria, problema e solução, com as categorias mais usadas no topo.",
              "Histórico por cliente e por empresa, com busca.",
              "Painel com atendimentos, tempo de espera, ranking da equipe, horários de pico e os assuntos mais comuns.",
            ],
          },
        ]}
        nota="Funciona no navegador do computador e do celular. Cada número é conectado pelo QR Code e continua funcionando no celular. A nossa equipe configura com você."
      />

      <AntesEAgora
        titulo={
          <>
            Três pessoas no mesmo WhatsApp, <Ganho>cada uma com o seu cliente</Ganho>
          </>
        }
        exemplo="Exemplo com dados fictícios de uma loja com vendas, financeiro e suporte."
        antes={[
          "O celular da loja passa de mão em mão o dia inteiro.",
          "A Maria espera 20 minutos, e ninguém vê.",
          "O retorno prometido para as 15h fica num papel e é esquecido.",
        ]}
        agora={[
          "A Ana pega o atendimento da Maria, e ele sai da fila dos outros.",
          "Aos 10 minutos de espera, o atendimento já aparece como atrasado.",
          "O retorno das 15h fica agendado e volta para a fila às 14h50.",
        ]}
        ganho="Atendimento sob controle"
      />

      <Bloco>
        <Secao nome="como-funciona" id="como-funciona" rotuladaPor="t-como-funciona">
          <CabecaDeSecao
            id="t-como-funciona"
            rotulo="Como funciona"
            titulo={
              <>
                A equipe atendendo <Ganho>em três passos</Ganho>
              </>
            }
            texto="A nossa equipe prepara tudo com você. A sua equipe só entra e atende."
          />
          <Corrente
            rotulo="Os três passos para começar"
            etapas={[
              {
                titulo: "A gente prepara a sua empresa",
                texto: "A nossa equipe cria o acesso com as suas equipes e as pessoas de cada uma.",
              },
              {
                titulo: "Você conecta os números",
                texto: "Você lê o QR Code com o celular de cada número da empresa. O celular continua funcionando normalmente.",
              },
              {
                titulo: "A equipe atende pelo navegador",
                texto: "Cada pessoa entra com o próprio login, do computador ou do celular, e você acompanha tudo no painel.",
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
              O GzapOne <Ganho>funcionando</Ganho>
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
            pergunta: "Preciso instalar alguma coisa nos computadores?",
            resposta: "Não. A equipe usa o GzapOne pelo navegador, no computador ou no celular.",
          },
          {
            pergunta: "Dá para usar vários números e várias pessoas?",
            resposta:
              "Sim. Cada número da empresa vira uma equipe, com a sua fila, e cada pessoa entra com o próprio login. O comercial vê com você o tamanho da sua operação.",
          },
          {
            pergunta: "Continuo usando o mesmo número da empresa?",
            resposta: "Sim. O número é conectado pelo QR Code e continua funcionando no celular.",
          },
          {
            pergunta: "Tem robô que responde sozinho?",
            resposta:
              "Não. O GzapOne é para a sua equipe atender. Só a saudação e a mensagem final são automáticas. Para respostas com inteligência artificial,",
            link: { texto: "conheça o Atendente de IA", href: "/solucoes/atendente-de-ia" },
          },
          {
            pergunta: "Preciso ter o sistema German Tech?",
            resposta: "Não. O GzapOne não depende do sistema German Tech.",
          },
          {
            pergunta: "Faz disparo em massa?",
            resposta: "Não. O GzapOne é para a sua equipe atender quem chama a empresa.",
          },
          {
            pergunta: "Os atendentes podem usar pelo celular?",
            resposta: "Sim, pelo navegador do celular. O aviso de cliente esperando aparece no computador de quem atende.",
          },
        ]}
      />

      <Bloco>
        <FechoDoProduto
          pergunta="Quer ver o GzapOne funcionando na sua empresa?"
          botao="Solicite sua demonstração"
          origem={`${ORIGEM} · Fecho`}
          assunto={ASSUNTO}
        />
      </Bloco>
    </div>
  );
}
