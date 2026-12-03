/**
 * ÁREA DO CLIENTE (/area-do-cliente) — página-atalho de quem JÁ é cliente:
 * suporte, 2ª via do boleto, vídeos de treinamento, novidades em vídeo,
 * "quero ativar uma função" (com o vídeo de cada função) e o upgrade para o
 * Completo. Sem login: cada cartão leva ao lugar certo, em até 2 cliques.
 * Texto: C:\temp\site-2027\conteudo\area-do-cliente.md. Regras: nenhum valor
 * de mensalidade; só contatos confirmados (suporte e financeiro confirmados
 * em 02/12/2026; "Chamar a equipe" = comercial, pendência 22); o link de
 * novidades, o German Tech Web e a qualidade ficam fora até o Raul confirmar.
 */
import { AdiadoAteRolar } from "@/components/videos/AdiadoAteRolar";
import "@/components/videos/videos.css";
import "./area-do-cliente.css";
import type { ReactNode } from "react";
import { CabecaDePagina } from "@/components/blocos/CabecaDePagina";
import { Botao } from "@/components/marca/Botao";
import { Icone, type NomeIcone } from "@/components/marca/Icone";
import { Secao } from "@/components/marca/Secao";
import { CartaoClaro, CartaoDor, CartaoVidro, Ganho, SeloGanho, TituloCena } from "@/components/marca/pecas";
import { JsonLd } from "@/components/seo/JsonLd";
import { CartaoDaBiblioteca } from "@/components/videos/CartaoDaBiblioteca";
import { FechoDoCliente } from "@/components/videos/FechoDoCliente";
import { GradeDeFuncoes, type FuncaoComVideo } from "@/components/videos/GradeDeFuncoes";
import { PalcoDeVideo } from "@/components/videos/PalcoDeVideo";
import { capitulosVisiveis, videoDoSite, videosDoSite } from "@/components/videos/catalogo";
import { ASSUNTOS, linkComercial, linkSetor } from "@/lib/comercial";
import { rota, setor } from "@/lib/dados";
import { videoObjeto } from "@/lib/jsonld";
import { metadadosDaRota } from "@/lib/seo";

const CAMINHO = "/area-do-cliente";
const ORIGEM = "Área do cliente";
export const metadata = metadadosDaRota(CAMINHO);

type Atalho = { icone: NomeIcone; titulo: string; texto: ReactNode; botao?: { rotulo: string; href: string; externo?: boolean; contato?: string; origem?: string }; destaque?: boolean };

/** Funções que o cliente pode ativar (conteudo/area-do-cliente.md §3). O Painel do Gestor novo espera a 6.23.0 oficial. */
const FUNCOES: { nome: string; frase: string; slug: string; inicio: number }[] = [
  { nome: "Automação de WhatsApp", frase: "Cobrança, lembrete e parabéns saem do número da sua loja.", slug: "automacao-de-whatsapp", inicio: 0 },
  { nome: "iFood", frase: "O pedido entra sozinho no mesmo caixa e no mesmo estoque.", slug: "ifood-no-automatico", inicio: 37 },
  { nome: "Marketplaces", frase: "Mercado Livre, Shopee e TikTok Shop com um estoque só.", slug: "marketplaces", inicio: 13 },
  { nome: "Catálogo on-line", frase: "A sua loja num link, com o preço e o estoque do sistema.", slug: "catalogo-online-com-ia", inicio: 65 },
  { nome: "Contratos", frase: "Assinatura pelo celular e cobrança todo mês.", slug: "contratos", inicio: 0 },
  { nome: "PDV Totem", frase: "A loja vende sem ninguém no caixa.", slug: "pdv-totem", inicio: 0 },
  { nome: "German Tech Mobile", frase: "A empresa no celular, de onde você estiver.", slug: "german-tech-mobile", inicio: 0 },
];

