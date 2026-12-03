import { expect, test, type Page } from "@playwright/test";
import { semYoutube } from "./apoio";

/** Tudo navegável por teclado, com foco visível (≥ 2 px, nunca "none"). */
async function anelDeFoco(page: Page) {
  return page.evaluate(() => {
    const el = document.activeElement as HTMLElement | null;
    if (!el) return null;
    const s = getComputedStyle(el);
    const largura = parseFloat(s.outlineWidth) || 0;
    // o vídeo mostra o anel no quadro em volta (:has)
    const quadro = el.closest(".gt-video__quadro") as HTMLElement | null;
    const sq = quadro ? getComputedStyle(quadro) : null;
    return {
      tag: el.tagName,
      estilo: s.outlineStyle,
      largura,
      quadro: sq ? { estilo: sq.outlineStyle, largura: parseFloat(sq.outlineWidth) || 0 } : null,
    };
  });
}

test.describe("teclado", () => {
  test.beforeEach(async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "teclado: desktop");
    await semYoutube(page);
  });

  test("primeiro Tab é o 'Pular para o conteúdo' e ele leva ao conteúdo", async ({ page }) => {
    await page.goto("/", { waitUntil: "load" });
    await page.keyboard.press("Tab");
    const pular = page.getByRole("link", { name: "Pular para o conteúdo" });
    await expect(pular).toBeFocused();
    await expect(pular).toBeInViewport();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#conteudo$/);
  });

  test("foco visível em link, botão e menu", async ({ page }) => {
    await page.goto("/", { waitUntil: "load" });
    for (let i = 0; i < 8; i++) {
      await page.keyboard.press("Tab");
      const f = await anelDeFoco(page);
      expect(f?.estilo, `foco no ${f?.tag} (${i + 1}º Tab)`).not.toBe("none");
      expect(f?.largura ?? 0).toBeGreaterThanOrEqual(2);
    }
  });

  test("menu suspenso: Enter abre, Esc fecha e devolve o foco", async ({ page }) => {
    await page.goto("/planos", { waitUntil: "load" });
    const solucoes = page.getByRole("button", { name: "Soluções" });
    await solucoes.focus();
    await page.keyboard.press("Enter");
    await expect(solucoes).toHaveAttribute("aria-expanded", "true");
    const item = page.getByRole("link", { name: /Restaurantes e bares/ }).first();
    await expect(item).toBeVisible();
    await page.keyboard.press("Tab");
    await expect(page.locator(".gt-suspenso__painel a").first()).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(solucoes).toHaveAttribute("aria-expanded", "false");
    await expect(solucoes).toBeFocused();
  });

  test("mapa do sistema: abas com setas, Home e End", async ({ page }) => {
    await page.goto("/_guia", { waitUntil: "load" });
    const abas = page.locator("#mapa [role=tab]");
    const total = await abas.count();
    expect(total).toBeGreaterThanOrEqual(5);
    await abas.first().focus();
    await expect(abas.first()).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("ArrowRight");
    await expect(abas.nth(1)).toBeFocused();
    await expect(abas.nth(1)).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("End");
    await expect(abas.nth(total - 1)).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("Home");
    await expect(abas.first()).toHaveAttribute("aria-selected", "true");
    const painel = page.locator("#mapa [role=tabpanel]");
    await expect(painel).toHaveAttribute("aria-labelledby", (await abas.first().getAttribute("id")) as string);
  });

  test("vídeo: nada do YouTube antes do clique; Enter liga o player", async ({ page }) => {
    const pedidos: string[] = [];
    page.on("request", (r) => {
      // pelo SERVIDOR (o site tem arquivo próprio com "youtube" no nome, o ícone do cabeçalho)
      if (/(^|\.)(youtube\.com|youtube-nocookie\.com|ytimg\.com|googlevideo\.com|youtu\.be)$/.test(new URL(r.url()).hostname)) pedidos.push(r.url());
    });
    await page.goto("/demonstracao", { waitUntil: "load" });
    await page.waitForTimeout(500);
    expect(pedidos, "zero byte do YouTube antes do clique").toEqual([]);
    const botao = page.getByRole("button", { name: /Assistir ao vídeo: Demonstração completa/ });
    await expect(botao).toHaveAttribute("aria-label", /9 minutos e 55 segundos/);
    await botao.focus();
    const f = await anelDeFoco(page);
    expect(f?.quadro?.estilo).not.toBe("none");
    await page.keyboard.press("Enter");
    const iframe = page.locator("iframe[src*='youtube-nocookie.com/embed/mG36BchA98g']");
    await expect(iframe).toHaveCount(1);
    await expect(iframe).toHaveAttribute("title", /Demonstração completa/);
  });

  test("capítulo liga o player no trecho certo", async ({ page }) => {
    await page.goto("/videos/painel-do-gestor", { waitUntil: "load" });
    const capitulos = page.locator(".gt-capitulos button");
    await capitulos.nth(2).click();
    await expect(page.locator("iframe[src*='youtube-nocookie.com/embed/I4QLknfe_yY']")).toHaveAttribute("src", /start=\d+/);
  });
});
