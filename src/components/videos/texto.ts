/** Texto da busca sem acento, sem pontuação e em minúsculas ("Catálogo on-line" → "catalogo on line"). Serve ao servidor e ao navegador. */
export function normalizarBusca(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** "Catálogo on-line" sem quebrar a linha no hífen (troca pelo hífen que não quebra, U+2011). */
export function semQuebraNoHifen(texto: string): string {
  return texto.replace(/-/g, "\u2011");
}
