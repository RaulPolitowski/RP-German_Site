import type { MetadataRoute } from "next";
import { urlAbsoluta } from "@/lib/site";

/**
 * Gerado no build: out/robots.txt. Libera tudo: o que não deve ir ao Google
 * (guia vivo, /links, páginas de campanha /lp/) sai por <meta name="robots"
 * content="noindex"> na própria página — bloquear aqui impediria o Google de
 * ler esse noindex.
 */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: urlAbsoluta("/sitemap.xml"),
  };
}
