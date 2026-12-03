/**
 * VENDA PELA INTERNET (/solucoes/venda-online). Texto: C:\temp\site-2027\conteudo\venda-online.md.
 * Regra: só Mercado Livre, Shopee, TikTok Shop, catálogo on-line e cardápio on-line
 * (integracoes.json). Amazon e Nuvemshop NÃO aparecem em texto, chip, logo,
 * legenda nem imagem: o vídeo de Marketplaces começa em 0:13 (a abertura cita a
 * Amazon, pendência 46) e usa a capa de marca em CSS (a capa própria mostra a
 * Amazon na lista de pedidos). A tela "marketplaces-pedidos" também não entra.
 * Padrões seguros (pendencias.md): sem o bloco do atendente de IA (23); sem o
 * dado da ABIACOM (só números aprovados); sem depoimento (56).
 */
import { Fecho } from "@/components/blocos/Fecho";
import { Chip, Ganho, Rotulo } from "@/components/marca/pecas";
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
import { capaDo, capitulos, refVideo } from "@/components/paginas-negocio/apoio";
import { integracoesPublicadas, rota, videoPorId, type Video } from "@/lib/dados";
import { aplicativo, videoObjeto } from "@/lib/jsonld";
import { RevelarAoRolar } from "@/components/paginas-negocio/Revelar";
import { metadadosDaRota } from "@/lib/seo";

const CAMINHO = "/solucoes/venda-online";
const ORIGEM = "Venda pela internet";
const DESCRICAO = "Mercado Livre, Shopee, TikTok Shop e a sua loja on-line com um estoque só, pedido entrando pronto e nota fiscal em lote.";

export const metadata = metadadosDaRota(CAMINHO, {
  titulo: "Integração Mercado Livre, Shopee e TikTok Shop",
  descricao: DESCRICAO,
  imagem: { url: "/og/venda-online.jpg", width: 1200, height: 630, alt: "Sistema para vender na internet da German Tech" },
});

const MARKETPLACES = "Id2-F8ENkx0";
const CATALOGO = "GXko7xXw_ls";
/** a abertura do vídeo de Marketplaces (0:00–0:13) cita um canal ainda não liberado */
const INICIO_MARKETPLACES = 13;

/** VideoObject do vídeo de Marketplaces sem a abertura e sem a capa própria (as duas mostram um canal ainda não liberado). */
function marketplacesSemAbertura(): Video {
  const v = videoPorId(MARKETPLACES);
  return { ...v, capa: undefined, capitulos: v.capitulos.filter((c) => c.inicio >= INICIO_MARKETPLACES) } as unknown as Video;
}

/** canais anunciados: só o que está em produção e publicado (integracoes.json) */
const CANAIS = integracoesPublicadas.filter((i) => i.categoria === "marketplace").map((i) => i.nome);

