/** "9:55" ou 595 → segundos. */
export function emSegundos(d: string | number): number {
  if (typeof d === "number") return d;
  return d.split(":").map(Number).reduce((total, parte) => total * 60 + parte, 0);
}

/** 595 → "9:55"; 3725 → "1:02:05". */
export function rotuloDeTempo(segundos: number): string {
  const h = Math.floor(segundos / 3600);
  const m = Math.floor((segundos % 3600) / 60);
  const s = String(segundos % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
}

/** 595 → "9 minutos e 55 segundos" (para aria-label: o leitor de tela lê "9:55" mal). */
export function duracaoPorExtenso(d: string | number): string {
  const total = emSegundos(d);
  const m = Math.floor(total / 60);
  const s = total % 60;
  const partes: string[] = [];
  if (m) partes.push(`${m} ${m === 1 ? "minuto" : "minutos"}`);
  if (s) partes.push(`${s} ${s === 1 ? "segundo" : "segundos"}`);
  return partes.join(" e ") || "0 segundos";
}
