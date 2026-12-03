/**
 * SEÇÕES do modelo de página de negócio (servidor = 0 KB de JS, exceto os
 * botões de vídeo). Ordem da fórmula: dor do dono → a German Tech resolve (tela
 * real, funções) → antes × agora → vídeo → pacote → equipe → perguntas → fecho.
 * Cada seção recebe o texto pronto (C:\temp\site-2027\conteudo\<pagina>.md).
 */
import { Suspense, type ReactNode } from "react";
import { LogoParceiro, type IdDoParceiro } from "@/components/marca/LogoParceiro";
import "./paginas-negocio.css";
import { Trilha } from "@/components/blocos/Trilha";
import { Botao } from "@/components/marca/Botao";
import { Icone } from "@/components/marca/Icone";
import { Secao, type PropsSecao } from "@/components/marca/Secao";
import { CartaoDor, CartaoVidro, Chip, Rotulo, SeloGanho, TituloCena } from "@/components/marca/pecas";
import { JsonLd } from "@/components/seo/JsonLd";
import type { CapaDoVideo } from "@/components/marca/ImagemDaCapa";
import { perguntasFrequentes } from "@/lib/jsonld";
import { IconeNegocio, type NomeIconeNegocio } from "./IconeNegocio";
import { Foto, Tela } from "./Imagem";
import type { NomeFoto, NomeTela } from "./midia";
import { BotaoVideo, CartaoVideo, VideoDoNegocio, type Capitulo, type RefVideo } from "./Video";
import { cx } from "@/lib/cx";

/* ------------------------------------------------------------------ */
/* Cabeça de seção                                                     */
/* ------------------------------------------------------------------ */
export function CabecaDeSecao({
  id,
  rotulo,
  titulo,
  texto,
  centro,
  lado,
}: {
  id: string;
  rotulo: ReactNode;
  titulo: ReactNode;
  texto?: ReactNode;
  centro?: boolean;
  /** algo à direita do título no desktop (ex.: um botão) */
  lado?: ReactNode;
}) {
  const cabeca = (
    <div className={cx("pn-cabeca", centro && "pn-cabeca--centro")}>
      <TituloCena id={id} rotulo={rotulo} centro={centro}>
        {titulo}
      </TituloCena>
      {texto && (typeof texto === "string" ? <p className="pn-texto">{texto}</p> : texto)}
    </div>
  );
  return lado ? (
    <div className="pn-cabeca__dupla">
      {cabeca}
      <div>{lado}</div>
    </div>
  ) : (
    cabeca
  );
}

/* ------------------------------------------------------------------ */
/* Abertura                                                            */
/* ------------------------------------------------------------------ */
export type DadosDoPalco = {
  /** tela principal (paisagem = computador em perspectiva; retrato = celular grande) */
  principal: NomeTela;
  /** celular que entra por cima, no canto */
  celular?: NomeTela;
  /** celular largo (ex.: dois aparelhos na mesma imagem) */
  celularLargo?: boolean;
  /** a dor que vira ganho, presa ao palco */
  virada?: { dor: string; ganho: string };
};

export function Palco({ principal, celular, celularLargo, virada, retrato, extra }: DadosDoPalco & { retrato?: boolean; extra?: ReactNode }) {
  return (
    <figure className={cx("pn-palco", retrato && "pn-palco--retrato")}>
      <div className="pn-palco__cena">
        <div className="pn-palco__principal">
          <Tela nome={principal} sizes={retrato ? "(min-width: 1024px) 340px, 64vw" : "(min-width: 1360px) 620px, (min-width: 1024px) 46vw, 92vw"} prioridade />
        </div>
        {celular && (
          <div className={cx("pn-palco__celular", celularLargo && "pn-palco__celular--largo")}>
            <Tela nome={celular} sizes={celularLargo ? "(min-width: 1024px) 330px, 50vw" : "(min-width: 1024px) 210px, 34vw"} />
          </div>
        )}
        {virada && (
          <div className="pn-virada">
            <p className="sr-only">
              Problema: {virada.dor} Solução: {virada.ganho}.
            </p>
            <span aria-hidden="true">
              <CartaoDor como="span" className="pn-virada__dor">
                {virada.dor}
              </CartaoDor>
              <SeloGanho className="pn-virada__ganho">{virada.ganho}</SeloGanho>
            </span>
          </div>
        )}
      </div>
      {extra}
      <figcaption className="pn-palco__legenda">{retrato ? "Tela real do sistema" : "Telas reais do sistema"}, com dados de demonstração.</figcaption>
    </figure>
  );
}

