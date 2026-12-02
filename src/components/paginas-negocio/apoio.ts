/**
 * Apoio das páginas de negócio (servidor): monta as referências de vídeo a
 * partir do videos.json, para nenhum título, duração ou capítulo ser escrito à
 * mão na página.
 */
import { videoPorId } from "@/lib/dados";
import type { CapaDoVideo } from "@/components/marca/ImagemDaCapa";
import type { Capitulo, RefVideo } from "./Video";

/** Vídeo (e trecho) do videos.json. O nome do capítulo sai do próprio vídeo, se não vier. */
export function refVideo(id: string, inicio = 0, capitulo?: string): RefVideo {
  const v = videoPorId(id);
  const nome = capitulo ?? (inicio ? v.capitulos.find((c) => c.inicio === inicio)?.titulo : undefined);
  return { id: v.id, titulo: v.titulo, duracao: v.duracao, inicio, ...(nome ? { capitulo: nome } : {}) };
}

/** Capa própria do vídeo (AVIF/WebP 640/1280), ou null = capa de marca em CSS. */
export function capaDo(id: string): CapaDoVideo | null {
  return (videoPorId(id).capa as CapaDoVideo | undefined) ?? null;
}

/** Resumo do vídeo (videos.json). */
export function resumoDo(id: string): string {
  return videoPorId(id).resumo;
}

/**
 * Capítulos escolhidos de um vídeo, com o nome que a página dá a cada um
 * (o tempo sempre confere com o videos.json: capítulo que não existe quebra o build).
 */
export function capitulos(id: string, lista: Array<[number, string?]>): Capitulo[] {
  const v = videoPorId(id);
  return lista.map(([inicio, titulo]) => {
    const c = v.capitulos.find((x) => x.inicio === inicio);
    if (!c) throw new Error(`o vídeo ${id} não tem capítulo em ${inicio}s (videos.json)`);
    return { inicio, titulo: titulo ?? c.titulo };
  });
}
