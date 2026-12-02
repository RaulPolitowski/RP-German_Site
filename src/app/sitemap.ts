import type { MetadataRoute } from "next";
import { rotas, videosPublicados } from "@/lib/dados";
import { urlAbsoluta } from "@/lib/site";

/** Gerado no build (export estático): out/sitemap.xml. Só páginas indexáveis. */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const hoje = new Date();
  const paginas = rotas
    .filter((r) => r.indexar)
    .map((r) => ({
      url: urlAbsoluta(r.caminho),
      lastModified: hoje,
      changeFrequency: "monthly" as const,
      priority: r.prioridade,
    }));
  // vídeo com "indexar": false (o do upgrade, para quem já é cliente) tem página, mas fica fora do Google
  const videos = videosPublicados.filter((v) => !("indexar" in v && v.indexar === false)).map((v) => ({
    url: urlAbsoluta(`/videos/${v.slug}`),
    lastModified: new Date(`${v.publicado}T12:00:00-03:00`),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));
  return [...paginas, ...videos];
}
