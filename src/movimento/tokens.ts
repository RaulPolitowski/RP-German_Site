/**
 * Espelho em JS dos tokens de movimento (src/estilos/movimento.css) para usar
 * no GSAP. Mudar os dois juntos. Durações em SEGUNDOS (unidade do GSAP).
 */
export const DURACAO = {
  micro: 0.18, // hover, foco, toggle
  ui: 0.28, // painel, aba, filtro, modal
  entrada: 0.65, // entrada por rolagem
  cena: 1.1, // abertura de hero / troca de ato
  escalonar: 0.075, // entre itens de uma entrada (no máx. 6 itens)
  linha: 0.52, // linha do mapa se desenhando
  saida: 0.7, // fator: a saída dura 70% da entrada
} as const;

export const CURVA = {
  micro: "power3.out",
  ui: "expo.out",
  entrada: "expo.out",
  mola: "back.out(1.8)", // chip que acende, selo de ganho
  linha: "power2.inOut",
  saida: "power2.in",
} as const;

/** distância da entrada por rolagem, em px */
export const DISTANCIA_ENTRADA = 24;

/** scrub das cenas presas (segundos de "atraso" atrás da rolagem) */
export const SCRUB = 0.7;

/** no máximo 2 cenas presas por página, cada uma com até ~3,5 telas de rolagem */
export const MAX_CENAS_PRESAS = 2;
