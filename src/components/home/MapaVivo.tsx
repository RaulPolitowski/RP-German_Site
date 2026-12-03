"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Icone, type NomeIcone } from "@/components/marca/Icone";
import { Logo } from "@/components/marca/Logo";
import { SeloGanho } from "@/components/marca/pecas";
import { cx } from "@/lib/cx";
import { emSegundos, rotuloDeTempo } from "@/lib/tempo";
import { usePonteiroFino } from "@/movimento/useMovimentoReduzido";
import { BotaoDeVideo } from "./LinkDeVideo";

export type ModuloDoMapaVivo = {
  id: string;
  nome: string;
  icone: NomeIcone;
  previa: string;
  ganho: string;
  destino: { id: string; inicio: number; titulo: string; duracao: string };
};

/** posição do centro de cada chip (em % do palco), na ordem da corrente: desce pela esquerda, cruza embaixo, sobe pela direita */
const POSICOES: Array<[number, number]> = [
  [17, 11],
  [11, 50],
  [17, 89],
  [50, 96],
  [83, 89],
  [90, 50],
  [83, 11],
];
const PASSO_DO_PASSEIO = 4500;

type Estado = "pronto" | "espera" | "entrando";

/**
 * MAPA DO SISTEMA — efeito completo da home (protótipo 02, portado).
 * - entra uma vez: as linhas se desenham a partir da logo e os módulos acendem em sequência;
 * - um pulso de luz sai da logo para cada módulo (loop lento, com botão de pausa,
 *   pausa fora da tela e com a aba oculta);
 * - passeio automático pelos módulos até a pessoa interagir (hover, foco, toque, teclado);
 * - cada módulo mostra a prévia (1 frase), o ganho e abre o capítulo certo do vídeo.
 * Teclado: abas (setas, Home, End). Com "menos movimento": tudo aceso, sem pulso nem passeio.
 * A corrente da abertura leva a #mapa-<módulo> e o mapa já abre nele.
 */
