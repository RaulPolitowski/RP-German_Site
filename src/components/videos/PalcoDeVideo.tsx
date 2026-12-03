"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Icone } from "@/components/marca/Icone";
import { ImagemDaCapa, type CapaDoVideo } from "@/components/marca/ImagemDaCapa";
import { cx } from "@/lib/cx";
import { duracaoPorExtenso } from "@/lib/tempo";
import { EVENTO_TRECHO, ORIGEM_YT, pedirTrecho, tempoPorExtenso, urlDoPlayerComControle, type PedidoDeTrecho } from "./player";

export type CapituloDoPalco = { inicio: number; rotulo: string; titulo: string };

export type PropsPalco = {
  id: string;
  titulo: string;
  duracao: string;
  capa?: CapaDoVideo | null;
  capitulos: CapituloDoPalco[];
  /** onde o player começa quando a pessoa toca na capa */
  inicio?: number;
  /** a capa é o conteúdo principal da dobra */
  prioridade?: boolean;
  /** destaque = capa com o título por cima (biblioteca); pagina = capa limpa */
  variante?: "destaque" | "pagina";
  /** texto sobre a capa (variante destaque) */
  tituloNaCapa?: ReactNode;
  rotuloNaCapa?: ReactNode;
  tituloDaLista?: string;
  /** nível do título "Capítulos" (h2 na página do vídeo, h3 dentro de uma seção) */
  nivelDaLista?: 2 | 3;
  /** sizes da capa */
  tamanhos?: string;
};

type Mensagem = { event?: string; info?: { currentTime?: number; playerState?: number } };

/**
 * PALCO DE VÍDEO: player leve (capa + botão; o iframe do youtube-nocookie só
 * nasce no clique) com os capítulos ao lado.
 * - Capítulo clicado com o vídeo parado: o player liga já no trecho (start=).
 * - Capítulo clicado com o vídeo tocando: pula pela API de mensagens do
 *   YouTube, sem recarregar; se a API não responder, recarrega no trecho.
 * - O capítulo que está tocando fica aceso (aria-current) e a transcrição da
 *   página acompanha ([data-trecho-de] recebe data-atual).
 * - Outros botões da página pedem um trecho com pedirTrecho(id, segundos).
 */
