import type { NextConfig } from "next";

/**
 * O site é EXPORT ESTÁTICO: `npm run build` gera a pasta `out/` com HTML, CSS,
 * JS e mídia prontos para qualquer servidor de arquivos (hoje o nginx da German
 * Tech). Não existe servidor Node em produção, então:
 *
 * - nada de API routes, `headers()`, `rewrites()`, middleware ou ISR;
 * - toda rota dinâmica precisa de `generateStaticParams`;
 * - `images.unoptimized` é obrigatório no export: as imagens vão para `public/`
 *   já no tamanho e formato certos (AVIF/WebP), ver docs/FUNDACAO.md;
 * - `trailingSlash: false` gera `planos.html` para a URL `/planos`; o nginx
 *   precisa de `try_files $uri $uri.html $uri/ =404` (ver deploy/nginx-exemplo.conf).
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
