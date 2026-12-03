#!/usr/bin/env node
/**
 * Para o build/dev se a pasta atual vier com a letra do disco minúscula ("c:\…").
 *
 * O node_modules desta pasta é uma junção para o de outro repositório. Com "c:"
 * minúsculo, o webpack enxerga o mesmo arquivo do Next por dois caminhos
 * ("c:\…" e "C:\…"), empacota duas cópias e a página inteira quebra no navegador
 * ("invariant expected layout router to be mounted"), mesmo com o build "verde".
 * Acontece no terminal do VS Code, que abre a pasta como "c:\…".
 */
const cwd = process.cwd();
if (/^[a-z]:/.test(cwd)) {
  const certo = cwd[0].toUpperCase() + cwd.slice(1);
  console.error(
    `\nERRO: a pasta atual está com o disco em minúsculo (${cwd.slice(0, 2)}).\n` +
      `Rode a partir de ${certo}\n` +
      `  bash:       cd "${certo.split("\\").join("/")}"\n` +
      `  PowerShell: Set-Location "${certo}"\n` +
      `ou use "npm run verificar", que já corrige sozinho.\n`,
  );
  process.exit(1);
}