export function PalcoDeVideo({
  id,
  titulo,
  duracao,
  capa,
  capitulos,
  inicio = 0,
  prioridade,
  variante = "pagina",
  tituloNaCapa,
  rotuloNaCapa,
  tituloDaLista = "Capítulos",
  nivelDaLista = 2,
  tamanhos = "(min-width: 1200px) 760px, (min-width: 1024px) 62vw, 100vw",
}: PropsPalco) {
  const [ativo, setAtivo] = useState(false);
  const [src, setSrc] = useState<string | null>(null);
  const [atual, setAtual] = useState<number | null>(null);
  const raiz = useRef<HTMLDivElement>(null);
  const quadro = useRef<HTMLDivElement>(null);
  const iframe = useRef<HTMLIFrameElement>(null);
  const lista = useRef<HTMLOListElement>(null);
  const apiPronta = useRef(false);
  const focarAoCarregar = useRef(false);
  const H = nivelDaLista === 3 ? "h3" : "h2";
  const idLista = `capitulos-${id}`;

  const indiceDoTempo = useCallback(
    (t: number) => {
      let i = -1;
      for (let k = 0; k < capitulos.length; k++) if (capitulos[k].inicio <= t + 0.5) i = k;
      return i < 0 ? null : i;
    },
    [capitulos],
  );

  const enviar = useCallback((func: string, args: unknown[] = []) => {
    iframe.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args, id: 1, channel: "widget" }), ORIGEM_YT);
  }, []);

  /** Toca a partir de `segundos`: liga o player, pula pela API ou recarrega no trecho. */
  const tocar = useCallback(
    (segundos: number, focar = false) => {
      setAtual(indiceDoTempo(segundos));
      if (ativo && iframe.current && apiPronta.current) {
        enviar("seekTo", [segundos, true]);
        enviar("playVideo");
        if (focar) iframe.current.focus();
        return;
      }
      apiPronta.current = false;
      focarAoCarregar.current = focar;
      setSrc(urlDoPlayerComControle(id, segundos));
      setAtivo(true);
    },
    [ativo, enviar, id, indiceDoTempo],
  );

  // conversa com o player (só depois do clique): "listening" até ele responder
  useEffect(() => {
    if (!ativo) return;
    const aoReceber = (e: MessageEvent) => {
      if (e.origin !== ORIGEM_YT || e.source !== iframe.current?.contentWindow) return;
      let dados: Mensagem;
      try {
        dados = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
      } catch {
        return;
      }
      apiPronta.current = true;
      const t = dados?.info?.currentTime;
      if (typeof t === "number") {
        const i = indiceDoTempo(t);
        setAtual((anterior) => (anterior === i ? anterior : i));
      }
    };
    window.addEventListener("message", aoReceber);
    return () => window.removeEventListener("message", aoReceber);
  }, [ativo, indiceDoTempo]);

  // o foco vai para o player assim que ele nasce (o botão da capa some no clique)
  useEffect(() => {
    if (ativo && focarAoCarregar.current && iframe.current) {
      iframe.current.focus();
      focarAoCarregar.current = false;
    }
  }, [ativo, src]);

  const aoCarregar = () => {
    const el = iframe.current;
    if (!el) return;
    let tentativas = 0;
    const ouvir = () => el.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), ORIGEM_YT);
    ouvir();
    const t = window.setInterval(() => {
      if (apiPronta.current || ++tentativas > 16) {
        window.clearInterval(t);
        return;
      }
      ouvir();
    }, 300);
  };

  // pedidos de outros botões da página (abertura, transcrição)
  useEffect(() => {
    const aoPedir = (e: Event) => {
      const { id: alvo, segundos } = (e as CustomEvent<PedidoDeTrecho>).detail ?? {};
      if (alvo !== id) return;
      const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      raiz.current?.scrollIntoView({ behavior: reduzido ? "auto" : "smooth", block: "center" });
      tocar(segundos, true);
    };
    // "Ver este trecho" da transcrição (HTML estático): um ouvinte só, por delegação
    const aoClicar = (e: MouseEvent) => {
      const botao = (e.target as HTMLElement | null)?.closest?.<HTMLElement>("[data-trecho-ir]");
      if (!botao || !botao.closest(`[data-transcricao-de="${id}"]`)) return;
      pedirTrecho(id, Number(botao.dataset.trechoIr) || 0);
    };
    window.addEventListener(EVENTO_TRECHO, aoPedir);
    document.addEventListener("click", aoClicar);
    return () => {
      window.removeEventListener(EVENTO_TRECHO, aoPedir);
      document.removeEventListener("click", aoClicar);
    };
  }, [id, tocar]);

  // capítulo aceso: rola a lista (sem mexer na página) e marca a transcrição
  useEffect(() => {
    const ol = lista.current;
    if (atual !== null && ol) {
      const item = ol.children[atual] as HTMLElement | undefined;
      if (item) {
        const horizontal = getComputedStyle(ol).display === "flex";
        if (horizontal) ol.scrollTo({ left: item.offsetLeft - 16, behavior: "smooth" });
        else if (item.offsetTop < ol.scrollTop || item.offsetTop + item.offsetHeight > ol.scrollTop + ol.clientHeight)
          ol.scrollTo({ top: item.offsetTop - 12, behavior: "smooth" });
      }
    }
    const inicioAtual = atual === null ? null : capitulos[atual]?.inicio;
    document.querySelectorAll<HTMLElement>(`[data-trecho-de="${id}"]`).forEach((el) => {
      if (inicioAtual !== null && Number(el.dataset.inicio) === inicioAtual) el.setAttribute("data-atual", "");
      else el.removeAttribute("data-atual");
    });
  }, [atual, capitulos, id]);

  const total = duracaoPorExtenso(duracao);
  const trecho = inicio > 0 ? `, a partir de ${tempoPorExtenso(inicio)}` : "";

  return (
    <div ref={raiz} className={cx("gt-palco", `gt-palco--${variante}`, capitulos.length === 0 && "gt-palco--sem-capitulos")}>
      <div className="gt-palco__tela">
        <div ref={quadro} className="gt-video__quadro gt-palco__quadro">
          {ativo && src ? (
            <iframe
              ref={iframe}
              src={src}
              title={`${titulo} (vídeo do YouTube)`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              onLoad={aoCarregar}
            />
          ) : (
            <button
              type="button"
              className="gt-video__botao gt-palco__botao"
              aria-label={`Assistir ao vídeo: ${titulo} (${total})${trecho}`}
              onClick={() => tocar(inicio, true)}
            >
              {capa ? (
                <ImagemDaCapa capa={capa} prioridade={prioridade} sizes={tamanhos} className="gt-video__capa" />
              ) : (
                <span className="gt-video__capa-marca" aria-hidden="true">
                  <span className="gt-video__capa-titulo">{titulo}</span>
                </span>
              )}
              {variante === "destaque" && (tituloNaCapa || rotuloNaCapa) && (
                <span className="gt-palco__legenda" aria-hidden="true">
                  {rotuloNaCapa && <span className="gt-palco__legenda-rotulo">{rotuloNaCapa}</span>}
                  {tituloNaCapa && <span className="gt-palco__legenda-titulo">{tituloNaCapa}</span>}
                </span>
              )}
              <span className="gt-video__play gt-palco__play" aria-hidden="true">
                <Icone nome="play" />
              </span>
              <span className="gt-video__duracao" aria-hidden="true">
                {inicio > 0 ? `${capitulos.find((c) => c.inicio === inicio)?.rotulo ?? ""} · ` : ""}
                {duracao}
              </span>
            </button>
          )}
        </div>
      </div>

      {capitulos.length > 0 && (
        <nav className="gt-palco__capitulos" aria-labelledby={`${idLista}-titulo`}>
          <div className="gt-palco__capitulos-topo">
            <H id={`${idLista}-titulo`} className="gt-rotulo">
              {tituloDaLista}
              <span className="sr-only"> de {titulo}</span>
            </H>
            <span className="gt-palco__capitulos-dica" aria-hidden="true">
              {capitulos.length} trechos
            </span>
          </div>
          <div className="gt-palco__capitulos-caixa">
            <ol ref={lista} className="gt-capitulos gt-palco__lista" data-lenis-prevent>
              {capitulos.map((c, i) => (
                <li key={c.inicio}>
                  <button type="button" aria-current={atual === i ? "true" : undefined} onClick={() => tocar(c.inicio)}>
                    <time dateTime={`PT${Math.floor(c.inicio / 60)}M${c.inicio % 60}S`}>{c.rotulo}</time>
                    <span>{c.titulo}</span>
                    {atual === i && <span className="sr-only"> (trecho atual)</span>}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </nav>
      )}
    </div>
  );
}
