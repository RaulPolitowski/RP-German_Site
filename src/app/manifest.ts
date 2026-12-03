import type { MetadataRoute } from "next";
import { DESCRICAO_PADRAO, NOME_SITE } from "@/lib/site";

/**
 * Manifesto do site (gerado no build: out/manifest.webmanifest). Ícones = o G
 * nas cores novas, o mesmo da aba (src/app/icon.svg; o ‹/› ficava apagado na aba).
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
      { src: "/marca/icone-g-192.png", sizes: "192x192", type: "image/png" },
      { src: "/marca/icone-g-512.png", sizes: "512x512", type: "image/png" },
      { src: "/marca/icone-g.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
