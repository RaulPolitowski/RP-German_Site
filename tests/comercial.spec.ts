import { expect, test, type Locator, type Page } from "@playwright/test";
import { semYoutube } from "./apoio";

/**
 * LADO COMERCIAL: configurador "Monte o seu pacote" (os 12 casos de
 * planos.md §8.7 e a mensagem do WhatsApp), calculadora "Quanto você perde
 * hoje" e o formulário da demonstração (que só abre o WhatsApp, sem gravar).
 */
type Caso = { negocio: string; canais: string[]; dor: string; porte: string; pacote: string; turbinas: string[] };

const CASOS: Caso[] = [
  { negocio: "loja", canais: ["balcao"], dor: "estoque", porte: "1", pacote: "Básico", turbinas: [] },
  { negocio: "loja", canais: ["balcao", "marketplaces"], dor: "estoque", porte: "1", pacote: "Completo", turbinas: ["Marketplaces"] },
  { negocio: "loja", canais: ["balcao", "whatsapp"], dor: "cobranca", porte: "2a3", pacote: "Premium", turbinas: ["Maquininha integrada (TEF)"] },
  { negocio: "mercado", canais: ["balcao"], dor: "pico", porte: "4mais", pacote: "Completo", turbinas: ["Maquininha integrada (TEF)", "PDV Totem", "Balança integrada"] },
  { negocio: "alimentacao", canais: ["balcao", "ifood"], dor: "pico", porte: "2a3", pacote: "Gourmet", turbinas: ["iFood (incluso)", "Maquininha integrada (TEF)"] },
  { negocio: "delivery", canais: ["ifood", "whatsapp"], dor: "cobranca", porte: "1", pacote: "Gourmet", turbinas: ["iFood (incluso)", "Automação de WhatsApp (fale com a gente)"] },
  { negocio: "so_nota", canais: ["balcao", "marketplaces"], dor: "nota", porte: "1", pacote: "Completo", turbinas: ["Marketplaces"] },
  { negocio: "loja", canais: ["balcao"], dor: "pico", porte: "1", pacote: "Completo", turbinas: ["Maquininha integrada (TEF)"] },
  { negocio: "internet", canais: ["marketplaces", "catalogo"], dor: "estoque", porte: "1", pacote: "Completo", turbinas: ["Marketplaces", "Catálogo on-line"] },
  { negocio: "servicos", canais: ["balcao"], dor: "nota", porte: "1", pacote: "Básico", turbinas: [] },
  { negocio: "servicos", canais: ["balcao", "whatsapp"], dor: "cobranca", porte: "1", pacote: "Premium", turbinas: ["Contratos (incluso)"] },
  { negocio: "so_nota", canais: ["balcao"], dor: "nota", porte: "1", pacote: "Emissor", turbinas: [] },
];

const TEXTO = {
  negocio: { loja: "Loja e varejo", mercado: "Mercado e conveniência", alimentacao: "Restaurante, bar ou lanchonete", delivery: "Delivery", internet: "Vendo pela internet", servicos: "Serviços e contratos", so_nota: "Só preciso emitir nota" } as Record<string, string>,
  canais: { balcao: "no balcão", ifood: "no iFood", marketplaces: "em marketplaces", catalogo: "por catálogo ou loja on-line", whatsapp: "pelo WhatsApp" } as Record<string, string>,
  dor: { caixa: "caixa que não fecha", estoque: "estoque errado", nota: "nota rejeitada ou medo da nota", cobranca: "cobrança atrasada e fiado", sobrou: "não sei quanto sobrou", pico: "fila e pedido errado no horário de pico" } as Record<string, string>,
  porte: { "1": "1 caixa ou computador", "2a3": "2 ou 3 caixas ou computadores", "4mais": "4 ou mais caixas ou computadores", lojas: "mais de uma loja" } as Record<string, string>,
};
const ORDEM_CANAIS = ["balcao", "ifood", "marketplaces", "catalogo", "whatsapp"];
const comE = (l: string[]) => (l.length <= 1 ? l.join("") : `${l.slice(0, -1).join(", ")} e ${l[l.length - 1]}`);

function mensagemEsperada(c: Caso, pagina = "Planos"): string {
  const canais = comE(ORDEM_CANAIS.filter((x) => c.canais.includes(x)).map((x) => TEXTO.canais[x]));
  const pacote = c.turbinas.length ? `${c.pacote} + ${c.turbinas.join(", ")}` : c.pacote;
  return [
    `Olá! Vim pelo site da German Tech (${pagina} · Monte o seu pacote).`,
    "Quero a proposta do meu pacote.",
    `Meu negócio: ${TEXTO.negocio[c.negocio]}`,
    `Onde vendo: ${canais}`,
    `O que mais me preocupa: ${TEXTO.dor[c.dor]}`,
    `Tamanho: ${TEXTO.porte[c.porte]}`,
    `Pacote sugerido: ${pacote}`,
  ].join("\n");
}

