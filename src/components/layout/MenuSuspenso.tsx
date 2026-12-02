"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Icone } from "@/components/marca/Icone";
import type { ItemDeMenu } from "@/dados/navegacao";

const EVENTO = "gt:menu-aberto";

/**
 * Item do menu do topo que abre uma lista (padrão "disclosure" de navegação:
 * botão com aria-expanded + lista de links). Abre no clique/Enter/Espaço;
 * Esc fecha e devolve o foco ao botão; clicar fora ou sair com o Tab fecha;
 * abrir um fecha os outros. ↓ no botão abre e vai ao primeiro link.
 */
export function MenuSuspenso({ rotulo, itens, atual }: { rotulo: string; itens: ItemDeMenu[]; atual?: string }) {
  const [aberto, setAberto] = useState(false);
  const raiz = useRef<HTMLDivElement>(null);
  const botao = useRef<HTMLButtonElement>(null);
  const id = useId().replace(/:/g, "");
  const temAtual = itens.some((i) => i.href === atual);

  useEffect(() => {
    const outro = (e: Event) => {
      if ((e as CustomEvent).detail !== id) setAberto(false);
    };
    window.addEventListener(EVENTO, outro);
    return () => window.removeEventListener(EVENTO, outro);
  }, [id]);

  useEffect(() => {
    if (!aberto) return;
    window.dispatchEvent(new CustomEvent(EVENTO, { detail: id }));
    const fora = (e: PointerEvent) => {
      if (!raiz.current?.contains(e.target as Node)) setAberto(false);
    };
    document.addEventListener("pointerdown", fora);
    return () => document.removeEventListener("pointerdown", fora);
  }, [aberto, id]);

  return (
    <div
      ref={raiz}
      className="gt-suspenso"
      data-aberto={aberto ? "" : undefined}
      onKeyDown={(e) => {
        if (e.key === "Escape" && aberto) {
          e.stopPropagation();
          setAberto(false);
          botao.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!raiz.current?.contains(e.relatedTarget as Node)) setAberto(false);
      }}
    >
      <button
        ref={botao}
        type="button"
        className="gt-nav__gatilho"
        aria-expanded={aberto}
        aria-controls={`${id}-lista`}
        data-atual={temAtual ? "" : undefined}
        onClick={() => setAberto((a) => !a)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setAberto(true);
            requestAnimationFrame(() => raiz.current?.querySelector<HTMLAnchorElement>(".gt-suspenso__painel a")?.focus());
          }
        }}
      >
        {rotulo}
        <Icone nome="seta-baixo" />
      </button>
      <ul id={`${id}-lista`} className="gt-suspenso__painel gt-vidro" data-tema="escuro">
        {itens.map((it) => (
          <li key={it.href}>
            <a href={it.href} aria-current={it.href === atual ? "page" : undefined}>
              {it.rotulo}
              {it.descricao && <small>{it.descricao}</small>}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
