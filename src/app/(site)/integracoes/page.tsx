/**
 * INTEGRAÇÕES (/integracoes). Texto: C:\temp\site-2027\conteudo\integracoes.md.
 * Regra (decisão 6): só o que o cliente JÁ PODE USAR. A lista de integrações sai
 * do integracoes.json (publicar: true); Amazon, Nuvemshop e Pró-Vendas ficam de
 * fora até serem liberadas; Anota AI não existe. Logos OFICIAIS dos parceiros
 * (pedido do Raul, 03/12/2026) numa placa branca: src/dados/logos-parceiros.json. A capa e a abertura do vídeo de Marketplaces mostram um canal
 * ainda não liberado: aqui o vídeo começa em 0:13 com a capa de marca.
 * Padrões seguros (pendencias.md): maquininha só Stone (37); sem "baixa
 * automática" (38); sem CT-e/MDF-e (14); balança fora (não está no
 * integracoes.json); app Mobile sem dizer pacote (11); sem o dado da Opinion Box (6).
 */
import type { ReactNode } from "react";
import { Fecho } from "@/components/blocos/Fecho";
import { Trilha } from "@/components/blocos/Trilha";
import { Botao } from "@/components/marca/Botao";
import { Icone } from "@/components/marca/Icone";
import { LogoParceiro } from "@/components/marca/LogoParceiro";
import { Secao } from "@/components/marca/Secao";
import { CartaoVidro, Chip, Ganho, Rotulo } from "@/components/marca/pecas";
import { JsonLd } from "@/components/seo/JsonLd";
import { IconeNegocio } from "@/components/paginas-negocio/IconeNegocio";
import { Tela } from "@/components/paginas-negocio/Imagem";
import { CartaoDeIntegracao, Hub, type DadosDoCartao, type GrupoDoHub, type ItemDoHub } from "@/components/paginas-negocio/Integracoes";
import { CabecaDeSecao, Bloco } from "@/components/paginas-negocio/Secoes";
import { BotaoVideo, CartaoVideo } from "@/components/paginas-negocio/Video";
import { capaDo, refVideo, resumoDo } from "@/components/paginas-negocio/apoio";
import { integracoesPublicadas, rota, videoPorId, type Integracao, type Video } from "@/lib/dados";
import { linkComercial, ASSUNTOS } from "@/lib/comercial";
import { aplicativo, videoObjeto } from "@/lib/jsonld";
import { RevelarAoRolar } from "@/components/paginas-negocio/Revelar";
import { metadadosDaRota } from "@/lib/seo";

const CAMINHO = "/integracoes";
const ORIGEM = "Integrações";
const DESCRICAO = "iFood, Mercado Livre, Shopee, TikTok Shop, loja on-line, maquininha, bancos e o seu contador ligados ao mesmo sistema.";

export const metadata = metadadosDaRota(CAMINHO, {
  titulo: "Integrações do German Tech: iFood, marketplaces e mais",
  tituloAbsoluto: true,
  descricao: DESCRICAO,
  imagem: { url: "/og/integracoes.jpg", width: 1200, height: 630, alt: "Integrações do German Tech: tudo ligado ao seu sistema" },
});

const IFOOD = "H7x7uiM1Fq4";
const MARKETPLACES = "Id2-F8ENkx0";
const CATALOGO = "GXko7xXw_ls";
const GOURMET = "hwVgXrbGw0g";
const DEMO = "mG36BchA98g";
const AUTOMACAO = "trX3cZBg-J0";
const EMISSOR = "OnidRiId4PE";
const MOBILE = "zQG1wOX-zOc";
const PAINEL = "I4QLknfe_yY";
const TOTEM = "lKTUNE41Wbo";
const COMANDA = "nkt1XXq5AYM";
/** a abertura do vídeo de Marketplaces (0:00–0:13) cita um canal ainda não liberado */
const INICIO_MARKETPLACES = 13;

const PACOTE_TURBINA = "turbina, a partir do Completo";

