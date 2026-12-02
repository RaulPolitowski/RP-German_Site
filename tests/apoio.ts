import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Page } from "@playwright/test";

/** Rotas da fase 1 (src/dados/rotas.json) + páginas de vídeo (videos.json). */
type Rota = { caminho: string; nome: string; titulo: string; indexar: boolean };
type Video = { slug: string; publicar: boolean; indexar?: boolean };

const raiz = join(__dirname, "..");
const ler = <T>(arquivo: string): T => JSON.parse(readFileSync(join(raiz, arquivo), "utf8"));

export const ROTAS: Rota[] = ler<{ rotas: Rota[] }>("src/dados/rotas.json").rotas;
const VIDEOS_PUBLICADOS = ler<{ videos: Video[] }>("src/dados/videos.json").videos.filter((v) => v.publicar);
export const VIDEOS: string[] = VIDEOS_PUBLICADOS.map((v) => `/videos/${v.slug}`);
/** páginas de vídeo com "indexar": false (existem, mas com noindex e fora do sitemap) */
export const VIDEOS_FORA_DO_GOOGLE = new Set(VIDEOS_PUBLICADOS.filter((v) => v.indexar === false).map((v) => `/videos/${v.slug}`));
/** todas as URLs que o export precisa ter */
export const TODAS: string[] = [...ROTAS.map((r) => r.caminho), ...VIDEOS];
/** páginas sem o cabeçalho do site (de propósito) */
export const SEM_MENU = new Set(["/links"]);

export const URL_SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://germantech.com.br").replace(/\/+$/, "");

/** Rola a página inteira (dispara as entradas por rolagem) e volta ao topo. */
export async function rolarTudo(page: Page) {
  await page.evaluate(async () => {
    const passo = Math.max(400, Math.floor(window.innerHeight * 0.8));
    for (let y = 0; y < document.documentElement.scrollHeight; y += passo) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
}

/** Bloqueia qualquer acesso ao YouTube (os testes não dependem de internet). */
export async function semYoutube(page: Page) {
  await page.route(/youtube(-nocookie)?\.com|ytimg\.com|googlevideo\.com/, (r) => r.abort());
}
