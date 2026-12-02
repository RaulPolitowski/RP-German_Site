import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";
import { ROTAS, VIDEOS, rolarTudo, semYoutube } from "./apoio";

/**
 * Prints de página inteira em 1440, 1024, 768 e 390 px (pasta prints/, ou
 * PASTA_PRINTS) + checagem de sobra horizontal em cada largura. Com "menos
 * movimento" (estado final, sem pin). Não compara com referência: é para olhar.
 */
const LARGURAS = [1440, 1024, 768, 390];
const PASTA = process.env.PASTA_PRINTS || join(__dirname, "..", "prints");
const PAGINAS = [...ROTAS.map((r) => r.caminho), VIDEOS[0], "/essa-pagina-nao-existe"];

const nomeArquivo = (c: string) => (c === "/" ? "home" : c.replace(/^\//, "").replace(/[/]/g, "__")) + ".png";

test.describe("prints", () => {
  test.beforeEach(async ({}, info) => {
    test.skip(info.project.name !== "desktop" || !!process.env.SEM_PRINTS, "prints: uma vez, no projeto desktop");
  });

  for (const largura of LARGURAS) {
    test(`prints em ${largura} px`, async ({ page }) => {
      test.slow();
      mkdirSync(join(PASTA, String(largura)), { recursive: true });
      await page.setViewportSize({ width: largura, height: largura <= 390 ? 844 : 900 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await semYoutube(page);
      for (const caminho of PAGINAS) {
        await page.goto(caminho, { waitUntil: "load" });
        await page.evaluate(() => document.fonts.ready);
        await rolarTudo(page);
        const sobra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(sobra, `${caminho} sem rolagem horizontal em ${largura}`).toBeLessThanOrEqual(1);
        await page.screenshot({ path: join(PASTA, String(largura), nomeArquivo(caminho)), fullPage: true });
      }
    });
  }
});
