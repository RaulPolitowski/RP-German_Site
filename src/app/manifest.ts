import type { MetadataRoute } from "next";
import { DESCRICAO_PADRAO, NOME_SITE } from "@/lib/site";

/**
 * Manifesto do site (gerado no build: out/manifest.webmanifest). Ícones = o
 * símbolo ‹/› da marca (proposta 1, aprovada pelo Raul em 02/12/2026).
 */
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: NOME_SITE,
    short_name: NOME_SITE,
    description: DESCRICAO_PADRAO,
    lang: "pt-BR",
    start_url: "/",
    display: "browser",
    background_color: "#0b091a",
    theme_color: "#0b091a",
    icons: [
      { src: "/marca/simbolo-192.png", sizes: "192x192", type: "image/png" },
      { src: "/marca/simbolo-512.png", sizes: "512x512", type: "image/png" },
      { src: "/marca/simbolo.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