export function MapaVivo({ modulos }: { modulos: ModuloDoMapaVivo[] }) {
  const raiz = useRef<HTMLDivElement>(null);
  const palco = useRef<HTMLDivElement>(null);
  const nucleo = useRef<HTMLDivElement>(null);
  const abas = useRef<Array<HTMLButtonElement | null>>([]);
  const [atual, setAtual] = useState(0);
  const [estado, setEstado] = useState<Estado>("pronto");
  const [pausado, setPausado] = useState(false);
  const [visivel, setVisivel] = useState(false);
  const [interagiu, setInteragiu] = useState(false);
  const [reduzido, setReduzido] = useState(false);
  const [linhas, setLinhas] = useState<{ caixa: string; caminhos: string[] }>({ caixa: "0 0 100 100", caminhos: [] });
  const fino = usePonteiroFino();
  const n = modulos.length;
  const m = modulos[atual];

  /* ---------- linhas: medem a posição real dos chips (curvas da logo até cada módulo) ---------- */
  const desenhar = useCallback(() => {
    const p = palco.current?.getBoundingClientRect();
    const c = nucleo.current?.getBoundingClientRect();
    if (!p || !c || !p.width) return;
    const cx0 = c.left + c.width / 2 - p.left;
    const cy0 = c.top + c.height / 2 - p.top;
    const caminhos = abas.current.map((b) => {
      if (!b) return "";
      const r = b.getBoundingClientRect();
      const x = r.left + r.width / 2 - p.left;
      let y = r.top + r.height / 2 - p.top;
      if (Math.abs(x - cx0) > Math.abs(y - cy0)) {
        const mx = (cx0 + x) / 2;
        return `M${cx0} ${cy0} C${mx} ${cy0} ${mx} ${y} ${x} ${y}`;
      }
      y = y > cy0 ? r.top - p.top : r.bottom - p.top;
      const my = (cy0 + y) / 2;
      return `M${cx0} ${cy0} C${cx0} ${my} ${x} ${my} ${x} ${y}`;
    });
    setLinhas({ caixa: `0 0 ${Math.round(p.width)} ${Math.round(p.height)}`, caminhos });
  }, []);

  // mede só quando o mapa chega perto da tela (medir antes forçaria o layout de seções ainda fora da tela)
  useEffect(() => {
    const el = palco.current;
    if (!el) return;
    let ro: ResizeObserver | undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        desenhar();
        ro = new ResizeObserver(() => desenhar());
        ro.observe(el);
        document.fonts?.ready.then(desenhar);
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      ro?.disconnect();
    };
  }, [desenhar]);

  /* ---------- entrada (uma vez), visibilidade e "menos movimento" ---------- */
  useEffect(() => {
    const el = raiz.current;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches || !("IntersectionObserver" in window)) {
      setReduzido(mq.matches);
      return;
    }
    // começa apagado e acende quando 25% do mapa aparece (sem medir na hora)
    setEstado("espera");
    let entrou = false;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisivel(e.isIntersecting);
        if (e.isIntersecting && !entrou && e.intersectionRatio >= 0.25) {
          entrou = true;
          setEstado("entrando");
        }
      },
      { threshold: [0, 0.25] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // fim da entrada: linhas desenhadas e chips acesos (a última transição termina em ~2,2 s)
  useEffect(() => {
    if (estado !== "entrando") return;
    const t = window.setTimeout(() => setEstado("pronto"), 2300);
    return () => window.clearTimeout(t);
  }, [estado]);

  /* ---------- passeio automático (para na 1ª interação, fora da tela e no botão de pausa) ---------- */
  useEffect(() => {
    if (reduzido || pausado || interagiu || !visivel || estado !== "pronto") return;
    const t = window.setInterval(() => setAtual((a) => (a + 1) % n), PASSO_DO_PASSEIO);
    return () => window.clearInterval(t);
  }, [reduzido, pausado, interagiu, visivel, estado, n]);

  /* ---------- #mapa-<módulo> (a corrente da abertura) abre o módulo ---------- */
  useEffect(() => {
    const aoMudar = () => {
      const id = decodeURIComponent(window.location.hash.replace(/^#mapa-/, ""));
      const i = modulos.findIndex((x) => x.id === id);
      if (i >= 0 && window.location.hash.startsWith("#mapa-")) {
        setAtual(i);
        setInteragiu(true);
        setEstado("pronto");
      }
    };
    aoMudar();
    window.addEventListener("hashchange", aoMudar);
    return () => window.removeEventListener("hashchange", aoMudar);
  }, [modulos]);

  const escolher = (i: number, focar = false) => {
    setInteragiu(true);
    setAtual(i);
    if (focar) abas.current[i]?.focus();
  };

  const teclado = (e: KeyboardEvent) => {
    let i: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") i = (atual + 1) % n;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") i = (atual - 1 + n) % n;
    else if (e.key === "Home") i = 0;
    else if (e.key === "End") i = n - 1;
    if (i === null) return;
    e.preventDefault();
    escolher(i, true);
  };

  const animado = !reduzido;
  const total = emSegundos(m.destino.duracao);
  const marcas = modulos.filter((x) => x.destino.id === m.destino.id);

  return (
    <div
      ref={raiz}
      className={cx("hm-mapa", animado && "gt-anim-ambiente")}
      data-estado={estado}
      data-pausado={pausado ? "" : undefined}
      data-fora-da-tela={visivel ? undefined : ""}
    >
      <div ref={palco} className="hm-mapa__palco">
        <div className="hm-mapa__orbitas" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <svg className="hm-mapa__linhas" viewBox={linhas.caixa} aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="hm-mapa-luz" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#5B5BD6" />
              <stop offset="1" stopColor="#C9C4FF" />
            </linearGradient>
          </defs>
          {linhas.caminhos.map((d, i) =>
            d ? (
              <g key={modulos[i].id} style={{ "--i": i } as CSSProperties} data-ativa={i === atual ? "" : undefined}>
                <path className="hm-mapa__linha" d={d} pathLength={100} />
                <path className="hm-mapa__luz" d={d} pathLength={100} />
                <path className="hm-mapa__pulso" d={d} pathLength={100} />
              </g>
            ) : null,
          )}
        </svg>

        <div ref={nucleo} className="hm-mapa__nucleo gt-vidro" data-tema="escuro">
          <Logo largura="100%" titulo="German Tech Sistemas" />
          <span className="gt-rotulo">Sistema de gestão</span>
        </div>

        <div className="hm-mapa__nos" role="tablist" aria-label="Mapa do sistema: use as setas para ver cada parte" onKeyDown={teclado}>
          {modulos.map((mod, i) => {
            const [x, y] = POSICOES[i % POSICOES.length];
            const sel = i === atual;
            return (
              <div key={mod.id} className="hm-mapa__no" role="presentation" style={{ "--x": `${x}%`, "--y": `${y}%`, "--i": i } as CSSProperties}>
                <button
                  ref={(el) => {
                    abas.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`mapa-${mod.id}`}
                  aria-selected={sel}
                  aria-controls="mapa-detalhe"
                  tabIndex={sel ? 0 : -1}
                  className="gt-chip gt-chip--pequeno hm-mapa__chip"
                  onClick={() => escolher(i)}
                  onFocus={() => setInteragiu(true)}
                  onMouseEnter={fino ? () => escolher(i) : undefined}
                >
                  <Icone nome={mod.icone} />
                  {mod.nome}
                </button>
              </div>
            );
          })}
        </div>

        {animado && (
          <button
            type="button"
            className="gt-pausa-ambiente hm-mapa__pausa"
            aria-pressed={pausado}
            aria-label={pausado ? "Continuar animação" : "Pausar animação"}
            onClick={() => setPausado((p) => !p)}
          >
            <Icone nome={pausado ? "play" : "pausa"} />
          </button>
        )}
      </div>

      <div className="hm-mapa__painel gt-vidro" data-tema="escuro" role="tabpanel" id="mapa-detalhe" aria-labelledby={`mapa-${m.id}`}>
        <div className="hm-mapa__troca" key={m.id}>
          <div className="hm-mapa__painel-topo">
            <span className="gt-chip gt-chip--pequeno">
              <Icone nome={m.icone} />
              {m.nome}
            </span>
            <span className="gt-rotulo">
              {m.destino.titulo} · {m.destino.inicio > 0 ? `trecho ${rotuloDeTempo(m.destino.inicio)}` : m.destino.duracao}
            </span>
          </div>
          <p className="hm-mapa__previa">{m.previa}</p>

          {/* onde fica o trecho dentro do vídeo (os outros módulos do mesmo vídeo aparecem apagados) */}
          <div className="hm-mapa__tempo" aria-hidden="true">
            <span className="hm-mapa__tempo-barra">
              <span className="hm-mapa__tempo-feito" style={{ "--fim": `${(m.destino.inicio / total) * 100}%` } as CSSProperties} />
              {marcas.map((x) => (
                <i
                  key={x.id}
                  data-atual={x.id === m.id ? "" : undefined}
                  style={{ "--pos": `${(x.destino.inicio / total) * 100}%` } as CSSProperties}
                />
              ))}
            </span>
            <span className="hm-mapa__tempo-rotulos">
              <span>0:00</span>
              <span>{m.destino.duracao}</span>
            </span>
          </div>

          <div className="hm-mapa__painel-acoes">
            <SeloGanho>{m.ganho}</SeloGanho>
            <BotaoDeVideo destino={m.destino} texto="Ver funcionando" variante="secundario" tamanho="pequeno" />
          </div>
        </div>
      </div>
    </div>
  );
}