/**
 * Palco SEM tela: o caminho de um atendimento em passos (cartão de vidro,
 * ícones e chips da marca). Para produto que ainda não tem tela segura para o
 * site (Atendente de IA, Atendimento em equipe). Nunca imitar a tela do
 * produto nem a de um aplicativo de mensagens.
 */
export type PassoDoPalco = { icone: NomeIconeNegocio; titulo: string; texto?: string; chips?: string[] };

export function PalcoDePassos({
  rotulo,
  passos,
  virada,
  legenda,
}: {
  rotulo: string;
  passos: PassoDoPalco[];
  virada?: { dor: string; ganho: string };
  legenda: string;
}) {
  return (
    <figure className="pn-palco pn-palco--passos">
      <div className="pn-palco__cena">
        <CartaoVidro className="pn-passos-palco">
          <Rotulo como="p" className="pn-passos-palco__rotulo">
            {rotulo}
          </Rotulo>
          <ol className="pn-passos-palco__lista">
            {passos.map((p, i) => (
              <li key={p.titulo} style={{ ["--i" as string]: i }}>
                <span className="pn-passos-palco__icone" aria-hidden="true">
                  <IconeNegocio nome={p.icone} />
                </span>
                <div className="pn-passos-palco__corpo">
                  <strong>{p.titulo}</strong>
                  {p.texto && <span className="pn-passos-palco__texto">{p.texto}</span>}
                  {p.chips && p.chips.length > 0 && (
                    <span className="pn-passos-palco__chips">
                      {p.chips.map((c) => (
                        <Chip key={c} pequeno>
                          {c}
                        </Chip>
                      ))}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </CartaoVidro>
        {virada && (
          <div className="pn-virada">
            <p className="sr-only">
              Problema: {virada.dor} Solução: {virada.ganho}.
            </p>
            <span aria-hidden="true">
              <CartaoDor como="span" className="pn-virada__dor">
                {virada.dor}
              </CartaoDor>
              <SeloGanho className="pn-virada__ganho">{virada.ganho}</SeloGanho>
            </span>
          </div>
        )}
      </div>
      <figcaption className="pn-palco__legenda">{legenda}</figcaption>
    </figure>
  );
}

export function Abertura({
  trilha,
  rotulo,
  pergunta,
  titulo,
  apoio,
  acoes,
  palco,
  variedade,
  rotuloVariedade = "Para",
  tituloLongo,
  marcas,
  nota,
}: {
  /** logos oficiais dos parceiros que a página vende ("Integra com"), embaixo dos botões */
  marcas?: IdDoParceiro[];
  /** linha pequena embaixo dos botões (ex.: "Contratado à parte do sistema German Tech.") */
  nota?: ReactNode;
  /** h1 comprido (palavra-chave longa): um degrau menor */
  tituloLongo?: boolean;
  trilha: { nome: string; caminho: string };
  rotulo: ReactNode;
  pergunta: ReactNode;
  titulo: ReactNode;
  apoio: ReactNode;
  acoes: ReactNode;
  palco: ReactNode;
  variedade?: string[];
  rotuloVariedade?: string;
}) {
  return (
    // sem <Suspense>: com ele o React manda o bloco (e o H1) para o fim do HTML,
    // escondido, e só o põe no lugar com JavaScript — ruim para busca e leitores
    <>
      <Secao nome="abertura" fundo="cinema" opcoesCinema={{ grade: true, colchetes: true }} espaco="colada" rotuladaPor="titulo-pagina" className="pn-abertura">
        <div className="pn-abertura__grade">
          <div className="pn-abertura__texto">
            <Trilha itens={[trilha]} />
            <div className="pn-rotulo-linha">{rotulo}</div>
            <p className="pn-abertura__pergunta">{pergunta}</p>
            <h1 id="titulo-pagina" className={cx("gt-titulo gt-titulo--pagina", tituloLongo && "pn-h1--longo")}>
              {titulo}
            </h1>
            <p className="pn-abertura__apoio">{apoio}</p>
            <div className="gt-acoes gt-acoes--empilhar">{acoes}</div>
            {nota && <p className="pn-nota pn-abertura__nota">{nota}</p>}
            {marcas && marcas.length > 0 && (
              <div className="pn-abertura__marcas">
                <Rotulo como="p">Integra com</Rotulo>
                <ul className="gt-logos-parceiros">
                  {marcas.map((id) => (
                    <li key={id}>
                      <LogoParceiro id={id} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          {palco}
        </div>
        {variedade && variedade.length > 0 && (
          <div className="pn-variedade">
            <Rotulo id="rotulo-variedade">{rotuloVariedade}</Rotulo>
            <ul aria-labelledby="rotulo-variedade">
              {variedade.map((v, i) => (
                <li key={v} style={{ ["--i" as string]: i }}>
                  <Chip pequeno apagado>
                    {v}
                  </Chip>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Secao>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Dores que viram ganho                                               */
/* ------------------------------------------------------------------ */
export type DorDoDono = { dor: string; solucao: string; ganho: string };

export function LinhaDeGanho({ children }: { children: ReactNode }) {
  return (
    <p className="pn-ganho-linha" style={{ margin: 0 }}>
      <span className="pn-ganho-linha__seta" aria-hidden="true">
        <Icone nome="seta-cima" />
      </span>
      <span className="pn-ganho-linha__texto">
        <span className="pn-ganho-linha__rotulo">Você ganha</span>
        <span className="pn-ganho-linha__valor">{children}</span>
      </span>
    </p>
  );
}

export function Dores({
  id = "dores",
  rotulo,
  titulo,
  texto,
  itens,
  acao,
  ...secao
}: {
  id?: string;
  rotulo: ReactNode;
  titulo: ReactNode;
  texto?: ReactNode;
  itens: DorDoDono[];
  acao?: ReactNode;
} & Pick<PropsSecao, "tema" | "fundo">) {
  const t = `t-${id}`;
  return (
    <Suspense>
      <Secao nome={id} id={id} rotuladaPor={t} {...secao}>
        <CabecaDeSecao id={t} rotulo={rotulo} titulo={titulo} texto={texto} />
        <ul className={cx("pn-dores", itens.length === 4 && "pn-dores--4")}>
          {itens.map((d, i) => (
            <li key={d.dor}>
              <CartaoVidro como="article" className="pn-dor-cartao" data-pn-revelar="" data-pn-atraso={String(Math.min(i + 1, 6))}>
                <CartaoDor como="h3" className="pn-dor-cartao__dor">
                  {d.dor}
                </CartaoDor>
                <p className="pn-dor-cartao__solucao">{d.solucao}</p>
                <LinhaDeGanho>{d.ganho}</LinhaDeGanho>
              </CartaoVidro>
            </li>
          ))}
        </ul>
        {acao && <div className="pn-dores__acao">{acao}</div>}
      </Secao>
    </Suspense>
  );
}

/* ------------------------------------------------------------------ */
/* O que o sistema faz (grupos de funções)                             */
/* ------------------------------------------------------------------ */
export type ItemDeFuncao = string | { texto: string; pacote?: string };
export type GrupoDeFuncoes = {
  titulo: string;
  icone: NomeIconeNegocio;
  itens: ItemDeFuncao[];
  video?: RefVideo;
  tela?: NomeTela;
  /** a tela é um celular (fica centralizada, sem moldura) */
  telaCelular?: boolean;
};

export function Funcoes({
  id = "funcoes",
  rotulo,
  titulo,
  texto,
  grupos,
  nota,
  colunas,
  ...secao
}: {
  id?: string;
  rotulo: ReactNode;
  titulo: ReactNode;
  texto?: ReactNode;
  grupos: GrupoDeFuncoes[];
  nota?: ReactNode;
  colunas?: 2 | 3;
} & Pick<PropsSecao, "tema" | "fundo">) {
  const t = `t-${id}`;
  return (
    <Suspense>
      <Secao nome={id} id={id} rotuladaPor={t} {...secao}>
        <CabecaDeSecao id={t} rotulo={rotulo} titulo={titulo} texto={texto} />
        <ul className={cx("pn-funcoes", colunas === 3 && "pn-funcoes--3")} style={{ listStyle: "none" }}>
          {grupos.map((g, i) => (
            <li key={g.titulo} data-pn-revelar="" data-pn-atraso={String(Math.min(i + 1, 6))}>
              <CartaoVidro como="article" className="pn-grupo">
                <div className="pn-grupo__topo">
                  <span className="pn-grupo__icone" aria-hidden="true">
                    <IconeNegocio nome={g.icone} />
                  </span>
                  <h3>{g.titulo}</h3>
                </div>
                <ul className="pn-lista">
                  {g.itens.map((it) => {
                    const texto = typeof it === "string" ? it : it.texto;
                    const pacote = typeof it === "string" ? undefined : it.pacote;
                    return (
                      <li key={texto}>
                        <Icone nome="check" />
                        {texto}
                        {pacote && (
                          <Chip pequeno className="pn-chip-pacote">
                            {pacote}
                          </Chip>
                        )}
                      </li>
                    );
                  })}
                </ul>
                {g.tela && (
                  <div className={cx("pn-grupo__tela", g.telaCelular && "pn-grupo__tela--celular")}>
                    <Tela nome={g.tela} sizes={g.telaCelular ? "230px" : "(min-width: 900px) 560px, 92vw"} />
                  </div>
                )}
                {g.video && (
                  <div className="pn-grupo__rodape">
                    <BotaoVideo video={g.video} texto="Ver o capítulo" tamanho="pequeno" extra={g.video.inicio ? undefined : g.video.duracao} />
                  </div>
                )}
              </CartaoVidro>
            </li>
          ))}
        </ul>
        {nota && <p className="pn-nota pn-funcoes__nota">{nota}</p>}
      </Secao>
    </Suspense>
  );
}

/* ------------------------------------------------------------------ */
/* Etapas em corrente (a linha acende uma vez ao entrar na tela)       */
/* ------------------------------------------------------------------ */
export type Etapa = { titulo: string; texto?: ReactNode; itens?: string[]; video?: RefVideo };

export function Corrente({ etapas, rotulo }: { etapas: Etapa[]; rotulo: string }) {
  return (
    <ol className="pn-corrente pn-corrente--linha" style={{ ["--etapas" as string]: etapas.length }} aria-label={rotulo}>
      {etapas.map((e, i) => (
        <li key={e.titulo} data-pn-revelar="" data-pn-atraso={String(Math.min(i + 1, 6))}>
          <CartaoVidro como="article" className="pn-etapa">
            <span className="pn-etapa__num" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3>{e.titulo}</h3>
            {e.texto && <p>{e.texto}</p>}
            {e.itens && (
              <ul className="pn-lista">
                {e.itens.map((it) => (
                  <li key={it}>
                    <Icone nome="check" />
                    {it}
                  </li>
                ))}
              </ul>
            )}
            {e.video && (
              <div className="pn-grupo__rodape">
                <BotaoVideo video={e.video} texto="Ver o capítulo" tamanho="pequeno" />
              </div>
            )}
          </CartaoVidro>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* Antes × agora                                                       */
/* ------------------------------------------------------------------ */
export function AntesEAgora({
  id = "antes-e-agora",
  rotulo = "Antes × agora",
  titulo,
  exemplo,
  antes,
  agora,
  ganho,
  ...secao
}: {
  id?: string;
  rotulo?: ReactNode;
  titulo: ReactNode;
  /** "Exemplo com dados fictícios de …" */
  exemplo: string;
  antes: string[];
  agora: string[];
  ganho: string;
} & Pick<PropsSecao, "tema" | "fundo">) {
  const t = `t-${id}`;
  return (
    <Suspense>
      <Secao nome={id} id={id} rotuladaPor={t} tema="claro" fundo="papel" {...secao}>
        <CabecaDeSecao id={t} rotulo={rotulo} titulo={titulo} texto={<p className="pn-nota">{exemplo}</p>} />
        <div className="pn-antes-agora">
          <section className="pn-lado pn-lado--antes" aria-labelledby={`${id}-antes`} data-pn-revelar="">
            <div className="pn-lado__cabeca">
              <h3 id={`${id}-antes`} className="pn-lado__marca">
                <Icone nome="alerta" />
                Antes
              </h3>
            </div>
            <ol className="pn-passos">
              {antes.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ol>
          </section>
          <span className="pn-antes-agora__x" aria-hidden="true">
            ×
          </span>
          <CartaoVidro como="section" className="pn-lado pn-lado--agora" aria-labelledby={`${id}-agora`} data-pn-revelar="" data-pn-atraso="2">
            <div className="pn-lado__cabeca">
              <h3 id={`${id}-agora`} className="pn-lado__marca">
                <Icone nome="check" />
                Agora, com a German Tech
              </h3>
            </div>
            <ol className="pn-passos">
              {agora.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ol>
          </CartaoVidro>
        </div>
        <div className="pn-antes-agora__selo" data-pn-revelar="" data-pn-atraso="3">
          <SeloGanho>{ganho}</SeloGanho>
        </div>
      </Secao>
    </Suspense>
  );
}

/* ------------------------------------------------------------------ */
/* Vídeo do negócio                                                    */
/* ------------------------------------------------------------------ */
export type VideoDaSecao = { video: RefVideo; capa?: CapaDoVideo | null; capitulos: Capitulo[]; titulo?: string };
export type VideoDeApoio = { video: RefVideo; capa?: CapaDoVideo | null; titulo?: string; resumo?: string };

export function SecaoDeVideo({
  id = "video",
  rotulo,
  titulo,
  texto,
  videos,
  apoio,
  ...secao
}: {
  id?: string;
  rotulo: ReactNode;
  titulo: ReactNode;
  texto?: ReactNode;
  videos: VideoDaSecao[];
  apoio?: VideoDeApoio[];
} & Pick<PropsSecao, "tema" | "fundo">) {
  const t = `t-${id}`;
  return (
    <Suspense>
      <Secao nome={id} id={id} rotuladaPor={t} fundo="cinema" opcoesCinema={{ suave: true }} {...secao}>
        <CabecaDeSecao id={t} rotulo={rotulo} titulo={titulo} texto={texto} />
        {videos.length === 1 ? (
          <VideoDoNegocio video={videos[0].video} capa={videos[0].capa} capitulos={videos[0].capitulos} idTitulo={`${id}-capitulos`} />
        ) : (
          <div className="pn-video-dupla">
            {videos.map((v, i) => (
              <div key={v.video.id} className="pn-video-dupla__item">
                {v.titulo && <h3>{v.titulo}</h3>}
                <VideoDoNegocio video={v.video} capa={v.capa} capitulos={v.capitulos} idTitulo={`${id}-capitulos-${i}`} />
              </div>
            ))}
          </div>
        )}
        {apoio && apoio.length > 0 && (
          <div className="pn-apoio">
            <h3 className="gt-rotulo" id={`${id}-apoio`}>
              Veja também
            </h3>
            <ul className="pn-apoio__grade" style={{ ["--n" as string]: Math.min(apoio.length, 4) }} aria-labelledby={`${id}-apoio`}>
              {apoio.map((a) => (
                <li key={`${a.video.id}-${a.video.inicio ?? 0}`}>
                  <CartaoVideo video={a.video} capa={a.capa} titulo={a.titulo} resumo={a.resumo} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </Secao>
    </Suspense>
  );
}

/* ------------------------------------------------------------------ */
/* Equipe (você não fica sozinho)                                       */
/* ------------------------------------------------------------------ */
export function ItensComIcone({ itens }: { itens: Array<{ icone: NomeIconeNegocio; texto: ReactNode }> }) {
  return (
    <ul className="pn-itens-icone">
      {itens.map((it, i) => (
        <li key={i} data-pn-revelar="" data-pn-atraso={String(Math.min(i + 1, 6))}>
          <span aria-hidden="true">
            <IconeNegocio nome={it.icone} />
          </span>
          <span>{it.texto}</span>
        </li>
      ))}
    </ul>
  );
}

export function Equipe({
  id = "equipe",
  rotulo = "Equipe própria",
  titulo,
  itens,
  foto,
  legendaDaFoto = "A nossa equipe, em Toledo (PR)",
  ...secao
}: {
  id?: string;
  rotulo?: ReactNode;
  titulo: ReactNode;
  itens: Array<{ icone: NomeIconeNegocio; texto: ReactNode }>;
  foto: NomeFoto;
  legendaDaFoto?: string;
} & Pick<PropsSecao, "tema" | "fundo">) {
  const t = `t-${id}`;
  return (
    <Suspense>
      <Secao nome={id} id={id} rotuladaPor={t} fundo="papel" {...secao}>
        <div className="pn-equipe">
          <div>
            <CabecaDeSecao id={t} rotulo={rotulo} titulo={titulo} />
            <ItensComIcone itens={itens} />
            <p style={{ margin: "26px 0 0" }}>
              <a className="pn-link" href="/suporte-e-implantacao">
                Conheça o suporte e a implantação
                <Icone nome="seta" />
              </a>
            </p>
          </div>
          <figure className="pn-equipe__foto" data-pn-revelar="">
            <Foto nome={foto} sizes="(min-width: 960px) 560px, 92vw" />
            <figcaption>{legendaDaFoto}</figcaption>
          </figure>
        </div>
      </Secao>
    </Suspense>
  );
}

/* ------------------------------------------------------------------ */
/* Perguntas (objeções respondidas)                                    */
/* ------------------------------------------------------------------ */
export type Pergunta = { pergunta: string; resposta: string; link?: { texto: string; href: string } };

export function Perguntas({
  id = "perguntas",
  rotulo,
  titulo,
  itens,
  ...secao
}: {
  id?: string;
  rotulo: ReactNode;
  titulo: ReactNode;
  itens: Pergunta[];
} & Pick<PropsSecao, "tema" | "fundo">) {
  const t = `t-${id}`;
  return (
    <Suspense>
      <Secao nome={id} id={id} rotuladaPor={t} tema="claro" {...secao}>
        <JsonLd dados={perguntasFrequentes(itens.map((p) => ({ pergunta: p.pergunta, resposta: p.link ? `${p.resposta} ${p.link.texto}.` : p.resposta })))} />
        <CabecaDeSecao id={t} rotulo={rotulo} titulo={titulo} centro />
        <ul className="pn-faq pn-faq--centro">
          {itens.map((p) => (
            <li key={p.pergunta}>
              <details>
                <summary>
                  <span>{p.pergunta}</span>
                  <Icone nome="seta-baixo" />
                </summary>
                <div className="pn-faq__resposta">
                  <p>
                    {p.resposta}
                    {p.link && (
                      <>
                        {" "}
                        <a href={p.link.href}>{p.link.texto}</a>.
                      </>
                    )}
                  </p>
                </div>
              </details>
            </li>
          ))}
        </ul>
      </Secao>
    </Suspense>
  );
}

/* ------------------------------------------------------------------ */
/* Peças pequenas                                                      */
/* ------------------------------------------------------------------ */
/** Botão "Solicite sua demonstração" (texto fixo, leva a /demonstracao). */
export function BotaoDemonstracao({ tamanho = "grande" }: { tamanho?: "normal" | "grande" }) {
  return (
    <Botao href="/demonstracao" tamanho={tamanho}>
      Solicite sua demonstração
    </Botao>
  );
}

/**
 * Fronteira de hidratação: o React hidrata cada bloco numa tarefa própria e
 * devolve a vez ao navegador entre um e outro (menos tempo de bloqueio no
 * celular). O conteúdo já vem pronto no HTML; nada fica "carregando".
 */
export function Bloco({ children }: { children: ReactNode }) {
  return <Suspense>{children}</Suspense>;
}

/** Convite leve para a demonstração (texto da lista fechada de botões). */
export function BotaoQueroVer() {
  return (
    <Botao href="/demonstracao" tamanho="grande">
      Quero ver no meu negócio
    </Botao>
  );
}

/** Chip laranja do Gourmet. */
export function ChipGourmet({ pequeno }: { pequeno?: boolean }) {
  return (
    <Chip pequeno={pequeno} className="pn-chip-gourmet">
      Gourmet
    </Chip>
  );
}
