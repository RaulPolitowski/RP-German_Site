"use client";

import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from "react";
import { Botao } from "@/components/marca/Botao";
import { DialogoDeVideo } from "@/components/marca/DialogoDeVideo";
import { Icone, type NomeIcone } from "@/components/marca/Icone";
import type { CapaDoVideo } from "@/components/marca/ImagemDaCapa";
import { VideoFacade } from "@/components/marca/VideoFacade";
import { CartaoDor, SeloGanho } from "@/components/marca/pecas";
import { ASSUNTOS, linkComercial } from "@/lib/comercial";
import { cx } from "@/lib/cx";
import { rotuloDeTempo } from "@/lib/tempo";
import { movimentoReduzido } from "@/movimento/useMovimentoReduzido";
import {
  DADOS_DO_CONFIGURADOR as D,
  anuncioDoResultado,
  linhasDaMensagem,
  recomendar,
  type IdCanal,
  type Respostas,
} from "./regra";

export type PacoteDoConfigurador = { id: string; nome: string; paraQuem: string };
export type ModuloDoConfigurador = { id: string; nome: string; icone: string };
export type VideoDoConfigurador = { titulo: string; duracao: string; capa: CapaDoVideo | null };

type IdPergunta = "negocio" | "canais" | "dor" | "porte";
const PERGUNTAS = D.perguntas as Array<{
  id: IdPergunta;
  curto: string;
  titulo: string;
  tipo: "uma" | "varias";
  ajuda?: string;
  erro?: string;
  opcoes: Array<{ id: string; rotulo: string; ajuda?: string; icone?: string }>;
}>;
const TOTAL = PERGUNTAS.length;
const RESULTADO = TOTAL;
/** vídeo de antes da primeira resposta (o painel nunca fica vazio) */
const VIDEO_GERAL = { id: "mG36BchA98g", inicio: 0, legenda: "Demonstração completa" };
const ESPERA_AVANCO = 320;

function respostaDe(r: Respostas, id: IdPergunta): string | string[] | undefined {
  return id === "canais" ? r.canais : r[id];
}

/**
 * O configurador "Monte o seu pacote" no navegador. Use pelo <Configurador>
 * (servidor), que prepara os dados e o plano B sem JavaScript.
 *
 * Teclado e leitor de tela: cada pergunta é um <fieldset> com rádios ou caixas
 * de marcar nativos (setas, Espaço, Enter = Continuar); o foco vai para a
 * pergunta seguinte e o resultado é anunciado (aria-live). Com o mouse ou o
 * toque, escolher numa pergunta de uma resposta só já avança.
 */
