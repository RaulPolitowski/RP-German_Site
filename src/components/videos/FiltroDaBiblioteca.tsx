"use client";

import { useEffect, useRef, useState } from "react";
import { Icone } from "@/components/marca/Icone";
import { normalizarBusca } from "./texto";

export type ChipDeFiltro = { id: string; nome: string; quantos: number };

/**
 * Filtro por assunto + busca da biblioteca. A grade é HTML do servidor (os 13
 * cartões existem sem JavaScript, bons para o Google); aqui só se decide quais
 * ficam visíveis ([hidden]) — cada item da lista #`alvo` tem data-filtros e
 * data-busca. Os que ficam entram de novo com uma transição curta (opacidade e
 * subida, sem embaralhar); com "menos movimento", trocam sem transição.
 * O assunto e a busca vão para a URL (?assunto=…&busca=…), para dar para
 * mandar o link já filtrado.
 */
export function FiltroDaBiblioteca({ filtros, total, alvo }: { filtros: ChipDeFiltro[]; total: number; alvo: string }) {
  const [filtro, setFiltro] = useState("tudo");
  const [texto, setTexto] = useState("");
  const [termo, setTermo] = useState("");
  const [visiveis, setVisiveis] = useState(total);
  const jaAplicou = useRef(false);

  // estado inicial vindo da URL
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const assunto = p.get("assunto");
    const busca = p.get("busca");
    if (assunto && filtros.some((f) => f.id === assunto)) setFiltro(assunto);
    if (busca) {
      setTexto(busca);
      setTermo(busca);
    }
  }, [filtros]);

  // busca com um respiro de 160 ms entre as teclas
  useEffect(() => {
    const t = window.setTimeout(() => setTermo(texto), 160);
    return () => window.clearTimeout(t);
  }, [texto]);

  useEffect(() => {
    const lista = document.getElementById(alvo);
    if (!lista) return;
    const palavras = normalizarBusca(termo).split(" ").filter(Boolean);
    const animar = jaAplicou.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let n = 0;
    lista.querySelectorAll<HTMLElement>("[data-slug]").forEach((item) => {
      const doFiltro = filtro === "tudo" || (item.dataset.filtros ?? "").split(" ").includes(filtro);
      const daBusca = palavras.every((p) => (item.dataset.busca ?? "").includes(p));
      const mostra = doFiltro && daBusca;
      item.hidden = !mostra;
      item.classList.remove("gt-entra");
      if (mostra) {
        if (animar) {
          item.style.setProperty("--ordem", String(Math.min(n, 8)));
          void item.offsetWidth; // reinicia a animação
          item.classList.add("gt-entra");
        }
        n++;
      }
    });
    const vazio = document.getElementById(`${alvo}-vazio`);
    if (vazio) vazio.hidden = n > 0;
    setVisiveis(n);

    if (jaAplicou.current) {
      const url = new URL(window.location.href);
      if (filtro === "tudo") url.searchParams.delete("assunto");
      else url.searchParams.set("assunto", filtro);
      if (termo.trim()) url.searchParams.set("busca", termo.trim());
      else url.searchParams.delete("busca");
      window.history.replaceState(window.history.state, "", url.toString());
    }
    jaAplicou.current = true;
  }, [alvo, filtro, termo]);

  const todos = [{ id: "tudo", nome: "Tudo", quantos: total }, ...filtros];

  return (
    <div className="gt-bib-filtro">
      <div className="gt-bib-filtro__chips" role="group" aria-label="Filtrar os vídeos por assunto">
        {todos.map((f) => (
          <button
            key={f.id}
            type="button"
            className="gt-bib-chip"
            aria-pressed={filtro === f.id}
            onClick={() => setFiltro(f.id)}
          >
            {f.nome}
            <span className="gt-bib-chip__n" aria-hidden="true">
              {f.quantos}
            </span>
          </button>
        ))}
      </div>
      <div className="gt-bib-filtro__linha">
        <label className="gt-bib-busca">
          <Icone nome="busca" />
          <span className="sr-only">Buscar vídeo pelo assunto</span>
          <input
            type="search"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Buscar: nota fiscal, iFood, estoque…"
            enterKeyHint="search"
            autoComplete="off"
            spellCheck={false}
          />
        </label>
        <p className="gt-bib-filtro__contagem" aria-live="polite">
          {visiveis === total ? `${total} vídeos` : `${visiveis} de ${total} vídeos`}
        </p>
      </div>
    </div>
  );
}
