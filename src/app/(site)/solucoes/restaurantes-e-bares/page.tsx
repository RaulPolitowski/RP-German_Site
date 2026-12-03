/**
 * RESTAURANTES E BARES (/solucoes/restaurantes-e-bares) — German Tech Gourmet.
 * Texto: C:\temp\site-2027\conteudo\restaurantes-e-bares.md. Acento laranja do
 * Gourmet (só aqui e no chip Gourmet); a logo continua a German Tech.
 * Variedade: restaurante, bar, lanchonete, hamburgueria, cafeteria, pizzaria.
 * Padrões seguros (pendencias.md): sem impressoras configuradas pela equipe nem
 * requisitos do celular (41); Automação de WhatsApp fora das turbinas do Gourmet
 * (9); sem depoimento (53).
 */
import { Fecho } from "@/components/blocos/Fecho";
import { Ganho, Rotulo } from "@/components/marca/pecas";
import { JsonLd } from "@/components/seo/JsonLd";
import { PacoteRecomendado } from "@/components/paginas-negocio/Pacote";
import {
  Abertura,
  AntesEAgora,
  BotaoDemonstracao,
  BotaoQueroVer,
  ChipGourmet,
  Dores,
  Equipe,
  Funcoes,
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

const CAMINHO = "/solucoes/restaurantes-e-bares";
const ORIGEM = "Restaurantes e bares";
const DESCRICAO =
  "Mapa de mesas, comanda eletrônica, pedido na cozinha e no bar, divisão de conta, cardápio digital e iFood. Para restaurante, bar, lanchonete e mais.";

export const metadata = metadadosDaRota(CAMINHO, {
  titulo: "Sistema para restaurante e bar | German Tech Gourmet",
  tituloAbsoluto: true,
  descricao: DESCRICAO,
  imagem: { url: "/og/restaurantes-e-bares.jpg", width: 1200, height: 630, alt: "German Tech Gourmet: sistema para restaurante e bar" },
});

const GOURMET = "hwVgXrbGw0g";
const COMANDA = "nkt1XXq5AYM";
const IFOOD = "H7x7uiM1Fq4";

export default function RestaurantesEBares() {
  const r = rota(CAMINHO);
  return (
    <div className="pn-pagina" data-acento="gourmet">
      <RevelarAoRolar />
      <JsonLd dados={aplicativo({ nome: "German Tech Gourmet", descricao: DESCRICAO, caminho: CAMINHO })} />
      {[GOURMET, COMANDA, IFOOD].map((id) => (
        <JsonLd key={id} dados={videoObjeto(videoPorId(id), CAMINHO)} />
      ))}

      <Abertura
        marcas={["ifood"]}
        trilha={{ nome: r.nome, caminho: CAMINHO }}
        rotulo={
          <>
            <ChipGourmet pequeno />
            <Rotulo>Restaurantes e bares</Rotulo>
          </>
        }
        pergunta={
          <>
            Sexta à noite, casa cheia. <strong>Quantos pedidos saem errados da cozinha?</strong>
          </>
        }
        titulo={
          <>
            Sistema para restaurante e bar: da mesa ao delivery, <Ganho>sem bloquinho</Ganho>
          </>
        }
        apoio="Mesa, comanda eletrônica, cozinha, bar, delivery e iFood no mesmo sistema. No mesmo caixa e no mesmo estoque."
        acoes={
          <>
            <BotaoDemonstracao />
            <BotaoVideo video={refVideo(GOURMET)} texto="Ver funcionando" tamanho="grande" extra="3:20" />
          </>
        }
        palco={
          <Palco
            principal="gourmet-mapa-de-mesas"
            celular="comanda-eletronica-celular"
            virada={{ dor: "Pedido errado na cozinha?", ganho: "Pedido certo na cozinha" }}
          />
        }
        variedade={["Restaurante", "Bar", "Lanchonete", "Hamburgueria", "Cafeteria", "Pizzaria", "Sorveteria", "+ o seu negócio de alimentação"]}
      />

      <Dores
        rotulo="Horário de pico"
        titulo={
          <>
            O pico de movimento <Ganho>sem confusão</Ganho>
          </>
        }
        itens={[
          {
            dor: "Pedido errado na cozinha?",
            solucao: "O garçom lança na mesa, no celular. O pedido sai na cozinha e no bar, cada setor com o que é seu.",
            ganho: "Pedido certo na cozinha",
          },
          {
            dor: "Mesa esquecida?",
            solucao: "Mapa de mesas: livre, ocupada ou reservada, de uma olhada. E a cozinha vê o tempo de espera de cada item.",
            ganho: "Toda mesa à vista",
          },
          {
            dor: "Conta que não fecha?",
            solucao: "Divisão por item, transferência e junção de mesas, taxa de serviço e várias formas de pagamento.",
            ganho: "Conta que fecha certo",
          },
          {
            dor: "Item cancelado sem você saber?",
            solucao: "Item estornado fica riscado na conta. Se você quiser, cancelar só com a senha do gerente.",
            ganho: "Controle na sua mão",
          },
          {
            dor: "Delivery bagunçado?",
            solucao: "iFood, cardápio digital e pedido por telefone no mesmo painel, com o motoboy e o acerto no fim da noite.",
            ganho: "Delivery que anda sozinho",
          },
        ]}
        acao={<BotaoQueroVer />}
      />

      <Funcoes
        fundo="papel"
        rotulo="Funções"
        titulo={
          <>
            Da mesa ao caixa, <Ganho>tudo ligado</Ganho>
          </>
        }
        grupos={[
          {
            titulo: "Mesas e comandas",
            icone: "mesa",
            itens: [
              "Mapa de mesas: livre, ocupada ou reservada.",
              "Reserva de mesa com nome e horário.",
              "Comanda por mesa, comanda individual (cartão de consumo) e conta avulsa com o nome do cliente.",
            ],
            video: refVideo(GOURMET, 30),
          },
          {
            titulo: "Comanda eletrônica no celular do garçom",
            icone: "celular",
            itens: [
              "Adicionais, item sem ingrediente e observação. O adicional obrigatório não deixa esquecer.",
              "Tem pizza? Também: tamanho, sabores e borda.",
              "Funciona no Wi-Fi do seu estabelecimento, com o usuário de cada garçom.",
            ],
            video: refVideo(COMANDA, 52),
          },
          {
            titulo: "Cozinha e bar",
            icone: "cozinha",
            itens: ["O pedido sai direto em cada setor, com a mesa e o nome do garçom.", "Tela de preparo com o tempo de espera de cada item."],
            video: refVideo(GOURMET, 72),
          },
          {
            titulo: "Conta, caixa e controle",
            icone: "caixa",
            itens: [
              "Taxa de serviço configurável, divisão por item, transferência e junção de mesas.",
              "Nota fiscal na hora e várias formas de pagamento.",
              "Relatórios do que foi vendido, do que foi cancelado e do tempo de preparo.",
              "Mesa, balcão, cardápio digital e iFood no mesmo caixa e no mesmo estoque.",
            ],
            video: refVideo(GOURMET, 79),
          },
        ]}
        nota="Os avisos pelo WhatsApp, a senha do gerente e a taxa de entrega por bairro dependem da configuração da sua empresa. A nossa equipe configura com você."
      />

      <AntesEAgora
        titulo="Sexta, 21h, casa cheia"
        exemplo="Exemplo com dados fictícios de uma lanchonete com 18 mesas."
        antes={[
          "O garçom anota no bloquinho, vai até a cozinha e volta.",
          "A porção da mesa 12 nunca foi lançada.",
          "No fim da noite, a conta da mesa 7 não bate.",
        ]}
        agora={["O garçom lança na mesa, no celular.", "O pedido sai na cozinha e no bar na hora.", "A conta já está somada quando o cliente pede."]}
        ganho="Casa cheia sem confusão"
      />

      <SecaoDeVideo
        rotulo="Vídeos"
        titulo={
          <>
            Uma noite de casa cheia, <Ganho>da mesa ao delivery</Ganho>
          </>
        }
        videos={[
          {
            video: refVideo(GOURMET),
            capa: capaDo(GOURMET),
            capitulos: capitulos(GOURMET, [
              [0, "Para quem é"],
              [17, "Tudo o que tem no sistema"],
              [30, "Mapa de mesas e reserva"],
              [49, "Comanda eletrônica"],
              [72, "Cozinha: tela de preparo"],
              [79, "A conta: dividir, transferir e fechar"],
              [103, "Cardápio digital"],
              [121, "iFood integrado"],
              [128, "Delivery e motoboys"],
              [150, "Caixa, controle e relatórios"],
              [169, "Suporte até as 22h"],
            ]),
          },
        ]}
        apoio={[
          { video: refVideo(COMANDA), capa: capaDo(COMANDA), resumo: resumoDo(COMANDA) },
          { video: refVideo(IFOOD), capa: capaDo(IFOOD), resumo: resumoDo(IFOOD) },
        ]}
      />

      <PacoteRecomendado
        titulo={
          <>
            O pacote Gourmet, feito <Ganho>para alimentação</Ganho>
          </>
        }
        texto={[
          "O pacote do seu restaurante não é o pacote da loja do vizinho.",
          "O Gourmet já vem com mesas, comanda eletrônica, cozinha e bar, delivery, iFood e cardápio digital.",
          "Valor sob medida para o tamanho do seu negócio. Você paga pelo que usa.",
        ]}
        opcoes={[
          {
            pacote: "gourmet",
            destaque: true,
            texto: "Para restaurante, bar, lanchonete, hamburgueria, cafeteria e pizzaria. Tudo o que o salão, a cozinha e o delivery usam, no mesmo sistema.",
            itens: ["Mesas", "Comanda eletrônica", "Cozinha e bar", "Delivery e iFood", "Cardápio digital", "Caixa, estoque e nota fiscal"],
          },
        ]}
        turbinas={["Maquininha integrada (TEF)"]}
        origem={ORIGEM}
        especialista="restaurantes"
        segmentoConfigurador="alimentacao"
      />

      <Equipe
        titulo={
          <>
            Sexta à noite <Ganho>tem suporte</Ganho>
          </>
        }
        itens={[
          { icone: "fone", texto: "Suporte todo dia até as 22h, inclusive fim de semana e feriado." },
          { icone: "nota", texto: "A nossa equipe configura a parte fiscal e o cardápio com você." },
          { icone: "capelo", texto: "Treinamento gratuito para você e para os garçons." },
        ]}
        foto="equipe-suporte-4"
      />

      <Perguntas
        rotulo="Perguntas de dono de restaurante"
        titulo="O que todo dono pergunta antes"
        itens={[
          {
            pergunta: "Meus garçons não sabem usar sistema.",
            resposta: "Se ele usa WhatsApp, usa a comanda eletrônica. O treinamento é gratuito, na rotina do seu negócio.",
          },
          {
            pergunta: "Já vendo no iFood pelo tablet.",
            resposta: "Com a integração, o pedido do iFood entra no mesmo caixa e no mesmo estoque. Ninguém digita de novo.",
          },
          {
            pergunta: "E a cozinha e o bar?",
            resposta:
              "Cada setor recebe só o que é seu: o pedido sai na cozinha e no bar com a mesa e o nome do garçom, e a tela de preparo mostra o tempo de espera.",
          },
          {
            pergunta: "O cliente quer dividir a conta.",
            resposta: "Divida por item, transfira ou junte mesas e feche com várias formas de pagamento.",
          },
          {
            pergunta: "E se der problema no meio do movimento?",
            resposta: "O suporte atende todo dia até as 22h, inclusive fim de semana e feriado.",
          },
        ]}
      />

      <Bloco>
        <Fecho publico="novos" origem={`${ORIGEM} · Fecho`} />
      </Bloco>
    </div>
  );
}