export function ConfiguradorInterativo({
  origem,
  negocioInicial,
  pacotes,
  modulos,
  videos,
}: {
  /** como o comercial lê: "Home · Monte o seu pacote" */
  origem: string;
  negocioInicial?: Respostas["negocio"];
  pacotes: PacoteDoConfigurador[];
  modulos: ModuloDoConfigurador[];
  videos: Record<string, VideoDoConfigurador>;
}) {
  const base = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const inicio = negocioInicial ? 1 : 0;
  const [respostas, setRespostas] = useState<Respostas>({ negocio: negocioInicial, canais: [] });
  const [passo, setPasso] = useState(inicio);
  const [erro, setErro] = useState<string | null>(null);
  const [videoDaDor, setVideoDaDor] = useState(false);
  const [anuncio, setAnuncio] = useState("");

  const raiz = useRef<HTMLDivElement>(null);
  const tituloDoResultado = useRef<HTMLHeadingElement>(null);
  const interagiu = useRef(false);
  const ponteiro = useRef(false);
  const avanco = useRef<ReturnType<typeof setTimeout> | null>(null);

  const rec = useMemo(() => recomendar(respostas), [respostas]);
  const pacote = pacotes.find((p) => p.id === rec.pacote) ?? null;
  const gourmet = rec.pacote === "gourmet";
  const noResultado = passo === RESULTADO;
  const video = rec.video ?? VIDEO_GERAL;
  const infoVideo = videos[video.id];
  const infoVideoDor = rec.dor ? videos[rec.dor.video.id] : undefined;

  const limparAvanco = () => {
    if (avanco.current) clearTimeout(avanco.current);
    avanco.current = null;
  };
  useEffect(() => limparAvanco, []);

  const irPara = (n: number) => {
    limparAvanco();
    interagiu.current = true;
    setErro(null);
    setPasso(n);
  };

  // depois de trocar de passo (só quando a pessoa interagiu): foco e rolagem
  useEffect(() => {
    if (!interagiu.current) return;
    const el = raiz.current;
    if (!el) return;
    const topo = el.getBoundingClientRect().top;
    if (topo < 0 || topo > window.innerHeight * 0.6) {
      el.scrollIntoView({ block: "start", behavior: movimentoReduzido() ? "auto" : "smooth" });
    }
    if (passo === RESULTADO) {
      tituloDoResultado.current?.focus({ preventScroll: true });
    } else {
      const alvo =
        el.querySelector<HTMLInputElement>(`[data-passo="${passo}"] input:checked`) ??
        el.querySelector<HTMLInputElement>(`[data-passo="${passo}"] input`);
      alvo?.focus({ preventScroll: true });
    }
  }, [passo]);

  // o leitor de tela ouve o resultado
  useEffect(() => {
    if (noResultado && pacote) setAnuncio(anuncioDoResultado(pacote.nome, rec.turbinas));
    else setAnuncio("");
  }, [noResultado, pacote, rec.turbinas]);

  const escolher = (id: IdPergunta, valor: string) => {
    setErro(null);
    setRespostas((r) => {
      if (id === "canais") {
        const c = valor as IdCanal;
        return { ...r, canais: r.canais.includes(c) ? r.canais.filter((x) => x !== c) : [...r.canais, c] };
      }
      return { ...r, [id]: valor };
    });
  };

  const valido = (i: number) => {
    const q = PERGUNTAS[i];
    const v = respostaDe(respostas, q.id);
    return Array.isArray(v) ? v.length > 0 : Boolean(v);
  };

  const continuar = (e?: FormEvent) => {
    e?.preventDefault();
    const q = PERGUNTAS[passo];
    if (!valido(passo)) {
      setErro(q.erro ?? "Escolha uma opção para continuar.");
      return;
    }
    irPara(passo + 1);
  };

  const refazer = () => {
    setRespostas({ negocio: negocioInicial, canais: [] });
    setVideoDaDor(false);
    irPara(inicio);
  };

  const origemCompleta = `${origem} · ${D.mensagem.sufixoDaOrigem}`;
  const href = pacote ? linkComercial(origemCompleta, ASSUNTOS.proposta, linhasDaMensagem(respostas, pacote.nome, rec.turbinas)) : "";

  /* ---------------- uma pergunta ---------------- */
  const renderPergunta = (i: number) => {
    const q = PERGUNTAS[i];
    const atual = respostaDe(respostas, q.id);
    const ultimo = i === TOTAL - 1;
    const idErro = `${base}-erro-${q.id}`;
    const idAjuda = `${base}-ajuda-${q.id}`;
    const numeros = q.id === "porte";
    return (
      <form key={q.id} className="gt-config__passo" data-passo={i} onSubmit={continuar} noValidate>
        <fieldset
          className="gt-config__grupo"
          aria-describedby={cx(q.ajuda && idAjuda, erro && idErro) || undefined}
        >
          <legend className="gt-config__pergunta">
            <span className="gt-rotulo gt-config__contador">
              Pergunta {i + 1} de {TOTAL}
            </span>
            <span className="gt-config__titulo-pergunta">{q.titulo}</span>
          </legend>
          {q.ajuda && (
            <p id={idAjuda} className="gt-config__ajuda">
              {q.ajuda}
            </p>
          )}
          <div
            className={cx("gt-config__opcoes", numeros && "gt-config__opcoes--numeros", q.opcoes.length > 6 && "gt-config__opcoes--muitas")}
            onPointerDown={() => {
              ponteiro.current = true;
            }}
            onKeyDown={(e) => {
              ponteiro.current = false;
              // Enter numa opção = Continuar (igual em todo navegador)
              if (e.key === "Enter" && (e.target as HTMLElement).tagName === "INPUT") {
                e.preventDefault();
                continuar();
              }
            }}
          >
            {q.opcoes.map((o) => {
              const marcada = Array.isArray(atual) ? atual.includes(o.id) : atual === o.id;
              return (
                <label key={o.id} className="gt-config__opcao" data-marcada={marcada ? "" : undefined} data-opcao={o.id}>
                  <input
                    className="gt-config__entrada"
                    type={q.tipo === "uma" ? "radio" : "checkbox"}
                    name={`${base}-${q.id}`}
                    value={o.id}
                    checked={marcada}
                    onChange={() => escolher(q.id, o.id)}
                    onClick={() => {
                      if (q.tipo !== "uma" || !ponteiro.current) return;
                      // mouse/toque: escolheu, avança (dá tempo de ver a marca)
                      setRespostas((r) => ({ ...r, [q.id]: o.id }));
                      limparAvanco();
                      avanco.current = setTimeout(() => irPara(i + 1), ESPERA_AVANCO);
                    }}
                  />
                  {o.icone && (
                    <span className="gt-config__icone" aria-hidden="true">
                      <Icone nome={o.icone as NomeIcone} />
                    </span>
                  )}
                  <span className="gt-config__textos">
                    <span className="gt-config__rotulo-opcao">{o.rotulo}</span>
                    {o.ajuda && <span className="gt-config__ajuda-opcao">{o.ajuda}</span>}
                  </span>
                  <span className={cx("gt-config__marca", q.tipo === "varias" && "gt-config__marca--caixa")} aria-hidden="true">
                    <Icone nome="check" />
                  </span>
                </label>
              );
            })}
          </div>
          {erro && (
            <p id={idErro} className="gt-config__erro" role="alert">
              <Icone nome="alerta" />
              {erro}
            </p>
          )}
        </fieldset>
        <div className="gt-config__navegacao">
          {i > 0 ? (
            <Botao variante="secundario" icone="seta" className="gt-config__voltar" onClick={() => irPara(i - 1)}>
              Voltar
            </Botao>
          ) : (
            <span />
          )}
          <Botao type="submit" iconeFim="seta">
            {ultimo ? "Ver o meu pacote" : "Continuar"}
          </Botao>
        </div>
      </form>
    );
  };

  /* ---------------- o resultado ---------------- */
  const renderResultado = () => {
    if (!pacote) return null;
    return (
      <div className="gt-config__resultado" data-resultado data-config-pacote={pacote.nome} data-config-turbinas={rec.turbinas.map((t) => t.rotulo).join("|")}>
        <span className="gt-rotulo gt-config__entra" style={{ ["--i" as string]: 0 }}>
          Resultado // {D.resultado.rotulo}
        </span>
        <h3 ref={tituloDoResultado} tabIndex={-1} className="gt-config__titulo-resultado gt-config__entra" style={{ ["--i" as string]: 1 }}>
          <span className="gt-config__titulo-resultado-pre">O pacote certo para você é o</span>
          <span className={cx("gt-config__pilula", "gt-config__pilula--grande", gourmet && "gt-config__pilula--gourmet")} data-config-nome>
            {pacote.nome}
          </span>
        </h3>
        {rec.turbinas.length > 0 && (
          <ul className="gt-config__turbinas gt-config__entra" style={{ ["--i" as string]: 2 }} aria-label="Turbinas que somam ao pacote">
            {rec.turbinas.map((t) => (
              <li key={t.id} className="gt-config__turbina" data-turbina={t.id}>
                <span aria-hidden="true">+</span>
                <Icone nome={t.icone as NomeIcone} />
                {t.rotulo}
              </li>
            ))}
          </ul>
        )}
        <p className="gt-config__para-quem gt-config__entra" style={{ ["--i" as string]: 3 }}>
          {pacote.paraQuem}.
        </p>

        <div className="gt-config__porque gt-config__entra" style={{ ["--i" as string]: 4 }}>
          <h4 className="gt-rotulo">Por que este pacote</h4>
          <ul>
            {rec.porque.map((l) => (
              <li key={l}>
                <Icone nome="check" />
                {l}
              </li>
            ))}
          </ul>
        </div>

        {rec.dor && (
          <div className="gt-config__virada gt-config__entra" style={{ ["--i" as string]: 5 }}>
            <p className="sr-only">
              Problema: {rec.dor.cartao.replace(/\?$/, "")}. Solução: {rec.dor.selo}.
            </p>
            <div className="gt-config__virada-pecas" aria-hidden="true">
              <CartaoDor className="gt-config__dor">{rec.dor.cartao}</CartaoDor>
              <span className="gt-config__seta">
                <Icone nome="seta" />
              </span>
              <SeloGanho className="gt-config__selo">{rec.dor.selo}</SeloGanho>
            </div>
            <p className="gt-config__frase">{rec.dor.frase}</p>
            {infoVideoDor && (
              <Botao variante="secundario" tamanho="pequeno" icone="play" extra={rotuloDeTempo(rec.dor.video.inicio)} onClick={() => setVideoDaDor(true)}>
                Ver o capítulo
              </Botao>
            )}
          </div>
        )}

        <div className="gt-config__fecho gt-config__entra" style={{ ["--i" as string]: 6 }}>
          <p className="gt-config__valor">
            <strong>{D.resultado.valor.split(". ")[0]}.</strong> {D.resultado.valor.split(". ").slice(1).join(". ")}
          </p>
          <Botao
            key={href}
            href={href}
            externo
            tamanho="grande"
            icone="whatsapp"
            className="gt-config__cta"
            data-contato="comercial"
            data-origem={origemCompleta}
            data-config-whatsapp
          >
            {D.resultado.botao}
          </Botao>
          <p className="gt-config__linha-final">{D.resultado.linhaFinal}</p>
          <button type="button" className="gt-config__refazer" onClick={refazer}>
            {D.resultado.refazer}
          </button>
        </div>
      </div>
    );
  };

  /* ---------------- o painel ao vivo ---------------- */
  const acesos = new Set(rec.modulos);
  const progresso = noResultado ? TOTAL : passo;

  return (
    <div ref={raiz} className={cx("gt-config__console", noResultado && "gt-config__console--resultado")} data-passo-atual={noResultado ? "resultado" : passo}>
      <div className="gt-config__palco">
        <nav className="gt-config__progresso" aria-label="Perguntas do configurador">
          <ol>
            {PERGUNTAS.map((q, i) => {
              const feita = i < progresso && valido(i);
              const atual = i === passo;
              const v = respostaDe(respostas, q.id);
              const texto = Array.isArray(v)
                ? v.map((c) => D.textos.canais[c as IdCanal]).join(", ")
                : v
                  ? (q.opcoes.find((o) => o.id === v)?.rotulo ?? "")
                  : "";
              return (
                <li key={q.id} data-feita={feita ? "" : undefined} aria-current={atual ? "step" : undefined}>
                  {feita && !atual ? (
                    <button type="button" onClick={() => irPara(i)} aria-label={`Mudar a resposta de ${q.curto}: ${texto}`}>
                      <span className="gt-config__progresso-barra" aria-hidden="true" />
                      <span className="gt-config__progresso-nome">{q.curto}</span>
                      <span className="gt-config__progresso-resposta">{texto}</span>
                    </button>
                  ) : (
                    <span className="gt-config__progresso-item">
                      <span className="gt-config__progresso-barra" aria-hidden="true" />
                      <span className="gt-config__progresso-nome">{q.curto}</span>
                      {atual && <span className="sr-only"> (pergunta atual)</span>}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        {!noResultado && pacote && (
          <p className="gt-config__resumo-celular" aria-hidden="true">
            <span className="gt-rotulo">O seu pacote até agora</span>
            <span className={cx("gt-config__pilula", gourmet && "gt-config__pilula--gourmet")}>{pacote.nome}</span>
          </p>
        )}

        {noResultado ? renderResultado() : renderPergunta(passo)}
      </div>

      <aside className="gt-config__painel" aria-label="O seu pacote, montado com as suas respostas">
        <div className="gt-config__painel-conteudo">
        {!noResultado && (
          <div className="gt-config__painel-topo">
            <span className="gt-rotulo">O seu pacote // ao vivo</span>
            {pacote ? (
              <span key={pacote.id} className={cx("gt-config__pilula", "gt-config__pilula--painel", gourmet && "gt-config__pilula--gourmet")}>
                {pacote.nome}
              </span>
            ) : (
              <span className="gt-config__pilula gt-config__pilula--vazia">Responda e veja</span>
            )}
            {rec.turbinas.length > 0 && (
              <ul className="gt-config__turbinas gt-config__turbinas--painel" aria-label="Turbinas">
                {rec.turbinas.map((t) => (
                  <li key={t.id} className="gt-config__turbina">
                    <span aria-hidden="true">+</span>
                    {t.rotulo}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className="gt-config__mapa">
          <p className="gt-rotulo">{noResultado ? "O que vem no seu pacote" : "O que acende no seu sistema"}</p>
          <ul>
            {modulos.map((m, i) => {
              const aceso = acesos.has(m.id);
              return (
                <li key={m.id} className="gt-config__modulo" data-aceso={aceso ? "" : undefined} style={{ ["--i" as string]: i }}>
                  <Icone nome={m.icone as NomeIcone} />
                  {m.nome}
                  <span className="sr-only">{aceso ? " (vem no pacote)" : " (não vem)"}</span>
                </li>
              );
            })}
            {rec.extras.map((x, i) => (
              <li key={x} className="gt-config__modulo gt-config__modulo--extra" data-aceso="" style={{ ["--i" as string]: modulos.length + i }}>
                {x}
              </li>
            ))}
          </ul>
        </div>

        {infoVideo && (
          <div className="gt-config__video">
            <p className="gt-rotulo">{rec.video ? "Veja no seu negócio" : "Veja o sistema funcionando"}</p>
            <VideoFacade
              key={`${video.id}-${video.inicio}`}
              id={video.id}
              titulo={video.legenda ?? infoVideo.titulo}
              duracao={infoVideo.duracao}
              inicio={video.inicio}
              capa={infoVideo.capa}
              semRodape
            />
          </div>
        )}
        </div>
      </aside>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {anuncio}
      </p>

      {rec.dor && infoVideoDor && (
        <DialogoDeVideo
          aberto={videoDaDor}
          aoFechar={() => setVideoDaDor(false)}
          id={rec.dor.video.id}
          titulo={`${infoVideoDor.titulo} · ${rec.dor.selo}`}
          duracao={infoVideoDor.duracao}
          inicio={rec.dor.video.inicio}
        />
      )}
    </div>
  );
}
