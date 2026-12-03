/**
 * Ícones de linha próprios (24×24, traço 2, cor = currentColor). Os de módulo
 * (venda, estoque, caixa, nota, financeiro, whatsapp, painel) são o mesmo
 * desenho dos chips dos vídeos (protótipos, kit/icones.js). Emoji NÃO é ícone.
 * Sempre decorativo (aria-hidden): o texto ao lado é quem dá o nome.
 * Ícone novo: acrescente o desenho em DESENHOS (traço 2, cantos arredondados).
 */
const DESENHOS = {
  venda: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h2.6l2.5 11.2a1.2 1.2 0 0 0 1.2.9h9.1a1.2 1.2 0 0 0 1.2-.9L21 7.2H6"/>',
  estoque: '<path d="M21 8 12 3 3 8v8l9 5 9-5V8z"/><path d="m3 8 9 5 9-5M12 13v8M7.5 5.5l9 5"/>',
  caixa: '<rect x="2.5" y="6" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M16.5 15h2M6 3.5h12"/>',
  nota: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6M9 9h2"/>',
  financeiro: '<path d="m3 10 9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20.5h18"/>',
  whatsapp: '<path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.4-4.2A8.5 8.5 0 1 1 20.5 11.6z"/><path d="M9 9.2c.3 2.6 2.2 4.6 4.8 5.2l1.2-1.3 2 1"/>',
  painel: '<path d="M3 20.5h18M6 20.5V12M11 20.5V5M16 20.5v-6M20.5 4.5l-5 5-3-3-4.5 4.5"/>',
  play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/>',
  pausa: '<path d="M8 5v14M16 5v14"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  alerta: '<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5M12 17.4v.1"/>',
  fechar: '<path d="M6 6l12 12M18 6 6 18"/>',
  seta: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  "seta-cima": '<path d="M12 19V5M6 11l6-6 6 6"/>',
  "seta-baixo": '<path d="m6 9 6 6 6-6"/>',
  externo: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  busca: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  som: '<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  estrela: '<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z" fill="currentColor"/>',
  relogio: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  medalha: '<circle cx="12" cy="9" r="5.5"/><path d="m8.5 13.5-2 7 5.5-2.5 5.5 2.5-2-7"/>',
  loja: '<path d="M3.5 9.5 5 4h14l1.5 5.5a3 3 0 0 1-5.7 1 3 3 0 0 1-5.6 0 3 3 0 0 1-5.7-1z"/><path d="M5 12v8.5h14V12M10 20.5v-5h4v5"/>',
  usuario: '<circle cx="12" cy="8" r="4"/><path d="M4 20.5c1.2-3.6 4.3-5.5 8-5.5s6.8 1.9 8 5.5"/>',
  telefone: '<path d="M5 3.5h3.5l1.8 4.6-2.3 1.4a11 11 0 0 0 6.5 6.5l1.4-2.3 4.6 1.8V19a1.5 1.5 0 0 1-1.6 1.5C10.6 20 4 13.4 3.5 5.1A1.5 1.5 0 0 1 5 3.5z"/>',
  email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  local: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.2 6.8v.1"/>',
  youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9.2 5 2.8-5 2.8z" fill="currentColor"/>',
  facebook: '<path d="M14.5 21v-7.5h2.8l.4-3.2h-3.2V8.4c0-.9.3-1.6 1.6-1.6h1.7V4a22 22 0 0 0-2.5-.1c-2.5 0-4.1 1.5-4.1 4.2v2.3H8.4v3.2h2.8V21"/>',
  video: '<rect x="2.5" y="5.5" width="14" height="13" rx="2.5"/><path d="m16.5 10 5-3v10l-5-3"/>',
  faisca: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  /* comercial (configurador e planos) */
  talheres: '<path d="M5 3v5.5a2.5 2.5 0 0 0 5 0V3M7.5 3v18"/><path d="M18 21V3c-2.3 1.4-3.5 4.2-3.5 7.6V13H18"/>',
  sacola: '<path d="M4.5 8h15l-1.1 11.6a1.6 1.6 0 0 1-1.6 1.4H7.2a1.6 1.6 0 0 1-1.6-1.4z"/><path d="M9 10.5V7a3 3 0 0 1 6 0v3.5"/>',
  globo: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.4 2.5 3.6 5.5 3.6 9s-1.2 6.5-3.6 9c-2.4-2.5-3.6-5.5-3.6-9s1.2-6.5 3.6-9z"/>',
  ferramenta: '<path d="M14.5 3.6a5 5 0 0 0-4.8 6.6L3.9 16a2.2 2.2 0 0 0 3.1 3.1l5.8-5.8a5 5 0 0 0 6.6-4.8l-3 3-2.7-.7-.7-2.7z"/>',
  maquininha: '<rect x="5.5" y="2.5" width="13" height="19" rx="2.5"/><rect x="8" y="5" width="8" height="5" rx="1"/><path d="M9 13.5h.01M12 13.5h.01M15 13.5h.01M9 16.5h.01M12 16.5h.01M15 16.5h.01M9.5 19h5"/>',
  totem: '<rect x="5.5" y="2.5" width="13" height="13" rx="2"/><path d="M8.5 6.5h7M8.5 9.5h4.5M12 15.5v4.5M7.5 21h9"/>',
  celular: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  computador: '<rect x="2.5" y="4" width="19" height="12.5" rx="2"/><path d="M8 20.5h8M12 16.5v4"/>',
  nuvem: '<path d="M7.5 19h10a4.5 4.5 0 0 0 .7-8.9A6.5 6.5 0 0 0 5.6 11.6 3.8 3.8 0 0 0 7.5 19z"/>',
} as const;

export type NomeIcone = keyof typeof DESENHOS;
export const NOMES_DE_ICONE = Object.keys(DESENHOS) as NomeIcone[];

/*
 * Um objeto {__html} FIXO por ícone: o React compara dangerouslySetInnerHTML por
 * referência, e um objeto novo a cada render fazia todo re-render de um
 * componente com ícones reescrever o SVG (innerHTML) e invalidar o layout.
 */
const HTML = Object.fromEntries(Object.entries(DESENHOS).map(([k, v]) => [k, { __html: v }])) as Record<NomeIcone, { __html: string }>;

export function Icone({ nome, className, tamanho }: { nome: NomeIcone; className?: string; tamanho?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      width={tamanho}
      height={tamanho}
      dangerouslySetInnerHTML={HTML[nome]}
    />
  );
}