export default function VendaOnline() {
  const r = rota(CAMINHO);
  return (
    <div className="pn-pagina">
      <RevelarAoRolar />
      <JsonLd dados={aplicativo({ nome: "German Tech para vender na internet", descricao: DESCRICAO, caminho: CAMINHO })} />
      <JsonLd dados={videoObjeto(marketplacesSemAbertura(), CAMINHO)} />
      <JsonLd dados={videoObjeto(videoPorId(CATALOGO), CAMINHO)} />

      <Abertura
        marcas={["mercado-livre", "shopee", "tiktok-shop"]}
        trilha={{ nome: r.nome, caminho: CAMINHO }}
        rotulo={<Rotulo>Soluções // Venda pela internet</Rotulo>}
        pergunta={
          <>
            O seu concorrente vende até de madrugada. <strong>E a sua loja?</strong>
          </>
        }
        titulo={
          <>
            Venda na internet com <Ganho>um estoque só</Ganho> e a nota saindo do mesmo lugar
          </>
        }
        apoio={`${CANAIS.join(", ").replace(/, ([^,]*)$/, " e $1")} e a sua loja on-line dentro do German Tech. O pedido entra pronto, o estoque baixa em todos os canais e a nota sai em lote.`}
        acoes={
          <>
            <BotaoDemonstracao />
            <BotaoVideo video={refVideo(MARKETPLACES, INICIO_MARKETPLACES)} texto="Ver funcionando" tamanho="grande" extra="2:13" />
          </>
        }
        palco={
          <Palco
            principal="catalogo-online-celular"
            retrato
            virada={{ dor: "Três painéis abertos?", ganho: "Tudo numa tela" }}
            extra={
              <ul className="pn-canais" aria-label="Canais ligados ao mesmo estoque do German Tech">
                {[...CANAIS, "Loja on-line"].map((c) => (
                  <li key={c}>
                    <Chip pequeno>{c}</Chip>
                  </li>
                ))}
                <li className="pn-canais__nucleo">
                  <Rotulo>Um estoque só</Rotulo>
                </li>
              </ul>
            }
          />
        }
        variedade={[
          "Loja de roupas e calçados",
          "Cosméticos e perfumaria",
          "Autopeças",
          "Personalizados e brindes",
          "Confeitaria sob encomenda",
          "+ quem já vende em marketplace",
        ]}
      />

      <Dores
        rotulo="Você se reconhece?"
        titulo={
          <>
            Vender em vários lugares <Ganho>sem virar bagunça</Ganho>
          </>
        }
        itens={[
          {
            dor: "Três painéis abertos?",
            solucao: "Mercado Livre, Shopee e TikTok Shop numa tela só, dentro do sistema que você já usa no balcão.",
            ganho: "Tudo numa tela",
          },
          {
            dor: "Vendeu o que não tinha?",
            solucao: "Um estoque só. Vendeu em qualquer canal, baixa no German Tech. No Mercado Livre e no TikTok Shop, o anúncio se atualiza sozinho.",
            ganho: "Nada vendido sem ter",
          },
          {
            dor: "Nota uma por uma?",
            solucao: "Notas de todos os marketplaces de uma vez. No Mercado Livre e na Shopee, a nota sobe sozinha para o pedido.",
            ganho: "Nota em lote",
          },
          {
            dor: "Nota em venda cancelada?",
            solucao: "Na emissão em lote, o sistema confere a venda no marketplace. Pedido cancelado fica bloqueado.",
            ganho: "Sem nota à toa",
          },
          {
            dor: "Cliente pedindo foto e preço no WhatsApp?",
            solucao: "Mande o link da sua loja on-line: produtos, preços e estoque que já estão no sistema.",
            ganho: "Venda às dez da noite",
          },
        ]}
        acao={<BotaoQueroVer />}
      />

      <Funcoes
        fundo="papel"
        rotulo="Funções"
        titulo={
          <>
            Marketplaces e loja on-line <Ganho>no mesmo sistema</Ganho>
          </>
        }
        grupos={[
          {
            titulo: "Marketplaces: conectar e vender",
            icone: "link",
            itens: [
              "Conecte a sua conta com um clique e autorize no próprio marketplace.",
              "Ligue cada anúncio ao seu produto, até por cor e tamanho.",
              "Venda de anúncio sem vínculo não entra pela metade: fica separada, com aviso.",
              "O pedido chega com cliente, endereço, frete, pagamento e a tarifa do marketplace.",
            ],
            video: refVideo(MARKETPLACES, 23),
          },
          {
            titulo: "Marketplaces: nota, etiqueta e relatório",
            icone: "nota",
            itens: [
              "No TikTok Shop o pedido entra sozinho; nos outros, um clique em buscar.",
              "Notas e etiquetas de envio de uma vez, direto do sistema.",
              "No Mercado Livre: publique, pause e reative anúncios e responda perguntas sem sair do sistema.",
              "Relatório do que vendeu em cada marketplace, com a tarifa de cada venda.",
            ],
            video: refVideo(MARKETPLACES, 70),
          },
          {
            titulo: "Loja on-line: a sua vitrine num link",
            icone: "loja",
            itens: [
              "Um link da sua loja para mandar no WhatsApp, no Instagram e no status.",
              "Com a cara da sua loja: cores, título, destaques e ordem da vitrine, pelo celular ou pelo computador.",
              "Produtos, fotos, preços, promoções e estoque vêm do German Tech, sem cadastrar de novo.",
            ],
            video: refVideo(CATALOGO, 65),
          },
          {
            titulo: "Loja on-line: o pedido chega pronto",
            icone: "venda",
            itens: [
              "O cliente escolhe retirar ou receber e diz como vai pagar: dinheiro com troco, Pix ou cartão.",
              "Um clique e vira pedido de venda, com o estoque reservado.",
              "Trabalha sob encomenda? O produto sem estoque aparece como “Sob encomenda”.",
              "Quem prefere conversar manda o carrinho pronto para o WhatsApp do vendedor.",
            ],
            video: refVideo(CATALOGO, 198),
          },
        ]}
      />

      <AntesEAgora
        titulo="A última jaqueta, vendida duas vezes"
        exemplo="Exemplo com dados fictícios de uma loja de roupas."
        antes={[
          "A última jaqueta M vende no Mercado Livre às 10h e na Shopee às 11h.",
          "Um cliente fica sem produto, e você leva a reclamação.",
          "A nota de cada pedido sai uma por uma.",
        ]}
        agora={["Vendeu no Mercado Livre: o estoque baixa no German Tech.", "O anúncio se atualiza sozinho.", "As notas do dia saem de uma vez."]}
        ganho="Vender como as grandes lojas"
      />

      <SecaoDeVideo
        rotulo="Vídeos"
        titulo="Dois vídeos, dois jeitos de vender"
        videos={[
          {
            titulo: "Marketplaces: Mercado Livre, Shopee e TikTok Shop",
            video: refVideo(MARKETPLACES, INICIO_MARKETPLACES),
            capa: null,
            capitulos: capitulos(MARKETPLACES, [
              [13, "Tudo dentro do German Tech"],
              [23, "Conectar e vincular os anúncios"],
              [35, "Pedido sem vínculo não entra pela metade"],
              [46, "Pedidos que chegam prontos"],
              [59, "Três vendas na mesma lista"],
              [70, "Notas e etiquetas de uma vez"],
              [83, "Venda cancelada não recebe nota"],
              [93, "Um estoque só"],
              [103, "Mercado Livre vai além e relatório"],
            ]),
          },
          {
            titulo: "A sua loja on-line num link",
            video: refVideo(CATALOGO),
            capa: capaDo(CATALOGO),
            capitulos: capitulos(CATALOGO, [
              [14, "Onde o seu cliente procura primeiro?"],
              [65, "A loja on-line com a cara da sua loja"],
              [97, "WhatsApp sem catálogo"],
              [121, "Faça a conta"],
              [133, "Sem programar e sem cadastro novo"],
              [175, "Domingo à noite, loja fechada"],
              [198, "O pedido chega: 1 clique para aceitar"],
              [226, "Sob encomenda e carrinho pelo WhatsApp"],
              [251, "Junta tudo: o que você ganha"],
            ]),
          },
        ]}
      />

      <PacoteRecomendado
        titulo={
          <>
            O pacote <Ganho>do seu jeito de vender</Ganho>
          </>
        }
        texto={[
          "Quem vende só em marketplace não precisa do mesmo pacote de quem tem loja e catálogo. A gente monta o seu.",
          "Valor sob medida para o seu volume de pedidos. Você paga pelo que usa.",
        ]}
        opcoes={[
          { pacote: "completo", destaque: true, texto: "Caixa, estoque, nota e financeiro para saber quanto sobra depois das tarifas." },
          { pacote: "premium", texto: "Tudo do Completo + Automação de WhatsApp para campanha e aviso de pedido." },
        ]}
        turbinas={[`Marketplaces: ${CANAIS.join(", ").replace(/, ([^,]*)$/, " e $1")}`, "Catálogo on-line: a sua loja num link"]}
        origem={ORIGEM}
        especialista="venda on-line"
        segmentoConfigurador="internet"
      />

      <Equipe
        titulo={
          <>
            A gente <Ganho>conecta com você</Ganho>
          </>
        }
        itens={[
          { icone: "link", texto: "A nossa equipe conecta as suas contas e ajuda a vincular os anúncios." },
          { icone: "nota", texto: "A parte fiscal da nota de cada marketplace fica configurada." },
          { icone: "fone", texto: "Treinamento gratuito e suporte todo dia até as 22h." },
        ]}
        foto="equipe-geral-15-anos"
      />

      <Perguntas
        rotulo="Perguntas de quem vende on-line"
        titulo="O que todo vendedor pergunta antes"
        itens={[
          {
            pergunta: "Já uso um hub de marketplaces.",
            resposta: "O hub liga o anúncio. No German Tech, o mesmo sistema do balcão emite a nota, baixa o estoque e mostra quanto sobrou depois da tarifa.",
          },
          { pergunta: "Meus anúncios têm cor e tamanho.", resposta: "Você liga cada variação ao produto certo, com sugestão pelo código." },
          {
            pergunta: "E se entrar venda de um anúncio que eu não liguei?",
            resposta: "Ela não entra pela metade: fica separada, com aviso, e vira venda depois do vínculo.",
          },
          { pergunta: "Preciso de um site próprio?", resposta: "Não. O catálogo on-line já é a sua loja num link, com a cara da sua loja." },
          { pergunta: "Tenho loja física também.", resposta: "Melhor ainda: balcão, marketplace e catálogo usam o mesmo estoque." },
          {
            pergunta: "Quais marketplaces vocês integram?",
            resposta: `Hoje: ${CANAIS.join(", ").replace(/, ([^,]*)$/, " e $1")}. Vende em outro? Conte para a gente.`,
          },
        ]}
      />

      <Bloco>
        <Fecho publico="novos" origem={`${ORIGEM} · Fecho`} />
      </Bloco>
    </div>
  );
}
