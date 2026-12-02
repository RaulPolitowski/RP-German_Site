import { expect, test } from "@playwright/test";
import { SEM_MENU, TODAS } from "./apoio";

/**
 * Menu de celular: existe em TODAS as páginas (o site atual perdia o menu em
 * Planos e Nossa História), abre, prende o foco, fecha no Esc devolvendo o
 * foco ao botão, e os links funcionam.
 */
test.describe("menu do celular", () => {
  test.beforeEach(async ({}, info) => {
    test.skip(info.project.name !== "celular", "só no celular");
  });

  test("o botão Menu aparece em todas as páginas", async ({ page }) => {
    test.slow();
    for (const caminho of TODAS.filter((c) => !SEM_MENU.has(c))) {
      await page.goto(caminho, { waitUntil: "domcontentloaded" });
      await expect(page.getByRole("button", { name: "Menu" }), caminho).toBeVisible();
    }
  });

  test("abre, prende o foco, fecha no Esc e navega", async ({ page }) => {
    await page.goto("/planos", { waitUntil: "load" });
    const botao = page.getByRole("button", { name: "Menu" });
    await botao.click();
    const menu = page.getByRole("dialog", { name: "Menu" });
    await expect(menu).toBeVisible();
    await expect(page.getByRole("button", { name: "Fechar o menu" })).toBeFocused();

    // o foco não escapa do menu aberto
    for (let i = 0; i < 40; i++) await page.keyboard.press("Tab");
    const dentro = await page.evaluate(() => !!document.activeElement?.closest("#menu-celular") || document.activeElement === document.body);
    expect(dentro, "foco preso no menu").toBe(true);

    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(botao).toBeFocused();

    await botao.click();
    await menu.getByRole("link", { name: "Restaurantes e bares" }).click();
    await expect(page).toHaveURL(/\/solucoes\/restaurantes-e-bares$/);
    await expect(page.locator("h1")).toContainText(/restaurante/i);
  });

  test("demonstração e área do cliente estão no menu", async ({ page }) => {
    await page.goto("/", { waitUntil: "load" });
    await page.getByRole("button", { name: "Menu" }).click();
    const menu = page.getByRole("dialog", { name: "Menu" });
    await expect(menu.getByRole("link", { name: "Solicite sua demonstração" })).toBeVisible();
    await expect(menu.getByRole("link", { name: "Área do cliente" })).toBeVisible();
  });
});
