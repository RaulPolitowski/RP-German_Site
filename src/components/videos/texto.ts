/** Texto da busca sem acento, sem pontuação e em minúsculas ("Catálogo on-line" → "catalogo on line"). Serve ao servidor e ao navegador. */
export function normalizarBusca(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
