/**
 * GUIA VIVO (/_guia) — tokens e todos os componentes da fundação, nos dois
 * temas. Página da equipe: noindex e fora do sitemap. A pasta se chama %5Fguia
 * porque, no Next, pasta que começa com "_" é privada; %5F vira "_" na URL.
 * Componente novo da marca = uma demonstração aqui.
 */
import type { CSSProperties, ReactNode } from "react";
import { CenaDeExemplo } from "./CenaDeExemplo";
import { CabecaDePagina } from "@/components/blocos/CabecaDePagina";
import { CartaoDeVideo } from "@/components/blocos/CartaoDeVideo";
import { Fecho } from "@/components/blocos/Fecho";
import { Lacuna } from "@/components/blocos/Lacuna";
import { Botao } from "@/components/marca/Botao";
import { FundoCinema } from "@/components/marca/FundoCinema";
import { Icone, NOMES_DE_ICONE } from "@/components/marca/Icone";
import { Logo } from "@/components/marca/Logo";
import { LogoInline } from "@/components/marca/LogoInline";
import { MapaDoSistema } from "@/components/marca/MapaDoSistema";
import { Odometro } from "@/components/marca/Odometro";
import { CartaoClaro, CartaoDor, CartaoVidro, Chip, Ganho, Rotulo, SeloGanho, TituloCena } from "@/components/marca/pecas";
import { PreviaVideo } from "@/components/marca/PreviaVideo";
import { Secao } from "@/components/marca/Secao";
import { VideoComCapitulos } from "@/components/marca/VideoComCapitulos";
import { VideoFacade } from "@/components/marca/VideoFacade";
import tokens from "@/estilos/tokens.json";
import { mapaDoSistema, videoPorId } from "@/lib/dados";
import { metadadosDaRota } from "@/lib/seo";

export const metadata = metadadosDaRota("/_guia");

const ESCALA = [
  ["--tipo-display", "Título da home (h1 de abertura)", "40 → 88 px · 900 · caixa alta", "Tudo num sistema só"],
  ["--tipo-titulo-pagina", "Título de página interna (h1)", "34 → 64 px · 900 · caixa alta", "Sistema para restaurante"],
  ["--tipo-titulo-secao", "Título de seção (h2)", "28 → 48 px · 900 · caixa alta", "O que vem no pacote"],
  ["--tipo-subtitulo", "Subtítulo / título de cartão (h3)", "20 → 26 px · 800", "Estoque que bate com a prateleira"],
  ["--tipo-destaque", "Linha-fina", "18 → 21 px · 600", "Caixa, nota, estoque e financeiro num sistema só."],
  ["--tipo-corpo", "Corpo", "16 → 18 px · 500", "O pedido do iFood entra sozinho, imprime na cozinha e já sai com o endereço para o motoboy."],
  ["--tipo-pequeno", "Pequeno (legenda, nota, rodapé)", "14 px · 600 (mínimo do site)", "Exemplo do painel de demonstração"],
  ["--tipo-rotulo", "Rótulo técnico (JetBrains Mono)", "12 → 13 px · 600 · 0.14em", "German Tech // sistema de gestão"],
  ["--tipo-numero", "Número em cartão claro", "36 → 60 px · 900", "R$ 1.038,66"],
] as const;

const MOVIMENTO = [
  ["--gt-mov-micro", "180ms", "hover, foco, toggle", "--gt-ease-saida"],
  ["--gt-mov-ui", "280ms", "painel, aba, filtro, modal", "--gt-ease-saida"],
  ["--gt-mov-entrada", "650ms", "entrada por rolagem (uma vez)", "--gt-ease-expo"],
  ["--gt-mov-cena", "1100ms", "abertura de hero / troca de ato", "timeline GSAP"],
  ["--gt-mov-escalonar", "75ms", "entre itens (máx. 6)", "—"],
  ["--gt-ease-mola", "—", "chip que acende, selo de ganho", "back.out(1.8)"],
] as const;

function Bloco({ titulo, id, children, nota }: { titulo: string; id: string; children: ReactNode; nota?: ReactNode }) {
  return (
    <div className="guia-bloco" id={id}>
      <h3 className="gt-rotulo" style={{ margin: "0 0 6px" }}>
        {titulo}
      </h3>
      {nota && <p className="gt-pequeno" style={{ margin: "0 0 16px", maxWidth: "80ch" }}>{nota}</p>}
      <div className="guia-amostra">{children}</div>
    </div>
  );
}