async function responderComMouse(cfg: Locator, c: Caso) {
  await cfg.locator(`[data-passo="0"] [data-opcao="${c.negocio}"]`).click();
  await expect(cfg.locator('[data-passo="1"]')).toBeVisible();
  for (const canal of c.canais) await cfg.locator(`[data-passo="1"] [data-opcao="${canal}"]`).click();
  await cfg.locator('[data-passo="1"] button[type="submit"]').click();
  await cfg.locator(`[data-passo="2"] [data-opcao="${c.dor}"]`).click();
  await cfg.locator(`[data-passo="3"] [data-opcao="${c.porte}"]`).click();
  await expect(cfg.locator("[data-resultado]")).toBeVisible();
}

async function abrirConfigurador(page: Page): Promise<Locator> {
  await semYoutube(page);
  await page.goto("/planos#monte-o-seu-pacote", { waitUntil: "load" });
  const cfg = page.locator("[data-configurador]").first();
  await expect(cfg.locator('[data-passo="0"]')).toBeVisible();
  return cfg;
}

test.describe("configurador Monte o seu pacote", () => {
  test("os 12 casos de planos.md dão o pacote, as turbinas e a mensagem certos", async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "a regra é a mesma no celular (há um teste próprio)");
    test.slow();
    const cfg = await abrirConfigurador(page);
    for (const c of CASOS) {
      await responderComMouse(cfg, c);
      const res = cfg.locator("[data-resultado]");
      const rotulo = `${c.negocio} · ${c.canais.join("+")} · ${c.dor} · ${c.porte}`;
      await expect(res, rotulo).toHaveAttribute("data-config-pacote", c.pacote);
      await expect(res, rotulo).toHaveAttribute("data-config-turbinas", c.turbinas.join("|"));
      await expect(res.locator("[data-config-nome]"), rotulo).toHaveText(c.pacote);
      for (const t of c.turbinas) await expect(res.locator(".gt-config__turbinas"), rotulo).toContainText(t);

      const link = cfg.locator("[data-config-whatsapp]");
      await expect(link).toHaveAttribute("data-contato", "comercial");
      await expect(link).toHaveAttribute("data-origem", "Planos · Monte o seu pacote");
      const href = (await link.getAttribute("href")) ?? "";
      expect(href.startsWith("https://wa.me/554530569087?text="), rotulo).toBe(true);
      expect(new URL(href).searchParams.get("text"), rotulo).toBe(mensagemEsperada(c));

      await cfg.locator(".gt-config__refazer").click();
      await expect(cfg.locator('[data-passo="0"]')).toBeVisible();
    }
  });

  test("anuncia o resultado ao leitor de tela e mostra dor → ganho e o vídeo do negócio", async ({ page }) => {
    const cfg = await abrirConfigurador(page);
    await responderComMouse(cfg, CASOS[4]);
    await expect(cfg.locator('[aria-live="polite"]')).toHaveText("Resultado: pacote Gourmet, com iFood (incluso) e Maquininha integrada (TEF).");
    await expect(cfg.locator(".gt-config__dor")).toContainText("Pedido errado na cozinha?");
    await expect(cfg.locator(".gt-config__selo")).toContainText("Pedido certo na cozinha");
    await expect(cfg.locator(".gt-config__video .gt-video__botao")).toHaveAttribute("aria-label", /Gourmet: restaurante e bar/);
    // o resultado e o foco: o título do resultado recebe o foco
    await expect(cfg.locator(".gt-config__titulo-resultado")).toBeFocused();
    // sem nenhum pedido ao YouTube antes do clique
    await expect(cfg.locator("iframe")).toHaveCount(0);
  });

  test("pergunta 2 sem marca mostra o erro e não avança", async ({ page }) => {
    const cfg = await abrirConfigurador(page);
    await cfg.locator('[data-passo="0"] [data-opcao="mercado"]').click();
    await cfg.locator('[data-passo="1"] button[type="submit"]').click();
    await expect(cfg.locator('[role="alert"]')).toHaveText("Marque pelo menos um lugar onde você vende.");
    await expect(cfg.locator('[data-passo="1"]')).toBeVisible();
  });

  test("dá para responder só com o teclado", async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "teclado físico");
    const cfg = await abrirConfigurador(page);
    // pergunta 1: foco no primeiro rádio, seta para baixo escolhe "Mercado", Enter continua
    await cfg.locator('[data-passo="0"] input').first().focus();
    await page.keyboard.press("ArrowDown");
    await expect(cfg.locator('[data-passo="0"] input[value="mercado"]')).toBeChecked();
    await page.keyboard.press("Enter");
    // pergunta 2: o foco já está na primeira caixa; Espaço marca "No balcão"
    await expect(cfg.locator('[data-passo="1"] input[value="balcao"]')).toBeFocused();
    await page.keyboard.press("Space");
    await page.keyboard.press("Enter");
    // pergunta 3: seta até "Fila no pico" (última opção) e Enter
    await expect(cfg.locator('[data-passo="2"]')).toBeVisible();
    await page.keyboard.press("ArrowUp");
    await expect(cfg.locator('[data-passo="2"] input[value="pico"]')).toBeChecked();
    await page.keyboard.press("Enter");
    // pergunta 4: "4 ou mais"
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await expect(cfg.locator('[data-passo="3"] input[value="4mais"]')).toBeChecked();
    await page.keyboard.press("Enter");
    const res = cfg.locator("[data-resultado]");
    await expect(res).toHaveAttribute("data-config-pacote", "Completo");
    await expect(res).toHaveAttribute("data-config-turbinas", "Maquininha integrada (TEF)|PDV Totem|Balança integrada");
  });

  test("no celular: toque avança e o resultado cabe sem rolagem lateral", async ({ page }, info) => {
    test.skip(info.project.name !== "celular", "só no celular");
    const cfg = await abrirConfigurador(page);
    await responderComMouse(cfg, CASOS[1]);
    await expect(cfg.locator("[data-resultado]")).toHaveAttribute("data-config-pacote", "Completo");
    const sobra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(sobra).toBeLessThanOrEqual(1);
    const cta = await cfg.locator("[data-config-whatsapp]").boundingBox();
    expect(cta?.height ?? 0).toBeGreaterThanOrEqual(48);
  });

  test("sem JavaScript: lista de pacotes e o botão do WhatsApp com origem", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto("/planos", { waitUntil: "load" });
    const plano = page.locator(".gt-config__sem-js").first();
    await expect(plano).toBeVisible();
    await expect(plano).toContainText("Completo");
    const href = (await plano.locator('a[href*="wa.me"]').getAttribute("href")) ?? "";
    expect(new URL(href).searchParams.get("text")).toBe("Olá! Vim pelo site da German Tech (Planos · Monte o seu pacote).\nQuero a proposta do meu pacote.");
    await expect(page.locator(".gt-config__app").first()).toBeHidden();
    await ctx.close();
  });
});