/** O que a página diz de cada integração publicada (o QUE entra vem do integracoes.json). */
const CARTOES: Record<string, DadosDoCartao> = {
  ifood: {
    icone: "moto",
    texto:
      "O pedido chega e vira delivery com um clique, com nota, estoque e acerto do motoboy. E os repasses: quanto vendeu, quanto o iFood cobrou e quando cai.",
    pacote: "vem no Gourmet; nos outros, turbina a partir do Completo",
    video: refVideo(IFOOD, 37),
    logos: ["ifood"],
  },
  "mercado-livre": {
    icone: "venda",
    texto: "Pedido pronto, estoque único e nota em lote. Publique, pause e responda perguntas sem sair do sistema.",
    logos: ["mercado-livre"],
    pacote: `Marketplaces (${PACOTE_TURBINA})`,
    video: refVideo(MARKETPLACES, 103),
  },
  shopee: {
    icone: "venda",
    texto: "Pedido com um clique em buscar, estoque único e a nota subindo sozinha para o pedido.",
    logos: ["shopee"],
    pacote: `Marketplaces (${PACOTE_TURBINA})`,
    video: refVideo(MARKETPLACES, 46),
  },
  "tiktok-shop": {
    icone: "venda",
    texto: "O pedido entra sozinho e o anúncio se atualiza com o estoque.",
    logos: ["tiktok-shop"],
    pacote: `Marketplaces (${PACOTE_TURBINA})`,
    video: refVideo(MARKETPLACES, 93),
  },
  "catalogo-online": {
    icone: "link",
    texto: "A sua loja num link, com preço, promoção e estoque do sistema. O pedido chega pronto para virar venda.",
    pacote: `Catálogo on-line (${PACOTE_TURBINA})`,
    video: refVideo(CATALOGO, 65),
  },
  "cardapio-online": {
    nome: "Cardápio digital",
    icone: "cozinha",
    texto: "O cliente pede pelo seu link, com entrega ou retirada, e o pedido chega pronto no caixa e na cozinha.",
    pacote: "vem no Gourmet",
    video: refVideo(GOURMET, 103),
  },
  tef: {
    icone: "maquininha",
    texto: "O valor vai sozinho do caixa para a maquininha da Stone e volta conferido. Ninguém digita valor.",
    logos: ["stone"],
    pacote: PACOTE_TURBINA,
    video: refVideo(DEMO, 152),
  },
  boletos: {
    icone: "financeiro",
    texto: "Boleto direto do contas a receber, nos principais bancos. No Sicredi, também com Pix, pela integração com o banco.",
    pacote: "Completo e Premium",
    rotuloDaLista: "Bancos",
    video: refVideo(DEMO, 392),
  },
};

const NOME_DO_GRUPO: Record<string, string> = {
  delivery: "Delivery",
  marketplace: "Marketplaces",
  "venda-propria": "Venda própria",
  pagamento: "Pagamento",
  banco: "Bancos",
};

function porCategoria(...categorias: string[]): Integracao[] {
  return integracoesPublicadas.filter((i) => categorias.includes(i.categoria) && CARTOES[i.id]);
}

function grupos(categorias: string[]): GrupoDoHub[] {
  return categorias
    .map((c) => ({
      nome: NOME_DO_GRUPO[c],
      itens: porCategoria(c).map((i): ItemDoHub => {
        if (i.id === "tef") return { texto: "Maquininha integrada", logo: "stone" };
        if (i.id === "boletos") return { texto: "Boletos nos principais bancos", casa: "financeiro" };
        // produtos da casa: placa no mesmo formato das logos dos parceiros
        if (i.id === "catalogo-online") return { texto: CARTOES[i.id].nome ?? i.nome, casa: "externo" };
        if (i.id === "cardapio-online") return { texto: CARTOES[i.id].nome ?? i.nome, casa: "talheres" };
        const logo = CARTOES[i.id].logos?.[0];
        return { texto: CARTOES[i.id].nome ?? i.nome, logo, soLogo: Boolean(logo) };
      }),
    }))
    .filter((g) => g.itens.length > 0);
}

/** VideoObject do vídeo de Marketplaces sem a abertura e sem a capa própria. */
function marketplacesSemAbertura(): Video {
  const v = videoPorId(MARKETPLACES);
  return { ...v, capa: undefined, capitulos: v.capitulos.filter((c) => c.inicio >= INICIO_MARKETPLACES) } as unknown as Video;
}

function ListaDeCartoes({ itens, tres }: { itens: Integracao[]; tres?: boolean }) {
  return (
    <ul className={tres ? "pn-integracoes pn-integracoes--3" : "pn-integracoes"}>
      {itens.map((it, i) => {
        const dados = CARTOES[it.id];
        const lista = it.id === "boletos" && "provedores" in it && it.provedores ? [...it.provedores].sort((a, b) => a.localeCompare(b, "pt-BR")) : undefined;
        return <CartaoDeIntegracao key={it.id} integracao={it} dados={lista ? { ...dados, lista } : dados} indice={i} />;
      })}
    </ul>
  );
}

