import type { NextConfig } from "next";

// Export estático (pasta out/), copiado para o nginx.
// planos.html, nossa-historia.html, robots.txt, sitemap.xml e links/ vêm de public/.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
