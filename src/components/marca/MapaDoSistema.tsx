"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { DialogoDeVideo } from "./DialogoDeVideo";
import { Icone, type NomeIcone } from "./Icone";
import { Logo } from "./Logo";
import { PreviaVideo } from "./PreviaVideo";
import { Botao } from "./Botao";
import { SeloGanho, classesDoChip } from "./pecas";
import { cx } from "@/lib/cx";
import { rotuloDeTempo } from "@/lib/tempo";
import { usePonteiroFino } from "@/movimento/useMovimentoReduzido";

export type ModuloDoMapa = {
  id: string;
  nome: string;
  icone: string;
  /** segundo do capítulo na demonstração */
  inicio: number;
  titulo: string;
  texto: string;
  ganho: string;
  previa?: { src: string; poster: string } | null;
};

/** posição de cada módulo em volta do núcleo (em % do palco), na ordem da corrente */
const POSICOES: Array<[number, number]> = [
  [16, 11],
  [10, 50],
  [16, 89],
  [50, 97],
  [84, 89],
  [89, 50],
  [84, 11],
];

/**
 * MAPA DO SISTEMA — BASE. Os módulos (src/dados/mapa-do-sistema.json) ligados à
 * logo; cada um abre a sua explicação e o capítulo certo da demonstração.
 *
 * Acessibilidade: é um conjunto de ABAS (tablist). Setas ←→↑↓ andam entre os
 * módulos, Home/End vão ao primeiro/último; a aba escolhida mostra o painel.
 * Com mouse, passar por cima também escolhe. No celular vira grade de chips.
 *
 * O efeito completo (linhas se desenhando, pulso da corrente, tour automático,
 * prévia tocando) fica para a home: use useAnimacao() num componente que
 * envolve este, mirando .gt-mapa__linhas line, .gt-mapa__no e o painel.
 */
export function MapaDoSistema({
  modulos,
  video,
  tituloDoVideo = "Demonstração completa",
  duracaoDoVideo = "9:55",
  rotuloDoNucleo = "Sistema de gestão",
  className,
}: {
  modulos: ModuloDoMapa[];
  /** id do vídeo do YouTube com os capítulos (a demonstração) */
  video: string;
  tituloDoVideo?: string;
  duracaoDoVideo?: string;
  rotuloDoNucleo?: string;
  className?: string;
}) {
  const base = useId().replace(/:/g, "");
  const [atual, setAtual] = useState(0);
  const [videoAberto, setVideoAberto] = useState(false);
  const abas = useRef<Array<HTMLButtonElement | null>>([]);
  const fino = usePonteiroFino();
  const m = modulos[atual];

  const escolher = (i: number, focar = false) => {
    setAtual(i);
    if (focar) abas.current[i]?.focus();
  };

  const teclado = (e: KeyboardEvent) => {
    const n = modulos.length;
    let i: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") i = (atual + 1) % n;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") i = (atual - 1 + n) % n;
    else if (e.key === "Home") i = 0;
    else if (e.key === "End") i = n - 1;
    if (i === null) return;
    e.preventDefault();
    escolher(i, true);
  };

  return (
    <div className={cx("gt-mapa", className)} data-mapa-atual={m.id}>
      <div className="gt-mapa__palco">
        <svg className="gt-mapa__linhas" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {modulos.map((mod, i) => {
            const [x, y] = POSICOES[i % POSICOES.length];
            return <line key={mod.id} x1="50" y1="50" x2={x} y2={y} data-modulo={mod.id} data-ativa={i === atual ? "" : undefined} />;
          })}
        </svg>
        <div className="gt-mapa__nucleo gt-vidro" data-tema="escuro">
          <Logo largura="100%" titulo="German Tech Sistemas" />
          <span className="gt-rotulo">{rotuloDoNucleo}</span>
        </div>
        <div className="gt-mapa__nos" role="tablist" aria-label="Módulos do sistema" aria-orientation="horizontal" onKeyDown={teclado}>
          {modulos.map((mod, i) => {
            const [x, y] = POSICOES[i % POSICOES.length];
            const selecionado = i === atual;
            return (
              <div key={mod.id} className="gt-mapa__no" role="presentation" style={{ ["--x" as string]: `${x}%`, ["--y" as string]: `${y}%` }}>
                <button
                  ref={(el) => {
                    abas.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${base}-aba-${mod.id}`}
                  aria-selected={selecionado}
                  aria-controls={`${base}-painel`}
                  tabIndex={selecionado ? 0 : -1}
                  className={classesDoChip({ pequeno: true, apagado: !selecionado })}
                  onClick={() => escolher(i)}
                  onMouseEnter={fino ? () => escolher(i) : undefined}
                >
                  <Icone nome={mod.icone as NomeIcone} />
                  {mod.nome}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="gt-mapa__painel gt-vidro" data-tema="escuro" role="tabpanel" id={`${base}-painel`} aria-labelledby={`${base}-aba-${m.id}`}>
        <div className="gt-mapa__painel-topo">
          <span className={classesDoChip({ pequeno: true })}>
            <Icone nome={m.icone as NomeIcone} />
            {m.nome}
          </span>
          <span className="gt-rotulo">Trecho {rotuloDeTempo(m.inicio)} da demonstração</span>
        </div>
        {m.previa && <PreviaVideo key={m.id} src={m.previa.src} poster={m.previa.poster} />}
        <h3>{m.titulo}</h3>
        <p>{m.texto}</p>
        <div className="gt-mapa__painel-acoes">
          <SeloGanho>{m.ganho}</SeloGanho>
          <Botao variante="secundario" tamanho="pequeno" icone="play" extra={rotuloDeTempo(m.inicio)} onClick={() => setVideoAberto(true)}>
            Ver este trecho
          </Botao>
        </div>
      </div>

      <DialogoDeVideo
        aberto={videoAberto}
        aoFechar={() => setVideoAberto(false)}
        id={video}
        titulo={`${tituloDoVideo} · ${m.nome}`}
        duracao={duracaoDoVideo}
        inicio={m.inicio}
      />
    </div>
  );
}