function Pecas({ tema }: { tema: "escuro" | "claro" }) {
  return (
    <>
      <Bloco id={`chip-${tema}`} titulo="Chip" nota="Nome de módulo, função ou pacote, no gradiente principal. Pequeno = mínimo (mapa e marcador de módulo). Nunca verde/vermelho.">
        <div className="gt-acoes">
          <Chip numero={1}>Básico</Chip>
          <Chip icone="whatsapp">Automação de WhatsApp</Chip>
          <Chip pequeno>MÓDULO COMPLETO</Chip>
          <Chip pequeno icone="estoque">Estoque</Chip>
          <Chip pequeno apagado icone="caixa">Caixa (apagado)</Chip>
        </div>
      </Bloco>
      <Bloco id={`botao-${tema}`} titulo="Botao" nota="Primário (gradiente) = a ação principal, um por bloco. Secundário = contorno. Foco: anel de 3 px no --foco (≥ 3:1 nos dois temas) — use Tab para ver.">
        <div className="gt-acoes">
          <Botao href="#botao-escuro">Solicite sua demonstração</Botao>
          <Botao href="#botao-escuro" variante="secundario" icone="play" extra="9:55">
            Ver o sistema funcionando
          </Botao>
          <Botao variante="secundario" tamanho="pequeno" icone="usuario">
            Área do cliente
          </Botao>
          <Botao tamanho="grande">Grande</Botao>
        </div>
      </Bloco>
      <Bloco id={`titulo-${tema}`} titulo="TituloCena + Rotulo" nota="Caixa alta, 900; só a palavra do ganho em verde (<Ganho>). Rótulo em mono acima, opcional.">
        <TituloCena rotulo="German Tech // sistema de gestão" linhaFina="A linha-fina explica em uma frase." nivel={3} tamanho="secao">
          Tudo num <Ganho>sistema só</Ganho>
        </TituloCena>
        <div style={{ marginTop: 16 }}>
          <Rotulo>Alerta // sua empresa hoje</Rotulo>
        </div>
      </Bloco>
      <Bloco id={`cartoes-${tema}`} titulo="CartaoVidro · CartaoClaro" nota="Vidro é SEMPRE escuro por dentro (não usar sobre fundo claro no visual final). Cartão claro: um número por cartão, no máximo dois lado a lado.">
        <div className="grid gap-4 md:grid-cols-3">
          <CartaoVidro rotulo="Premium">
            <p className="gt-vidro__texto">Tudo do Completo + Automação de WhatsApp</p>
          </CartaoVidro>
          <CartaoClaro rotulo="Vendas do dia" icone="venda" valor="R$ 1.038,66" nota="Exemplo do painel de demonstração" />
          <CartaoClaro rotulo="Caixa · saldo previsto" valor="R$ 10.999,00" />
        </div>
      </Bloco>
      <Bloco id={`dor-ganho-${tema}`} titulo="CartaoDor → SeloGanho" nota="A dor (vermelho só aqui) vira solução; o selo verde é o ÚNICO verde como superfície, um por seção.">
        <div className="gt-acoes" style={{ gap: 20 }}>
          <CartaoDor>Caixa furado?</CartaoDor>
          <Icone nome="seta" className="guia-seta" />
          <SeloGanho>Caixa que fecha certo</SeloGanho>
        </div>
      </Bloco>
    </>
  );
}

