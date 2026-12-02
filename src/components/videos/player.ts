/**
 * Ponte entre as peças de vídeo da página (sem estado global, sem biblioteca):
 * - a URL do player do YouTube (youtube-nocookie) com a API de mensagens ligada,
 *   para pular de capítulo SEM recarregar o vídeo e acender o capítulo que está
 *   tocando;
 * - um evento de janela (`gt:trecho`) para qualquer botão da página (abertura,
 *   transcrição) pedir "toque o vídeo X a partir do segundo N" ao palco.
 * Nada disso contata o YouTube antes do clique.
 */
export const ORIGEM_YT = "https://www.youtube-nocookie.com";
export const EVENTO_TRECHO = "gt:trecho";

export type PedidoDeTrecho = { id: string; segundos: number };

export function urlDoPlayerComControle(id: string, inicio = 0): string {
  const p = new URLSearchParams({
    rel: "0",
    modestbranding: "1",
    cc_load_policy: "1",
    hl: "pt-BR",
    cc_lang_pref: "pt",
    playsinline: "1",
    autoplay: "1",
    enablejsapi: "1",
  });
  if (typeof window !== "undefined") p.set("origin", window.location.origin);
  if (inicio > 0) p.set("start", String(Math.floor(inicio)));
  return `${ORIGEM_YT}/embed/${id}?${p.toString()}`;
}

/** Pede ao palco do vídeo `id` que toque a partir de `segundos` (e role até ele). */
export function pedirTrecho(id: string, segundos: number) {
  window.dispatchEvent(new CustomEvent<PedidoDeTrecho>(EVENTO_TRECHO, { detail: { id, segundos } }));
}

/** "1:05" → 65 (para rótulos de capítulo). */
export function segundosDoRotulo(rotulo: string): number {
  return rotulo.split(":").map(Number).reduce((t, p) => t * 60 + p, 0);
}

/** 65 → "1 minuto e 5 segundos" (leitor de tela). */
export function tempoPorExtenso(segundos: number): string {
  const m = Math.floor(segundos / 60);
  const s = Math.floor(segundos % 60);
  const partes: string[] = [];
  if (m) partes.push(`${m} ${m === 1 ? "minuto" : "minutos"}`);
  if (s || !m) partes.push(`${s} ${s === 1 ? "segundo" : "segundos"}`);
  return partes.join(" e ");
}
