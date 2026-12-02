import { expect, test } from "@playwright/test";
import { ROTAS, SEM_MENU, TODAS, URL_SITE, VIDEOS_FORA_DO_GOOGLE, semYoutube } from "./apoio";

/**
 * Navegação e SEO básico de TODAS as páginas do export: abre com 200, tem um
 * h1, título e descrição próprios, canonical na forma oficial, JSON-LD válido,
 * nenhum erro no console e nenhuma sobra horizontal. Também o 404 de verdade,
 * o sitemap, o robots e todos os links internos.
 */
test.describe("navegação", () => {
  test("todas as páginas abrem e têm o básico", async ({ page }, info) => {
    test.slow();
    await semYoutube(page);
    const titulos = new Map<string, string>();
    for (const caminho of TODAS) {
      const erros: string[] = [];
      const ouvir = (m: { type: () => string; text: () => string }) => {
        if (m.type() === "error") erros.push(m.text());
      };
      page.on("console", ouvir);
      const resp = await page.goto(caminho, { waitUntil: "load" });
      expect(resp?.status(), `${caminho} abre`).toBe(200);
      await expect(page.locator("h1"), `${caminho} tem UM h1`).toHaveCount(1);

      const titulo = await page.title();
      expect(titulo.length, `${caminho} tem título`).toBeGreaterThan(5);
      expect(titulo.length, `${caminho}: título até ~70 caracteres`).toBeLessThanOrEqual(72);
      expect(titulos.get(titulo), `título repetido em ${caminho}`).toBeUndefined();
      titulos.set(titulo, caminho);
      expect(titulo, "nunca GermanTech/ECF").not.toMatch(/GermanTech|Germantech|\bECF\b/);

      const descricao = await page.locator('meta[name="description"]').getAttribute("content");
      expect(descricao?.length ?? 0, `${caminho} tem descrição`).toBeGreaterThan(50);

      const rota = ROTAS.find((r) => r.caminho === caminho);
      const robots = await page.locator('meta[name="robots"]').getAttribute("content");
      if ((rota && !rota.indexar) || VIDEOS_FORA_DO_GOOGLE.has(caminho)) {
        expect(robots, `${caminho} fora do Google`).toContain("noindex");
      } else {
        expect(robots ?? "index", `${caminho} indexável`).not.toContain("noindex");
        const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
        expect(canonical, `${caminho} canonical`).toBe(caminho === "/" ? URL_SITE : `${URL_SITE}${caminho}`);
      }

      for (const bloco of await page.locator('script[type="application/ld+json"]').allTextContents()) {
        expect(() => JSON.parse(bloco), `${caminho}: JSON-LD válido`).not.toThrow();
      }

      if (!SEM_MENU.has(caminho)) {
        await expect(page.locator("header.gt-cabecalho"), `${caminho} tem cabeçalho`).toHaveCount(1);
        await expect(page.locator("footer.gt-rodape"), `${caminho} tem rodapé`).toHaveCount(1);
      }

      const sobra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(sobra, `${caminho} sem rolagem horizontal (${info.project.name})`).toBeLessThanOrEqual(1);

      page.off("console", ouvir);
      expect(erros, `${caminho} sem erro no console`).toEqual([]);
    }
  });

  test("endereço inexistente dá 404 de verdade", async ({ page }) => {
    const resp = await page.goto("/essa-pagina-nao-existe", { waitUntil: "load" });
    expect(resp?.status()).toBe(404);
    await expect(page.locator("h1")).toContainText(/não existe/i);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });

  test("sitemap e robots", async ({ request }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    for (const r of ROTAS) {
      const url = r.caminho === "/" ? URL_SITE : `${URL_SITE}${r.caminho}`;
      if (r.indexar) expect(sitemap, `sitemap tem ${r.caminho}`).toContain(`<loc>${url}</loc>`);
      else expect(sitemap, `sitemap NÃO tem ${r.caminho}`).not.toContain(`<loc>${url}</loc>`);
    }
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toContain(`Sitemap: ${URL_SITE}/sitemap.xml`);
  });

  test("nenhum link interno quebrado", async ({ page, request }, info) => {
    test.skip(info.project.name !== "desktop", "uma vez basta");
    test.slow();
    const links = new Set<string>();
    const ancoras: Array<{ pagina: string; id: string }> = [];
    for (const caminho of TODAS) {
      await page.goto(caminho, { waitUntil: "domcontentloaded" });
      const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href") || ""));
      for (const h of hrefs) {
        if (h.startsWith("/") && !h.startsWith("//")) {
          const [semAncora, ancora] = h.split("#");
          links.add(semAncora || caminho);
          if (ancora) ancoras.push({ pagina: semAncora || caminho, id: ancora });
        } else if (h.startsWith("#") && h.length > 1) {
          ancoras.push({ pagina: caminho, id: h.slice(1) });
        }
      }
    }
    for (const l of links) {
      const r = await request.get(l);
      expect(r.status(), `link interno ${l}`).toBe(200);
    }
    for (const a of ancoras) {
      await page.goto(a.pagina, { waitUntil: "domcontentloaded" });
      await expect(page.locator(`[id="${a.id}"]`), `âncora #${a.id} em ${a.pagina}`).toHaveCount(1);
    }
  });

  test("todo WhatsApp leva a origem na mensagem", async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "uma vez basta");
    for (const caminho of TODAS) {
      await page.goto(caminho, { waitUntil: "domcontentloaded" });
      const hrefs = await page.$$eval('a[href*="wa.me"]', (as) => as.map((a) => (a as HTMLAnchorElement).href));
      for (const h of hrefs) {
        const texto = new URL(h).searchParams.get("text") || "";
        // exceção única: a mensagem pronta do currículo (texto decidido pelo Raul em 02/12/2026), que já diz o assunto
        expect(texto, `${caminho}: ${h}`).toMatch(/^Olá! Vim pelo site da German Tech( \(.+\)\.| e quero enviar meu currículo\.)/);
        expect(h, "nunca o celular pessoal").not.toContain("5545998498928");
      }
    }
  });
});
