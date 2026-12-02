import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { TODAS, rolarTudo, semYoutube } from "./apoio";

/**
 * axe (WCAG 2.1 A e AA) em TODAS as páginas, no desktop e no celular. Falha em
 * violação séria ou crítica. "Menos movimento" ligado: o axe lê a cor
 * computada e um fade no meio do caminho acusaria contraste que não existe.
 */
test.describe("acessibilidade (axe)", () => {
  for (const caminho of TODAS) {
    test(`sem violação séria — ${caminho}`, async ({ page }) => {
      await semYoutube(page);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(caminho, { waitUntil: "load" });
      await rolarTudo(page);
      const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
      const graves = r.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      for (const v of graves) {
        console.log(`[${caminho}] ${v.impact} ${v.id}: ${v.help}`);
        v.nodes.slice(0, 4).forEach((n) => console.log(`    ${n.target.join(" ")}  ${n.failureSummary?.split("\n")[1] ?? ""}`));
      }
      expect(graves.map((v) => `${v.id} (${v.nodes.length}×)`)).toEqual([]);
    });
  }
});
