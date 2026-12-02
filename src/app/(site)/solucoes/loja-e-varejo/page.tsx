/**
 * LOJA E VAREJO (/solucoes/loja-e-varejo). Texto: C:\temp\site-2027\conteudo\loja-e-varejo.md.
 * Fórmula das páginas de negócio (src/components/paginas-negocio): dor do dono →
 * a German Tech resolve → antes × agora → vídeo → pacote → equipe → perguntas →
 * fecho só para quem ainda não é cliente.
 * Padrões seguros (pendencias.md): maquininha só Stone (37); sem contagem pelo
 * celular (40); sem a pergunta da internet caindo (39); sem depoimento (52).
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

const CAMINHO = "/solucoes/loja-e-varejo";
const ORIGEM = "Loja e varejo";
const DESCRICAO =
  "Sistema para loja de roupas, calçados, material de construção, pet shop e mais: caixa rápido, estoque que bate, etiqueta pronta e nota na hora.";

export const metadata = metadadosDaRota(CAMINHO, {
  titulo: "Sistema para loja: caixa, estoque e nota",
  descricao: DESCRICAO,
  imagem: { url: "/og/loja-e-varejo.jpg", width: 1200, height: 630, alt: "Sistema para loja e varejo da German Tech" },
});

const DEMO = "mG36BchA98g";

export default function LojaEVarejo() {
  const r = rota(CAMINHO);
  return (
    <div className="pn-pagina">
      <RevelarAoRolar />
      <JsonLd dados={aplicativo({ nome: "German Tech para loja e varejo", descricao: DESCRICAO, caminho: CAMINHO })} />
      {[DEMO, "I4QLknfe_yY", "lKTUNE41Wbo", "GXko7xXw_ls"].map((id) => (
        <JsonLd key={id} dados={videoObjeto(videoPorId(id), CAMINHO)} />
      ))}

      <Abertura
        trilha={{ nome: r.nome, caminho: CAMINHO }}
        rotulo={<Rotulo>Soluções // Loja e varejo</Rotulo>}
        pergunta={
          <>
            Sábado de manhã, fila no caixa e o cliente perguntando se tem o tamanho 40. <strong>Você sabe se tem?</strong>
          </>
        }
        titulo={
          <>
            Sistema para loja: caixa, estoque e nota <Ganho>num lugar só</Ganho>
          </>
        }
        apoio="O caixa anda, o estoque baixa sozinho e a nota sai na hora. E no fim do dia você sabe quanto vendeu e quanto sobrou."
        acoes={
          <>
            <BotaoDemonstracao />
            <BotaoVideo video={refVideo(DEMO, 71)} texto="Ver funcionando" tamanho="grande" extra="9:55" />
          </>
        }
        palco={
          <Palco
            principal="painel-do-gestor-computador"
            celular="nota-fiscal-nfce-no-celular"
            celularLargo
            virada={{ dor: "Fila no caixa?", ganho: "Fila andando" }}
          />
        }
        variedade={[
          "Roupas e calçados",
          "Material de construção",
          "Ferragens e tintas",
          "Pet shop",
          "Cosméticos e perfumaria",
          "Papelaria",
          "Brinquedos",
          "Bicicletaria",
          "Adega",
          "Autopeças",
          "+ a sua loja",
        ]}
      />

      <Dores
        rotulo="Você se reconhece?"
        titulo={
          <>
            O que trava a sua loja <Ganho>tem solução</Ganho>
          </>
        }
        itens={[
          {
            dor: "Fila no caixa?",
            solucao: "Caixa rápido, várias formas de pagamento na mesma venda e a maquininha integrada: o valor vai sozinho, ninguém digita.",
            ganho: "Fila andando",
          },
          {
            dor: "Estoque que não bate?",
            solucao: "Vendeu, baixou. A nota de compra do fornecedor atualiza custo, preço e estoque de uma vez.",
            ganho: "Estoque que bate",
          },
          {
            dor: "Grade de tamanho e cor?",
            solucao: "Cada tamanho e cor com o seu estoque. Você sabe na hora se tem o 40 azul.",
            ganho: "Nada vendido sem ter",
          },
          {
            dor: "Remarcação à mão?",
            solucao: "Modelos de etiqueta prontos. O sistema imprime só as etiquetas dos produtos que mudaram de preço.",
            ganho: "Etiqueta pronta",
          },
          {
            dor: "Fiado no caderno?",
            solucao: "Crediário e crédito do cliente no sistema. O painel mostra quem deve, quanto e desde quando.",
            ganho: "Dinheiro parado volta",
          },
        ]}
        acao={<BotaoQueroVer />}
      />

      <Funcoes
        fundo="papel"
        rotulo="Funções"
        titulo={
          <>
            Tudo o que a sua loja usa, <Ganho>ligado</Ganho>
          </>
        }
        texto="Cada parte conversa com a outra. Você não digita a mesma coisa duas vezes."
        grupos={[
          {
            titulo: "No caixa",
            icone: "caixa",
            itens: [
              "Dois modelos de caixa: o Ponto de Venda e o PDV Web, no navegador.",
              "Várias formas de pagamento na mesma venda, vale-compra e crédito do cliente.",
              "Maquininha integrada (TEF) com a Stone: o valor vai sozinho.",
              "NFC-e na hora, por e-mail e pelo WhatsApp.",
            ],
            video: refVideo(DEMO, 95),
          },
          {
            titulo: "No estoque",
            icone: "estoque",
            itens: [
              "Grade de tamanho e cor.",
              "Nota de compra que atualiza custo, preço e estoque e já gera as etiquetas.",
              "Lista de compras e histórico de cada fornecedor.",
            ],
            video: refVideo(DEMO, 266),
          },
          {
            titulo: "Na venda",
            icone: "venda",
            itens: [
              "Orçamento, pedido, condicional e troca.",
              "Crediário e crédito do cliente.",
              "Cadastro rápido de cliente pelo CNPJ e de produto com preço que dá lucro.",
            ],
            video: refVideo(DEMO, 300),
          },
          {
            titulo: "Na gestão",
            icone: "painel",
            itens: [
              { texto: "Financeiro: contas a pagar e a receber, fluxo de caixa e DRE.", pacote: "Completo" },
              "Painel do Gestor no computador e no celular: o que vendeu, o que sobrou e o que precisa da sua atenção.",
              { texto: "Automação de WhatsApp: aniversário, campanha e cobrança, do número da loja.", pacote: "Premium" },
            ],
            tela: "financeiro-contas-e-fluxo-de-caixa",
            video: refVideo(DEMO, 488),
          },
        ]}
      />

      <AntesEAgora
        titulo="Chegou mercadoria nova. E agora?"
        exemplo="Exemplo com dados fictícios de uma loja de material de construção."
        antes={["Preço novo escrito à mão em 80 etiquetas, uma por uma.", "A tarde inteira vai embora nisso.", "O estoque só confere no fim do mês."]}
        agora={[
          "A nota de compra do fornecedor entra no sistema.",
          "Custo e preço se atualizam, e as 80 etiquetas saem prontas na impressora.",
          "O estoque já está certo.",
        ]}
        ganho="Uma tarde de volta"
      />

      <SecaoDeVideo
        rotulo="Vídeo"
        titulo="A loja inteira em 10 minutos"
        texto="A demonstração completa mostra a loja funcionando, do caixa ao Painel do Gestor. Pule para o que importa para você."
        videos={[
          {
            video: refVideo(DEMO),
            capa: capaDo(DEMO),
            capitulos: capitulos(DEMO, [
              [71, "Caixa: abrir e fechar"],
              [95, "Venda e nota no caixa"],
              [141, "Formas de pagamento"],
              [152, "Maquininha integrada"],
              [229, "Cadastro de cliente e produto"],
              [243, "Etiquetas e promoções"],
              [266, "Nota de compra"],
              [283, "Estoque"],
              [353, "Se adapta ao seu ramo"],
              [488, "Painel do Gestor"],
            ]),
          },
        ]}
        apoio={[
          { video: refVideo("I4QLknfe_yY"), capa: capaDo("I4QLknfe_yY"), resumo: resumoDo("I4QLknfe_yY") },
          { video: refVideo("lKTUNE41Wbo"), capa: capaDo("lKTUNE41Wbo"), titulo: "PDV Totem: autoatendimento", resumo: resumoDo("lKTUNE41Wbo") },
          {
            video: refVideo("GXko7xXw_ls", 65),
            capa: capaDo("GXko7xXw_ls"),
            titulo: "Catálogo on-line: a sua loja num link",
            resumo: "Produtos, preços e estoque do sistema num link para mandar no WhatsApp.",
          },
        ]}
      />

      <PacoteRecomendado
        titulo={
          <>
            O pacote certo <Ganho>para a sua loja</Ganho>
          </>
        }
        texto={[
          "O pacote da loja não é o do restaurante. É montado para quem vende no balcão.",
          "Valor sob medida para o seu tamanho. Você paga pelo que usa.",
        ]}
        opcoes={[
          { pacote: "basico", texto: "Para quem está começando: caixa, estoque, etiquetas, orçamento e nota." },
          { pacote: "completo", destaque: true, texto: "Para ter a loja inteira na mão: tudo do Básico + financeiro, boletos e o Painel do Gestor completo." },
          { pacote: "premium", texto: "Para vender e cobrar no automático: tudo do Completo + Automação de WhatsApp." },
        ]}
        turbinas={["Maquininha integrada (TEF)", "Catálogo on-line", "Marketplaces", "PDV Totem (autoatendimento)"]}
        origem={ORIGEM}
        especialista="lojas"
        segmentoConfigurador="loja"
      />

      <Equipe
        titulo={
          <>
            Do primeiro dia <Ganho>ao sábado à noite</Ganho>
          </>
        }
        itens={[
          { icone: "nota", texto: "A parte fiscal fica configurada pela nossa equipe." },
          { icone: "estoque", texto: "A gente traz os seus produtos e clientes do sistema antigo." },
          { icone: "usuario", texto: "Treinamento gratuito, na rotina da sua loja." },
          { icone: "relogio", texto: "Suporte todo dia até as 22h, inclusive fim de semana e feriado." },
        ]}
        foto="equipe-suporte-1"
      />

      <Perguntas
        rotulo="Perguntas de dono de loja"
        titulo="Antes de trocar, todo dono pergunta"
        itens={[
          {
            pergunta: "Já uso a maquininha com app. Preciso de sistema?",
            resposta:
              "A maquininha recebe. O German Tech mostra quanto sobrou, baixa o estoque e emite a nota. E pode ligar a maquininha ao caixa, sem digitar valor.",
          },
          {
            pergunta: "Tenho muitos produtos. Vou ter que cadastrar tudo?",
            resposta: "Não. A nossa equipe traz os produtos do sistema antigo. E a nota de compra atualiza custo, preço e estoque.",
          },
          {
            pergunta: "Minha loja é pequena demais para sistema.",
            resposta: "Tem pacote para quem está começando. Comece pelo Básico e ative o resto quando crescer.",
          },
          {
            pergunta: "Vou ter que treinar todo mundo?",
            resposta: "O treinamento é gratuito, na rotina real da sua loja. Se entrar funcionário novo, a gente ajuda de novo.",
          },
          {
            pergunta: "Vendo também no Mercado Livre.",
            resposta: "O mesmo estoque serve o balcão e a internet. Veja como funciona na página",
            link: { texto: "Venda pela internet", href: "/solucoes/venda-online" },
          },
        ]}
      />

      <Bloco>
        <Fecho publico="novos" origem={`${ORIGEM} · Fecho`} />
      </Bloco>
    </div>
  );
}
