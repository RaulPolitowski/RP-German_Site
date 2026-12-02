/**
 * Transcrição de um vídeo (texto EXATO do roteiro, dividido pelos capítulos),
 * lida no build de src/dados/transcricoes/<slug>.md. Só roda no servidor
 * (export estático): o texto vira HTML da página, o JS do navegador não carrega.
 *
 * Formato do arquivo (frente de mídia, midia/videos/<slug>/transcricao.md):
 *   # Título
 *   <!-- site: o que o site mudou em relação ao áudio (e por quê) -->
 *   Vídeo: https://youtu.be/… · duração 1:41
 *   ## 0:19 Passos 1 e 2: produto e cliente
 *   Parágrafo…
 *   Marcos: fala de outra pessoa (vira "Marcos:" em destaque)
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

export type Paragrafo = { falante?: string; texto: string };
export type TrechoDaTranscricao = { inicio: number; rotulo: string; titulo: string; paragrafos: Paragrafo[] };

const PASTA = join(process.cwd(), "src", "dados", "transcricoes");
const CAPITULO = /^##\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s+(.+)$/;
const FALANTE = /^([A-ZÁÉÍÓÚÂÊÔÃÕÇ][a-záéíóúâêôãõç]+):\s+(.+)$/;

export function transcricaoDoVideo(slug: string, capituloMinimo = 0): TrechoDaTranscricao[] {
  let bruto: string;
  try {
    bruto = readFileSync(join(PASTA, `${slug}.md`), "utf8");
  } catch {
    return [];
  }
  const semComentarios = bruto.replace(/<!--[\s\S]*?-->/g, "");
  const trechos: TrechoDaTranscricao[] = [];
  let atual: TrechoDaTranscricao | null = null;
  for (const linhaBruta of semComentarios.split(/\r?\n/)) {
    const linha = linhaBruta.trim();
    if (!linha || linha.startsWith("# ") || /^Vídeo:/i.test(linha)) continue;
    const c = CAPITULO.exec(linha);
    if (c) {
      const [, a, b, d, titulo] = c;
      const inicio = d ? Number(a) * 3600 + Number(b) * 60 + Number(d) : Number(a) * 60 + Number(b);
      atual = { inicio, rotulo: d ? `${a}:${b}:${d}` : `${a}:${b}`, titulo: titulo.trim(), paragrafos: [] };
      trechos.push(atual);
      continue;
    }
    if (!atual) continue;
    const f = FALANTE.exec(linha);
    atual.paragrafos.push(f ? { falante: f[1], texto: f[2] } : { texto: linha });
  }
  return trechos.filter((t) => t.inicio >= capituloMinimo && t.paragrafos.length > 0);
}

/** Número de palavras (para dizer quanto tempo leva para ler). */
export function palavrasDaTranscricao(trechos: TrechoDaTranscricao[]): number {
  return trechos.reduce((total, t) => total + t.paragrafos.reduce((s, p) => s + p.texto.split(/\s+/).length, 0), 0);
}