function CartaoDeFuncao({
  titulo,
  icone,
  texto,
  pacote,
  video,
  tela,
  indice,
}: {
  titulo: string;
  icone: DadosDoCartao["icone"];
  texto: ReactNode;
  pacote?: string;
  video?: ReturnType<typeof refVideo>;
  tela?: DadosDoCartao["tela"];
  indice: number;
}) {
  return <CartaoDeIntegracao dados={{ nome: titulo, icone, texto, pacote, video, tela, telaCelular: true, lado: true }} indice={indice} />;
}

export default function Integracoes() {
  const r = rota(CAMINHO);
  const vender = porCategoria("delivery", "marketplace", "venda-propria");
  const receber = porCategoria("pagamento", "banco");
  return (
    <div className="pn-pagina">
      <RevelarAoRolar />
      <JsonLd dados={aplicativo({ nome: "German Tech: integrações", descricao: DESCRICAO, caminho: CAMINHO })} />
      <JsonLd dados={videoObjeto(videoPorId(IFOOD), CAMINHO)} />
      <JsonLd dados={videoObjeto(marketplacesSemAbertura(), CAMINHO)} />
      <JsonLd dados={videoObjeto(videoPorId(CATALOGO), CAMINHO)} />
      <JsonLd dados={videoObjeto(videoPorId(AUTOMACAO), CAMINHO)} />

      {/* ---------- abertura: o hub ---------- */}
      {/* sem <Bloco>: o H1 tem que sair no lugar certo do HTML */}
      <>
        <Secao
          nome="abertura"
          fundo="cinema"
          opcoesCinema={{ grade: true, colchetes: true }}
          espaco="colada"
          rotuladaPor="titulo-pagina"
          className="pn-abertura"
        >
          <div className="pn-abertura__texto" style={{ paddingTop: "clamp(28px, 4.5vw, 64px)" }}>
            <Trilha itens={[{ nome: r.nome, caminho: CAMINHO }]} />
            <Rotulo>Integrações // em produção</Rotulo>
            <p className="pn-abertura__pergunta">
              Quantas vezes por dia alguém digita no sistema <strong>o que já está em outro lugar?</strong>
            </p>
            <h1 id="titulo-pagina" className="gt-titulo gt-titulo--pagina" style={{ maxWidth: "20ch" }}>
              Integrações: tudo o que se conecta ao <Ganho>seu German Tech</Ganho>
            </h1>
            <p className="pn-abertura__apoio">O pedido entra, a nota sai e o financeiro já fica certo. Sem digitar de novo.</p>
            <div className="gt-acoes gt-acoes--empilhar">
              <Botao href="/demonstracao" tamanho="grande">
                Solicite sua demonstração
              </Botao>
              <Botao href="/planos#monte-o-seu-pacote" variante="secundario" tamanho="grande">
                Monte o seu pacote
              </Botao>
            </div>
            <p className="pn-nota">Algumas integrações dependem do pacote. Cada cartão diz qual.</p>
          </div>
          <Hub
            esquerda={grupos(["delivery", "marketplace"])}
            direita={grupos(["venda-propria", "pagamento", "banco"])}
            legenda="O caixa, o estoque, a nota e o financeiro no centro de tudo."
          />
        </Secao>
      </>

      {/* ---------- vender ---------- */}
      <Bloco>
        <Secao nome="vender" id="vender" rotuladaPor="t-vender">
          <CabecaDeSecao
            id="t-vender"
            rotulo="Vender"
            titulo={
              <>
                Onde o seu cliente compra, <Ganho>o pedido entra</Ganho>
              </>
            }
            texto="iFood, marketplaces e a sua própria loja on-line caem no mesmo caixa e no mesmo estoque, com a nota saindo do mesmo lugar."
          />
          <ListaDeCartoes itens={vender} tres />
        </Secao>
      </Bloco>

      {/* ---------- receber ---------- */}
      <Bloco>
        <Secao nome="receber" id="receber" fundo="papel" rotuladaPor="t-receber">
          <CabecaDeSecao
            id="t-receber"
            rotulo="Receber"
            titulo={
              <>
                Do caixa ao banco, <Ganho>sem digitar valor</Ganho>
              </>
            }
          />
          <ListaDeCartoes itens={receber} />
        </Secao>
      </Bloco>

      {/* ---------- automação de WhatsApp ---------- */}
      <Bloco>
        <Secao nome="automacao-de-whatsapp" id="automacao-de-whatsapp" fundo="cinema" opcoesCinema={{ suave: true }} rotuladaPor="t-automacao">
          <div className="pn-equipe">
            <div>
              <CabecaDeSecao
                id="t-automacao"
                rotulo="Automação de WhatsApp"
                titulo={
                  <>
                    A sua loja falando <Ganho>sozinha</Ganho>
                  </>
                }
                texto="Do número da própria loja, com o nome de cada cliente. Conecta com um QR Code."
              />
              <div className="pn-integracao__marcas" style={{ margin: "0 0 20px" }}>
                <LogoParceiro id="whatsapp" />
              </div>
              <ul className="pn-pacote__itens" aria-label="O que a Automação de WhatsApp faz">
                {[
                  "Cobrança de quem está devendo",
                  "Lembrete de vencimento e de horário marcado",
                  "Aviso de pedido e pós-venda",
                  "Campanha e parabéns",
                  "Envio aos poucos, no horário que você definir",
                  "Quem pediu para não receber fica de fora",
                ].map((t) => (
                  <li key={t}>
                    <Chip pequeno icone="check">
                      {t}
                    </Chip>
                  </li>
                ))}
              </ul>
              <p className="pn-integracao__pacote" style={{ margin: "22px 0 0" }}>
                Pacote: Premium
              </p>
              <div className="gt-acoes" style={{ marginTop: 18 }}>
                <BotaoVideo video={refVideo(AUTOMACAO)} texto="Ver funcionando" extra="1:52" />
              </div>
            </div>
            <figure className="pn-equipe__foto" style={{ background: "var(--fundo-cartao)" }} data-pn-revelar="">
              <Tela nome="automacao-de-whatsapp-resultados" sizes="(min-width: 960px) 560px, 92vw" />
              <figcaption>Resultado do mês no Painel do Gestor, com dados de demonstração</figcaption>
            </figure>
          </div>
        </Secao>
      </Bloco>

      {/* ---------- nota fiscal e contador ---------- */}
      <Bloco>
        <Secao nome="fiscal" id="fiscal" tema="claro" fundo="papel" rotuladaPor="t-fiscal">
          <CabecaDeSecao
            id="t-fiscal"
            rotulo="Fiscal"
            titulo={
              <>
                A nota sai, <Ganho>o contador recebe</Ganho>
              </>
            }
            texto="Isso vem em todos os pacotes, com a parte fiscal configurada pela nossa equipe."
          />
          <ul className="pn-integracoes" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))" }}>
            {[
              { titulo: "Sefaz e prefeituras", icone: "nota" as const, texto: "NF-e, NFC-e e NFS-e (padrão nacional), emitidas do mesmo sistema que vende." },
              {
                titulo: "IBS e CBS",
                icone: "escudo" as const,
                texto: "A NF-e já sai com o IBS e a CBS calculados. A nossa equipe fiscal acompanha cada mudança.",
              },
              { titulo: "O seu contador", icone: "email" as const, texto: "Todo mês, os arquivos das notas vão sozinhos para o seu contador." },
              { titulo: "Nota de compra", icone: "etiqueta" as const, texto: "O XML do fornecedor atualiza custo, preço e estoque e já gera as etiquetas." },
            ].map((c, i) => (
              <li key={c.titulo} data-pn-revelar="" data-pn-atraso={String(i + 1)}>
                <CartaoVidro como="article" className="pn-integracao pn-grupo">
                  <div className="pn-grupo__topo">
                    <span className="pn-grupo__icone" aria-hidden="true">
                      <IconeNegocio nome={c.icone} />
                    </span>
                    <h3>{c.titulo}</h3>
                  </div>
                  <p>{c.texto}</p>
                </CartaoVidro>
              </li>
            ))}
          </ul>
          <div className="gt-acoes" style={{ marginTop: 28 }}>
            <BotaoVideo video={refVideo(EMISSOR)} texto="Ver funcionando" extra="1:41" />
            <BotaoVideo video={refVideo(EMISSOR, 48)} texto="Ver o capítulo" extra="0:48" />
          </div>
        </Secao>
      </Bloco>

      {/* ---------- no balcão e no celular ---------- */}
      <Bloco>
        <Secao nome="balcao-e-celular" id="balcao-e-celular" rotuladaPor="t-balcao">
          <CabecaDeSecao
            id="t-balcao"
            rotulo="No balcão e no celular"
            titulo={
              <>
                O balcão conectado e a empresa <Ganho>no bolso</Ganho>
              </>
            }
          />
          <ul className="pn-integracoes">
            <CartaoDeFuncao
              indice={0}
              titulo="PDV Totem"
              icone="computador"
              texto="Autoatendimento: o cliente passa os produtos, paga no Pix ou no cartão e leva a nota."
              pacote={PACOTE_TURBINA}
              video={refVideo(TOTEM)}
              tela="pdv-totem-autoatendimento"
            />
            <CartaoDeFuncao
              indice={1}
              titulo="Comanda eletrônica"
              icone="celular"
              texto="O app do Gourmet no celular de cada garçom, ligado ao caixa, à cozinha e ao bar."
              pacote="vem no Gourmet"
              video={refVideo(COMANDA)}
              tela="comanda-eletronica-celular"
            />
            <CartaoDeFuncao
              indice={2}
              titulo="German Tech Mobile"
              icone="celular"
              texto="Android e iPhone: venda e nota, pedido, orçamento, ordem de serviço, comprovante de entrega e estoque. Funciona com o German Tech em nuvem."
              video={refVideo(MOBILE)}
              tela="nota-fiscal-nfce-no-celular"
            />
            <CartaoDeFuncao
              indice={3}
              titulo="Painel do Gestor no celular"
              icone="painel"
              texto="Os mesmos números do computador: o que vendeu, o que sobrou e o que precisa da sua atenção."
              video={refVideo(PAINEL, 160)}
              tela="painel-do-gestor-celular"
            />
          </ul>
        </Secao>
      </Bloco>

      {/* ---------- vídeos ---------- */}
      <Bloco>
        <Secao nome="videos" id="videos" fundo="papel" rotuladaPor="t-videos">
          <CabecaDeSecao
            id="t-videos"
            rotulo="Vídeos"
            titulo={
              <>
                Veja cada integração <Ganho>funcionando</Ganho>
              </>
            }
            texto="Vídeos curtos, com a tela real do sistema. O vídeo é do YouTube e só carrega quando você toca no play."
          />
          <ul className="pn-apoio__grade">
            <li>
              <CartaoVideo video={refVideo(IFOOD)} capa={capaDo(IFOOD)} resumo={resumoDo(IFOOD)} />
            </li>
            <li>
              <CartaoVideo
                video={refVideo(MARKETPLACES, INICIO_MARKETPLACES)}
                capa={null}
                titulo="Marketplaces"
                resumo="Mercado Livre, Shopee e TikTok Shop dentro do sistema: uma tela, um estoque só e as notas saindo do mesmo lugar."
              />
            </li>
            <li>
              <CartaoVideo
                video={refVideo(CATALOGO)}
                capa={capaDo(CATALOGO)}
                titulo="Catálogo on-line"
                resumo="A sua loja ganha um link próprio, com a cara dela e ligado ao estoque do sistema."
              />
            </li>
            <li>
              <CartaoVideo video={refVideo(AUTOMACAO)} capa={capaDo(AUTOMACAO)} resumo={resumoDo(AUTOMACAO)} />
            </li>
          </ul>
        </Secao>
      </Bloco>

      {/* ---------- não achou a sua? ---------- */}
      <Bloco>
        <Secao nome="outras" id="outras" espaco="compacta" rotuladaPor="t-outras">
          <CartaoVidro className="pn-atalho-cliente" style={{ justifyContent: "space-between", textAlign: "left" }}>
            <div style={{ display: "grid", gap: 6 }}>
              <Rotulo>Outras</Rotulo>
              <h2 id="t-outras" className="gt-titulo gt-titulo--sub" style={{ textTransform: "none" }}>
                Usa outra ferramenta?
              </h2>
              <p className="pn-texto">Conte para a gente o que você usa hoje. A nossa equipe diz se integra e como.</p>
            </div>
            <a
              className="pn-link"
              href={linkComercial(`${ORIGEM} · Não achei a minha`, ASSUNTOS.duvida, "Quero saber se o sistema integra com a ferramenta que eu uso.")}
              target="_blank"
              rel="noopener"
              data-contato="comercial"
              data-origem={`${ORIGEM} · Não achei a minha`}
            >
              <Icone nome="whatsapp" />
              Pergunte ao comercial pelo WhatsApp
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </CartaoVidro>
          <p className="pn-nota" style={{ marginTop: 18 }}>
            As marcas citadas pertencem aos seus donos e aparecem aqui só para mostrar com o que o German Tech se integra.
          </p>
        </Secao>
      </Bloco>

      <Bloco>
        <Fecho publico="dois" origem={`${ORIGEM} · Fecho`} />
      </Bloco>
    </div>
  );
}