export default function Guia() {
  const demo = videoPorId("mG36BchA98g");
  const painel = videoPorId("I4QLknfe_yY");
  const corFixa = tokens.color.tokens.filter((t) => typeof t.value === "string");
  const corTema = tokens.color.tokens.filter((t) => typeof t.value !== "string");
  return (
    <>
      <style>{`
        .guia-bloco + .guia-bloco { margin-top: 44px; }
        .guia-amostra { padding: 24px; border-radius: var(--raio-cartao); box-shadow: inset 0 0 0 1px var(--borda-suave); }
        .guia-cores { display: grid; gap: 12px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 230px), 1fr)); }
        .guia-cor { display: grid; grid-template-columns: 56px 1fr; gap: 12px; align-items: center; font: var(--tipo-pequeno); }
        .guia-cor i { width: 56px; height: 56px; border-radius: 14px; box-shadow: inset 0 0 0 1px rgba(127,127,160,.35); }
        .guia-cor code, .guia-tab code { font: 600 .75rem/1.4 var(--font-mono); color: var(--texto-apoio); }
        .guia-cor small { display: block; color: var(--texto-secundario); font-weight: 500; }
        .guia-tab-caixa { max-width: 100%; overflow-x: auto; }
        .guia-tab { width: 100%; border-collapse: collapse; font: var(--tipo-pequeno); }
        .guia-tab code, .guia-cor code { overflow-wrap: anywhere; }
        .guia-amostra { overflow-wrap: anywhere; }
        .guia-tab th, .guia-tab td { text-align: left; padding: 10px 12px; border-bottom: 1px solid var(--borda-suave); vertical-align: top; }
        .guia-tab th { font: var(--tipo-rotulo); letter-spacing: .14em; text-transform: uppercase; color: var(--texto-rotulo); }
        .guia-escala { display: grid; gap: 22px; }
        .guia-escala > div { display: grid; gap: 4px; }
        .guia-sombra { height: 90px; border-radius: var(--raio-cartao); background: var(--fundo-cartao); display: grid; place-items: center; font: var(--tipo-pequeno); }
        .guia-seta { width: 28px; height: 28px; color: var(--texto-apoio); }
        .guia-icones { display: grid; gap: 10px; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); }
        .guia-icones div { display: grid; justify-items: center; gap: 8px; padding: 14px 8px; border-radius: 14px; box-shadow: inset 0 0 0 1px var(--borda-suave); font: 600 .75rem/1.2 var(--font-mono); color: var(--texto-secundario); }
        .guia-icones svg { width: 26px; height: 26px; color: var(--texto); }
        .guia-indice { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; list-style: none; }
        .guia-cena-palco { display: grid; place-items: center; padding: 0 var(--margem); }
      `}</style>

      <CabecaDePagina
        trilha={[{ nome: "Guia vivo", caminho: "/_guia" }]}
        rotulo="Fundação do site // uso interno"
        titulo={
          <>
            Guia <Ganho>vivo</Ganho> da marca
          </>
        }
        linhaFina="Tokens do guia German Tech — Identidade Visual e todos os componentes da fundação, nos temas escuro e claro. Como usar: docs/FUNDACAO.md."
      >
        <ul className="guia-indice" style={{ marginTop: 24 }}>
          {[
            ["#cores", "Cores"],
            ["#tipografia", "Tipografia"],
            ["#forma", "Raios e sombras"],
            ["#movimento", "Movimento"],
            ["#logo", "Logo"],
            ["#pecas-escuro", "Peças · escuro"],
            ["#pecas-claro", "Peças · claro"],
            ["#video", "Vídeo"],
            ["#odometro", "Odômetro"],
            ["#mapa", "Mapa do sistema"],
            ["#cena", "Cena presa"],
            ["#esqueleto", "Esqueleto"],
            ["#icones", "Ícones"],
          ].map(([href, nome]) => (
            <li key={href}>
              <Chip href={href} pequeno>
                {nome}
              </Chip>
            </li>
          ))}
        </ul>
      </CabecaDePagina>

      {/* ---------------- CORES ---------------- */}
      <Secao id="cores" nome="guia-cores" rotuladaPor="t-cores">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-cores" rotulo="tokens.json → src/estilos/tokens.css">
            Cores
          </TituloCena>
        </div>
        <Bloco id="cores-tema" titulo="Mudam com o tema (escuro | claro)" nota="Variáveis com o MESMO nome do guia. Tema claro: data-tema='claro' na seção.">
          <div className="guia-cores">
            {corTema.map((t) => {
              const v = t.value as { escuro: string; claro: string };
              return (
                <div className="guia-cor" key={t.name}>
                  <i style={{ background: `linear-gradient(135deg, ${v.escuro} 50%, ${v.claro} 50%)` }} />
                  <div>
                    <code>--{t.name}</code>
                    <small>
                      {v.escuro} | {v.claro}
                    </small>
                  </div>
                </div>
              );
            })}
          </div>
        </Bloco>
        <Bloco id="cores-fixas" titulo="Fixas" nota="Verde (ganho) só para benefício; vermelho (dor) só para a dor; amarelo só na logo e na estrela; laranja só no Gourmet. Nada de magenta ou rosa.">
          <div className="guia-cores">
            {corFixa.map((t) => (
              <div className="guia-cor" key={t.name} title={t.usage}>
                <i style={{ background: t.value as string }} />
                <div>
                  <code>--{t.name}</code>
                  <small>{t.value as string}</small>
                </div>
              </div>
            ))}
          </div>
        </Bloco>
      </Secao>

      {/* ---------------- TIPOGRAFIA ---------------- */}
      <Secao id="tipografia" nome="guia-tipografia" fundo="papel" rotuladaPor="t-tipo">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-tipo" rotulo="Escala de TELA (src/estilos/base.css)" linhaFina="Montserrat (55 KB, latim) e JetBrains Mono (37 KB), woff2 com font-display: swap; só a Montserrat tem preload.">
            Tipografia
          </TituloCena>
        </div>
        <div className="guia-escala">
          {ESCALA.map(([token, nome, medida, exemplo]) => (
            <div key={token}>
              <span className="gt-rotulo">
                {token} · {nome} · {medida}
              </span>
              <p
                style={{
                  margin: 0,
                  font: `var(${token})`,
                  ...(["--tipo-display", "--tipo-titulo-pagina", "--tipo-titulo-secao"].includes(token) ? { textTransform: "uppercase" } : {}),
                  ...(token === "--tipo-rotulo" ? { textTransform: "uppercase", letterSpacing: ".14em", color: "var(--texto-rotulo)" } : {}),
                } as CSSProperties}
              >
                {exemplo}
              </p>
            </div>
          ))}
        </div>
      </Secao>

      {/* ---------------- FORMA ---------------- */}
      <Secao id="forma" nome="guia-forma" rotuladaPor="t-forma">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-forma" rotulo="Raios, sombras e espaços">
            Forma
          </TituloCena>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {tokens.shadow.tokens.map((s) => (
            <div key={s.name} className="guia-sombra" style={{ boxShadow: s.value }}>
              <code style={{ font: "600 .75rem var(--font-mono)" }}>--{s.name}</code>
            </div>
          ))}
        </div>
        <div className="guia-tab-caixa" tabIndex={0} role="region" aria-label="Tabela de raios e espaços" style={{ marginTop: 32 }}><table className="guia-tab">
          <thead>
            <tr>
              <th>Token</th>
              <th>Valor</th>
              <th>Uso</th>
            </tr>
          </thead>
          <tbody>
            {[...tokens.radius.tokens, ...tokens.spacing.tokens].map((t) => (
              <tr key={t.name}>
                <td><code>--{t.name}</code></td>
                <td>{t.value}</td>
                <td>{t.usage}</td>
              </tr>
            ))}
            <tr>
              <td><code>--raio-peca</code></td>
              <td>16px</td>
              <td>Chips e botões em tela (proporção do raio de 24 px da peça de vídeo). Chip pequeno: --raio-peca-pequena (12px).</td>
            </tr>
            <tr>
              <td><code>--margem</code></td>
              <td>clamp(16px, 4.5vw, 80px)</td>
              <td>Respiro lateral da página (16 px no celular).</td>
            </tr>
          </tbody>
        </table></div>
      </Secao>

      {/* ---------------- MOVIMENTO ---------------- */}
      <Secao id="movimento" nome="guia-movimento" fundo="papel" rotuladaPor="t-mov">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-mov" rotulo="src/estilos/movimento.css · src/movimento/tokens.ts" linhaFina="O movimento conta dor → solução → ganho. Entradas uma vez só, 600–700 ms, nada quicando. Com 'menos movimento' no aparelho, tudo aparece no estado final.">
            Movimento
          </TituloCena>
        </div>
        <div className="guia-tab-caixa" tabIndex={0} role="region" aria-label="Tabela de movimento"><table className="guia-tab">
          <thead>
            <tr>
              <th>Token</th>
              <th>Duração</th>
              <th>Para quê</th>
              <th>Curva</th>
            </tr>
          </thead>
          <tbody>
            {MOVIMENTO.map(([t, d, p, c]) => (
              <tr key={t}>
                <td><code>{t}</code></td>
                <td>{d}</td>
                <td>{p}</td>
                <td><code>{c}</code></td>
              </tr>
            ))}
          </tbody>
        </table></div>
        <div className="grid gap-4 md:grid-cols-3" style={{ marginTop: 32 }}>
          {["data-revelar", "data-revelar-atraso=\"2\"", "data-revelar-atraso=\"4\""].map((a, i) => (
            <div key={a} data-revelar data-revelar-atraso={String(i * 2)}>
              <CartaoVidro rotulo="Entrada por rolagem">
                <code style={{ font: "600 .8125rem var(--font-mono)" }}>{a}</code>
              </CartaoVidro>
            </div>
          ))}
        </div>
      </Secao>

      {/* ---------------- LOGO ---------------- */}
      <Secao id="logo" nome="guia-logo" rotuladaPor="t-logo">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-logo" rotulo="SVG oficial" linhaFina="<Logo> usa o sprite /marca/logo-germantech.svg (baixado uma vez, em cache). <LogoInline> põe os paths no HTML, em partes animáveis, só para o hero. Mínimo em tela: 160 px.">
            Logo
          </TituloCena>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="gt-cinema" data-tema="escuro" style={{ padding: 48, borderRadius: 24, display: "grid", placeItems: "center" }}>
            <Logo largura={360} />
          </div>
          <div data-tema="claro" style={{ padding: 48, borderRadius: 24, background: "#fff", display: "grid", placeItems: "center" }}>
            <Logo variante="clara" largura={360} />
          </div>
          <div className="gt-cinema" data-tema="escuro" style={{ padding: 48, borderRadius: 24, display: "grid", placeItems: "center" }}>
            <LogoInline lamina titulo="German Tech Sistemas (versão em partes, para animar)" className="w-[360px]" />
          </div>
          <div style={{ padding: 24, display: "grid", alignContent: "center", gap: 8 }}>
            <p className="gt-pequeno" style={{ margin: 0 }}>
              Partes do LogoInline para o GSAP: <code>.lg-sinal-esq .lg-german .lg-tech .lg-sinal-dir .lg-sistemas .lg-traco-esq .lg-traco-dir .lg-lamina</code>
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 8 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/marca/simbolo.svg" alt="Símbolo da German Tech" width={72} height={72} style={{ borderRadius: 16 }} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/marca/icone-g.svg" alt="Ícone G da German Tech" width={72} height={72} />
              <p className="gt-pequeno" style={{ margin: 0 }}>
                Símbolo ‹/› (aprovado em 02/12/2026): avatar e peças da marca. Ícone da aba, do celular e do manifesto: o G nas cores novas
                (03/12/2026, o ‹/› ficava apagado na aba). Arquivos em public/marca/simbolo* e public/marca/icone-g*.
              </p>
            </div>
          </div>
        </div>
      </Secao>

      {/* ---------------- PEÇAS NOS DOIS TEMAS ---------------- */}
      <Secao id="pecas-escuro" nome="guia-pecas-escuro" tema="escuro" rotuladaPor="t-pecas-e">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-pecas-e" rotulo="src/components/marca/pecas.tsx">
            Peças · tema escuro
          </TituloCena>
        </div>
        <Pecas tema="escuro" />
      </Secao>
      <Secao id="pecas-claro" nome="guia-pecas-claro" tema="claro" rotuladaPor="t-pecas-c">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-pecas-c" rotulo='<Secao tema="claro">'>
            Peças · tema claro
          </TituloCena>
        </div>
        <Pecas tema="claro" />
      </Secao>
      <Secao nome="guia-papel-claro" tema="claro" fundo="papel" espaco="compacta" rotuladaPor="t-papel">
        <TituloCena id="t-papel" rotulo='fundo="papel" no claro (rótulo ganha contraste)' nivel={3} tamanho="sub">
          Faixa lavanda de respiro
        </TituloCena>
      </Secao>

      {/* ---------------- FUNDO DE CINEMA ---------------- */}
      <FundoCinema como="section" animado colchetes className="gt-secao" id="cinema">
        <div className="gt-conteudo" style={{ minHeight: 360, display: "grid", alignContent: "center", gap: 16 }}>
          <TituloCena rotulo="<FundoCinema animado colchetes>" linhaFina="CSS puro, 0 KB de imagem. 'animado' liga a grade andando (9 s), o botão de pausa (canto) e a pausa fora da tela.">
            Fundo de <Ganho>cinema</Ganho>
          </TituloCena>
        </div>
      </FundoCinema>

      {/* ---------------- VÍDEO ---------------- */}
      <Secao id="video" nome="guia-video" rotuladaPor="t-video">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-video" rotulo="VideoFacade · VideoComCapitulos · PreviaVideo · CartaoDeVideo" linhaFina="O iframe do youtube-nocookie só nasce no clique. Sem capa própria, a capa de marca é CSS (0 KB). A prévia muda toca só com mouse e sem 'menos movimento'.">
            Vídeo
          </TituloCena>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <VideoFacade id={demo.id} titulo={demo.titulo} duracao={demo.duracao} capa={demo.capa} />
          <VideoFacade id={demo.id} titulo={`${demo.titulo} · Estoque`} duracao={demo.duracao} inicio={283} rotulo="Capítulo 4:43 · capa de marca (CSS)" />
        </div>
        <div style={{ marginTop: 40 }}>
          <VideoComCapitulos id={painel.id} titulo={painel.titulo} duracao={painel.duracao} capitulos={painel.capitulos} capa={painel.capa} />
        </div>
        <div className="grid gap-6 md:grid-cols-3" style={{ marginTop: 40 }}>
          <div data-previa-gatilho>
            <PreviaVideo src={painel.previa.src} poster={painel.previa.poster} largura={painel.previa.largura} altura={painel.previa.altura} />
            <p className="gt-pequeno">PreviaVideo sozinha (passe o mouse)</p>
          </div>
          <CartaoDeVideo video={painel} />
          <CartaoDeVideo video={videoPorId("hwVgXrbGw0g")} />
        </div>
      </Secao>

      {/* ---------------- ODÔMETRO ---------------- */}
      <Secao id="odometro" nome="guia-odometro" fundo="papel" rotuladaPor="t-odo">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-odo" rotulo="<Odometro>" linhaFina="Rola uma vez ao entrar na tela. Só número com fonte (numeros.json): hoje, só 'Desde 2010'.">
            Odômetro
          </TituloCena>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="gt-cartao-claro">
            <span className="gt-cartao-claro__rotulo">No mercado</span>
            <span className="gt-cartao-claro__valor">
              <Odometro valor="2010" rotulo="Desde 2010" />
            </span>
            <p className="gt-cartao-claro__nota">Desde 2010</p>
          </div>
          <div className="gt-cartao-claro">
            <span className="gt-cartao-claro__rotulo">Exemplo de formato</span>
            <span className="gt-cartao-claro__valor">
              <Odometro valor="1.038,66" prefixo="R$ " rotulo="R$ 1.038,66" />
            </span>
            <p className="gt-cartao-claro__nota">Exemplo do painel de demonstração</p>
          </div>
        </div>
      </Secao>

      {/* ---------------- MAPA ---------------- */}
      <Secao id="mapa" nome="guia-mapa" fundo="cinema" opcoesCinema={{ grade: false, suave: true }} rotuladaPor="t-mapa">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-mapa" rotulo="<MapaDoSistema> (base)" linhaFina="Abas: Tab entra, setas andam, Home/End. Com mouse, passar por cima escolhe. 'Ver este trecho' abre a demonstração no capítulo do módulo.">
            Mapa do <Ganho>sistema</Ganho>
          </TituloCena>
        </div>
        <MapaDoSistema modulos={mapaDoSistema.modulos} video={mapaDoSistema.video} tituloDoVideo={demo.titulo} duracaoDoVideo={demo.duracao} />
      </Secao>

      {/* ---------------- CENA PRESA ---------------- */}
      <div id="cena">
        <Secao nome="guia-cena-intro" espaco="compacta" rotuladaPor="t-cena">
          <TituloCena id="t-cena" rotulo="<CenaPresa atos={[...]} telas={3}>" linhaFina="Role: o palco fica preso enquanto os 3 atos passam (--progresso 0→1 e data-ato). Com 'menos movimento', mostra a versão parada.">
            Cena presa à rolagem
          </TituloCena>
        </Secao>
        <CenaDeExemplo />
      </div>

      {/* ---------------- ESQUELETO ---------------- */}
      <Secao id="esqueleto" nome="guia-esqueleto" rotuladaPor="t-esq">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-esq" rotulo="Lacuna · Trilha · CabecaDePagina · Fecho">
            Blocos do esqueleto
          </TituloCena>
        </div>
        <Lacuna nome="exemplo" oQue="Espaço reservado: o agente de página troca pela seção pronta. O publicar.sh recusa página com lacuna." />
      </Secao>
      <Fecho publico="dois" origem="Guia vivo · Fecho" />

      {/* ---------------- ÍCONES ---------------- */}
      <Secao id="icones" nome="guia-icones" fundo="papel" rotuladaPor="t-icones">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-icones" rotulo='<Icone nome="…">' linhaFina="Ícones de linha próprios, traço 2, cor do texto. Emoji não é ícone.">
            Ícones
          </TituloCena>
        </div>
        <div className="guia-icones">
          {NOMES_DE_ICONE.map((n) => (
            <div key={n}>
              <Icone nome={n} />
              {n}
            </div>
          ))}
        </div>
      </Secao>
    </>
  );
}
