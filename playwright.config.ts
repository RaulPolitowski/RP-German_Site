import { defineConfig, devices } from "@playwright/test";

/**
 * Testes contra o EXPORT ESTÁTICO (out/), servido como o nginx serve
 * (scripts/servidor-estatico.mjs): é o site que vai ao ar, não o modo dev.
 * Rode `npm run build` antes (o `npm run verificar` faz tudo na ordem).
 *
 * Um worker só: a máquina de trabalho tem pouca memória.
 */
const PORTA = Number(process.env.PORTA_TESTE || 3101);

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [["list"]],
  timeout: 60_000,
  outputDir: "./test-results",
  use: {
    baseURL: `http://127.0.0.1:${PORTA}`,
    trace: "retain-on-failure",
    locale: "pt-BR",
    timezoneId: "America/Sao_Paulo",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "celular", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `node scripts/servidor-estatico.mjs --porta ${PORTA}`,
    url: `http://127.0.0.1:${PORTA}/`,
    reuseExistingServer: true,
    timeout: 30_000,
  },
});