test.describe("largura no celular", () => {
  test("nada alarga a janela de layout (trilhos com rolagem própria prendem o que é absoluto)", async ({ page }, info) => {
    test.skip(info.project.name !== "celular", "só no celular");
    for (const caminho of ["/planos", "/demonstracao"]) {
      await page.goto(caminho, { waitUntil: "load" });
      const m = await page.evaluate(() => ({ janela: window.innerWidth, tela: document.documentElement.clientWidth, conteudo: document.documentElement.scrollWidth }));
      expect(m.janela, `${caminho}: janela de layout = largura da tela`).toBe(m.tela);
      expect(m.conteudo - m.tela, `${caminho}: sem sobra horizontal`).toBeLessThanOrEqual(1);
    }
  });
});

test.describe("calculadora Quanto você perde hoje", () => {
  test("faz a conta com os números do dono, em pt-BR", async ({ page }) => {
    await page.goto("/planos#quanto-voce-perde-hoje", { waitUntil: "load" });
    const calc = page.locator("[data-calculadora]");
    const res = calc.locator("[data-calc-total]");
    // valores iniciais: (30 + 20) × 26 ÷ 60 = 21,7 h; × R$ 25 = R$ 542
    await expect(res).toHaveAttribute("data-calc-total", "542");
    await expect(res).toHaveAttribute("data-calc-horas", "21,7");
    await expect(res).toContainText("21,7 horas");
    await expect(res).toContainText("R$ 542");

    // máscara: milhar com ponto e vírgula decimal; nada de type=number
    await expect(calc.locator('input[type="number"]')).toHaveCount(0);
    await calc.locator('[data-campo="atrasado"]').fill("1500");
    await expect(calc.locator('[data-campo="atrasado"]')).toHaveValue("1.500");
    await calc.locator('[data-campo="valor_hora"]').fill("32,5");
    await expect(calc.locator('[data-campo="valor_hora"]')).toHaveValue("32,5");
    // 21,67 h × 32,5 = 704,17 → 704; + 1.500 = 2.204
    await expect(res).toHaveAttribute("data-calc-total", "2204");
    await expect(res).toContainText("R$ 2.204");
    await expect(res).toContainText("parados todo mês");

    // limite: 999 min vira 480 ao sair do campo
    await calc.locator('[data-campo="min_digitar"]').fill("999");
    await calc.locator('[data-campo="dias"]').click();
    await expect(calc.locator('[data-campo="min_digitar"]')).toHaveValue("480");

    const link = calc.locator("[data-calc-whatsapp]");
    await expect(link).toHaveAttribute("data-origem", "Planos · Calculadora");
    const texto = new URL((await link.getAttribute("href")) ?? "").searchParams.get("text");
    const horas = await res.getAttribute("data-calc-horas");
    expect(texto).toBe(
      `Olá! Vim pelo site da German Tech (Planos · Calculadora).\nFiz a conta no site: perco cerca de ${horas} horas por mês. Quero a proposta do meu pacote.`,
    );
    await expect(res).toContainText("não é promessa de economia");
  });
});

