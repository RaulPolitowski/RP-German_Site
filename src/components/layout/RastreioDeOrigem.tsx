"use client";

import { useEffect } from "react";

const CHAVES = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;
const GUARDA = "gt-utm";

/**
 * Leva a CAMPANHA junto para o WhatsApp. Quem chega por um Reel ou anúncio
 * (?utm_source=instagram&utm_medium=reel&utm_campaign=…) e clica num link de
 * contato (a[data-contato], montado por linkComercial) recebe na mensagem a
 * linha "Campanha: instagram / reel / …". Os utm ficam guardados na sessão
 * para valer também nas páginas seguintes. Nada de cookie nem rastreio entre
 * sites: só a mensagem que a própria pessoa envia.
 *
 * Também avisa `gt:contato` (CustomEvent com origem e setor) para uma medição
 * futura de cliques por página, sem ferramenta de terceiros.
 */
export function RastreioDeOrigem() {
  useEffect(() => {
    let utm: Record<string, string> = {};
    try {
      const daUrl = new URLSearchParams(window.location.search);
      const novos = Object.fromEntries(CHAVES.filter((k) => daUrl.get(k)).map((k) => [k, daUrl.get(k) as string]));
      if (Object.keys(novos).length) sessionStorage.setItem(GUARDA, JSON.stringify(novos));
      utm = Object.keys(novos).length ? novos : JSON.parse(sessionStorage.getItem(GUARDA) || "{}");
    } catch {
      utm = {};
    }

    const aoClicar = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.<HTMLAnchorElement>("a[data-contato]");
      if (!a) return;
      window.dispatchEvent(new CustomEvent("gt:contato", { detail: { setor: a.dataset.contato, origem: a.dataset.origem } }));
      if (!Object.keys(utm).length || a.dataset.utm === "ok") return;
      try {
        const url = new URL(a.href);
        const texto = url.searchParams.get("text");
        if (texto === null) return;
        const campanha = CHAVES.map((k) => utm[k]).filter(Boolean).join(" / ");
        url.searchParams.set("text", `${texto}\nCampanha: ${campanha}`);
        a.href = url.toString();
        a.dataset.utm = "ok";
      } catch {
        /* link fora do padrão: segue como está */
      }
    };
    document.addEventListener("click", aoClicar, true);
    return () => document.removeEventListener("click", aoClicar, true);
  }, []);
  return null;
}