export default function AreaDoCliente() {
  const r = rota(CAMINHO);
  const upgrade = videoDoSite("upgrade-para-o-completo");
  const suporte = setor("suporte");
  const financeiro = setor("financeiro");
  const comercial = setor("comercial");
  const zapSuporte = "whatsapp" in suporte ? suporte.whatsapp : undefined;
  const zapFinanceiro = "whatsapp" in financeiro ? financeiro.whatsapp : undefined;
  const zapComercial = "whatsapp" in comercial ? comercial.whatsapp : undefined;

  const linkSuporte = linkSetor("suporte", `${ORIGEM} · Suporte`, "Sou cliente e preciso de ajuda.");
  const atalhos: Atalho[] = [
    {
      icone: "whatsapp",
      titulo: "Suporte",
      texto: "Fale com um técnico pelo WhatsApp. Todos os dias até as 22h, inclusive feriados.",
      botao: { rotulo: "Chamar o suporte", href: linkSuporte, externo: true, contato: "suporte", origem: `${ORIGEM} · Suporte` },
      destaque: true,
    },
    {
      icone: "financeiro",
      titulo: "2ª via do boleto",
      texto: (
        <>
          No German Tech, menu <b>Fale Conosco › Meus boletos</b>. Ou peça ao financeiro.
        </>
      ),
      botao: {
        rotulo: "Falar com o financeiro",
        href: linkSetor("financeiro", `${ORIGEM} · 2ª via`, "Sou cliente e preciso da 2ª via do boleto."),
        externo: true,
        contato: "financeiro",
        origem: `${ORIGEM} · 2ª via`,
      },
    },
    {
      icone: "faisca",
      titulo: "Quero ativar uma função",
      texto: "iFood, marketplaces, Automação de WhatsApp, contratos e mais, com treinamento gratuito.",
      botao: { rotulo: "Chamar a equipe", href: linkComercial(`${ORIGEM} · Ativar função`, ASSUNTOS.ativarFuncao), externo: true, contato: "comercial", origem: `${ORIGEM} · Ativar função` },
    },
    {
      icone: "video",
      titulo: "Vídeos de treinamento",
      texto: "Cada função em poucos minutos, com capítulos e o texto do vídeo.",
      botao: { rotulo: "Ver os vídeos", href: "/videos" },
    },
    {
      icone: "estrela",
      titulo: "Novidades em vídeo",
      texto: "Os vídeos mais novos do sistema, logo abaixo nesta página.",
      botao: { rotulo: "Ver as novidades", href: "#novidades" },
    },
    {
      icone: "nota",
      titulo: "Sugestão para o sistema",
      texto: (
        <>
          Dentro do German Tech: <b>Fale Conosco › Enviar sugestão</b>. Muita coisa nova nasce do pedido de cliente.
        </>
      ),
    },
  ];

  const funcoes: FuncaoComVideo[] = FUNCOES.flatMap((f) => {
    const v = videoDoSite(f.slug);
    if (!v) return [];
    const origem = `${ORIGEM} · ${f.nome}`;
    return [
      {
        nome: f.nome,
        frase: f.frase,
        video: { id: v.id, slug: v.slug, titulo: v.titulo, duracao: v.duracao, inicio: f.inicio, capa: v.capa ?? null, previa: v.previa ?? null },
        acao: { href: linkComercial(origem, `Já sou cliente e quero ativar: ${f.nome}.`), rotulo: "Quero ativar", origem, contato: "comercial" },
      },
    ];
  });

  // novidades: os 3 vídeos publicados mais recentes (fora o do upgrade, que já tem seção)
  const novidades = [...videosDoSite]
    .filter((v) => v.slug !== "upgrade-para-o-completo")
    .sort((a, b) => b.publicado.localeCompare(a.publicado))
    .slice(0, 3);
  const dataBr = (iso: string) => iso.split("-").reverse().join("/");

  const origemUpgrade = `${ORIGEM} · Upgrade para o Completo`;

  return (
    <>
      {upgrade && <JsonLd dados={videoObjeto({ ...upgrade, capitulos: capitulosVisiveis(upgrade) }, CAMINHO)} />}
      <CabecaDePagina
        trilha={[{ nome: r.nome, caminho: CAMINHO }]}
        rotulo="Área do cliente // já é cliente German Tech"
        titulo="Área do cliente"
        linhaFina="O que você precisa, em um clique: suporte, boletos, vídeos de treinamento e as funções que você ainda não usa."
        acoes={
          <>
            <Botao href={linkSuporte} externo tamanho="grande" icone="whatsapp" data-contato="suporte" data-origem={`${ORIGEM} · Suporte`}>
              Chamar o suporte
            </Botao>
            <Botao href="#ativar" variante="secundario" tamanho="grande" iconeFim="seta-baixo">
              Quero ativar uma função
            </Botao>
          </>
        }
      />

      <Secao nome="atalhos" espaco="compacta" rotuladaPor="t-atalhos">
        <h2 id="t-atalhos" className="sr-only">
          Atalhos
        </h2>
        <ul className="gt-atalhos">
          {atalhos.map((a, i) => (
            <li key={a.titulo} data-revelar data-revelar-atraso={String(Math.min(i + 1, 6))}>
              <CartaoVidro className={a.destaque ? "gt-atalho gt-atalho--destaque" : "gt-atalho"}>
                <span className="gt-atalho__icone" aria-hidden="true">
                  <Icone nome={a.icone} />
                </span>
                <h3>{a.titulo}</h3>
                <p>{a.texto}</p>
                {a.botao && (
                  <div className="gt-acoes">
                    <Botao
                      href={a.botao.href}
                      externo={a.botao.externo}
                      variante={a.destaque ? "primario" : "secundario"}
                      icone={a.botao.contato ? "whatsapp" : undefined}
                      iconeFim={a.botao.contato ? undefined : "seta"}
                      data-contato={a.botao.contato}
                      data-origem={a.botao.origem}
                    >
                      {a.botao.rotulo}
                    </Botao>
                  </div>
                )}
              </CartaoVidro>
            </li>
          ))}
        </ul>
      </Secao>

      <Secao nome="ativar" id="ativar" fundo="papel" rotuladaPor="t-ativar" className="gt-adiado">
        <div className="gt-secao__cabeca">
          <TituloCena
            id="t-ativar"
            rotulo="Funções que você talvez ainda não use"
            linhaFina="Escolha, veja o vídeo e chame a equipe. A gente ativa e ensina a usar."
          >
            Funções novas, <Ganho>com treinamento gratuito</Ganho>
          </TituloCena>
        </div>
        <GradeDeFuncoes funcoes={funcoes} />
      </Secao>

      {upgrade && (
        <Secao nome="upgrade" id="upgrade" rotuladaPor="t-upgrade" className="gt-adiado">
          <div className="gt-upgrade">
            <div className="gt-secao__cabeca" style={{ marginBottom: 0, display: "grid", gap: 18, justifyItems: "start" }}>
              <CartaoDor>O seu painel mostra quanto você vendeu. E quanto sobrou?</CartaoDor>
              <TituloCena
                id="t-upgrade"
                rotulo={`Upgrade para o Completo // ${upgrade.duracao}`}
                linhaFina="No Básico, o Painel do Gestor mostra quanto você vendeu. No Completo, mostra também quanto sobrou, quem te deve e o que vence. Assista e responda você mesmo."
              >
                Vale a pena o upgrade <Ganho>para o Completo</Ganho>?
              </TituloCena>
            </div>
            <PalcoDeVideo
              id={upgrade.id}
              titulo={upgrade.titulo}
              duracao={upgrade.duracao}
              capa={upgrade.capa}
              capitulos={capitulosVisiveis(upgrade)}
              nivelDaLista={3}
            />
            <div className="gt-upgrade__fim">
              <div>
                <h3 className="gt-pv-subtitulo" style={{ marginBottom: 14 }}>
                  O que o Completo acrescenta
                </h3>
                <ul className="gt-pv-lista">
                  {upgrade.ed.oQueVoceVe.map((item) => (
                    <li key={item}>
                      <span className="gt-pv-lista__check" aria-hidden="true">
                        <Icone nome="check" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="gt-upgrade__acao">
                <SeloGanho>Saber quanto sobra</SeloGanho>
                <Botao href={linkComercial(origemUpgrade, "Já sou cliente e quero fazer o upgrade para o Completo.")} externo tamanho="grande" icone="whatsapp" data-contato="comercial" data-origem={origemUpgrade}>
                  Quero fazer o upgrade
                </Botao>
                <p className="gt-pequeno" style={{ margin: 0 }}>
                  A conversa sobre o pacote é com a nossa equipe, pelo WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </Secao>
      )}

      <Secao nome="novidades" id="novidades" fundo="cartao" rotuladaPor="t-novidades">
        <div className="gt-secao__cabeca" style={{ display: "flex", flexWrap: "wrap", alignItems: "end", justifyContent: "space-between", gap: 16, maxWidth: "none" }}>
          <TituloCena id="t-novidades" rotulo="Novidades em vídeo" linhaFina="Os vídeos mais novos do sistema, com o passo a passo de cada função.">
            O que chegou <Ganho>de novo</Ganho>
          </TituloCena>
          <a className="gt-link gt-link-alvo" href="/videos">
            Ver todos os vídeos
          </a>
        </div>
        <ul className="gt-pv-relacionados">
          {novidades.map((v) => (
            <li key={v.slug}>
              <p className="gt-datado">Publicado em {dataBr(v.publicado)}</p>
              <CartaoDaBiblioteca video={v} />
            </li>
          ))}
        </ul>
      </Secao>

      <Secao nome="horarios" tema="claro" fundo="papel" espaco="compacta" rotuladaPor="t-horarios" className="gt-adiado">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-horarios" rotulo="Horários">
            Quando a gente atende
          </TituloCena>
        </div>
        <ul className="gt-horarios">
          {zapSuporte && (
            <li>
              <CartaoClaro
                className="gt-horario"
                icone="whatsapp"
                rotulo="Suporte"
                valor="Até as 22h"
                nota={
                  <>
                    Todos os dias, inclusive feriados. WhatsApp{" "}
                    <a href={linkSuporte} target="_blank" rel="noopener" data-contato="suporte" data-origem={`${ORIGEM} · Horários`}>
                      {zapSuporte.exibicao}
                      <span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  </>
                }
              />
            </li>
          )}
          {zapComercial && comercial.horario && (
            <li>
              <CartaoClaro
                className="gt-horario"
                icone="relogio"
                rotulo="Ativar e fazer upgrade"
                valor="8h às 18h"
                nota={
                  <>
                    De segunda a sexta, com o comercial. WhatsApp{" "}
                    <a href={linkComercial(`${ORIGEM} · Horários`, ASSUNTOS.ativarFuncao)} target="_blank" rel="noopener" data-contato="comercial" data-origem={`${ORIGEM} · Horários`}>
                      {zapComercial.exibicao}
                      <span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  </>
                }
              />
            </li>
          )}
          {zapFinanceiro && (
            <li>
              <CartaoClaro
                className="gt-horario"
                icone="financeiro"
                rotulo="Financeiro"
                valor="Boletos"
                nota={
                  <>
                    2ª via e pagamento. WhatsApp{" "}
                    <a
                      href={linkSetor("financeiro", `${ORIGEM} · Horários`, "Sou cliente e quero falar sobre boleto ou pagamento.")}
                      target="_blank"
                      rel="noopener"
                      data-contato="financeiro"
                      data-origem={`${ORIGEM} · Horários`}
                    >
                      {zapFinanceiro.exibicao}
                      <span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  </>
                }
              />
            </li>
          )}
        </ul>
      </Secao>

      <AdiadoAteRolar />
      <FechoDoCliente origem={`${ORIGEM} · Fecho`} />
    </>
  );
}