test.describe("formulário da demonstração", () => {
  test("confere os campos e abre o WhatsApp com o pedido escrito (sem gravar nada)", async ({ page }) => {
    await semYoutube(page);
    await page.goto("/demonstracao#pedido", { waitUntil: "load" });
    const form = page.locator("[data-formulario-demonstracao]");
    await form.locator('button[type="submit"]').click();
    await expect(form.locator('[role="alert"]')).toHaveText("Faltam 4 informações. Confira os campos marcados.");
    await expect(form.locator('input[name="nome"]')).toBeFocused();
    await expect(form.locator('input[name="nome"]')).toHaveAttribute("aria-invalid", "true");

    const pedidos: string[] = [];
    page.on("request", (r) => {
      if (r.method() !== "GET") pedidos.push(`${r.method()} ${r.url()}`);
    });
    await page.evaluate(() => {
      (window as unknown as { __aberto: string[] }).__aberto = [];
      window.open = ((u: string) => {
        (window as unknown as { __aberto: string[] }).__aberto.push(u);
        return null;
      }) as typeof window.open;
    });
    await form.locator('input[name="nome"]').fill("Maria Souza");
    await form.locator('input[name="whatsapp"]').fill("45999998888");
    await expect(form.locator('input[name="whatsapp"]')).toHaveValue("(45) 99999-8888");
    await form.locator('select[name="negocio"]').selectOption("Delivery");
    await form.locator('input[name="cidade"]').fill("Toledo (PR)");
    await form.locator('button[type="submit"]').click();

    const aberto = await page.evaluate(() => (window as unknown as { __aberto: string[] }).__aberto);
    expect(aberto).toHaveLength(1);
    expect(new URL(aberto[0]).searchParams.get("text")).toBe(
      "Olá! Vim pelo site da German Tech (Demonstração · Formulário).\nQuero uma demonstração.\nNome: Maria Souza\nWhatsApp: (45) 99999-8888\nNegócio: Delivery\nCidade: Toledo (PR)",
    );
    const pronto = page.locator("[data-formulario-pronto]");
    await expect(pronto).toContainText("Pronto, Maria! Abrimos o WhatsApp com o seu pedido.");
    await expect(pronto).not.toContainText(/enviado/i);
    await expect(pronto.locator('a[href*="wa.me"]')).toHaveAttribute("data-origem", "Demonstração · Formulário");
    expect(pedidos, "o formulário não manda nada para servidor nenhum").toEqual([]);
  });

  test("capítulo em chip liga o player no trecho certo", async ({ page }) => {
    await semYoutube(page);
    await page.goto("/demonstracao", { waitUntil: "load" });
    await expect(page.locator(".gt-demo-video iframe")).toHaveCount(0);
    await page.locator(".gt-capitulos-chips button", { hasText: "Estoque" }).click();
    const iframe = page.locator(".gt-demo-video iframe");
    await expect(iframe).toHaveAttribute("src", /youtube-nocookie\.com\/embed\/mG36BchA98g\?.*start=283/);
    await expect(page.locator(".gt-capitulos-chips button", { hasText: "Estoque" })).toHaveAttribute("aria-current", "true");
  });
});
