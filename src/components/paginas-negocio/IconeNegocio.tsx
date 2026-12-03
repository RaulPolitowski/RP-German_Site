import { Icone, NOMES_DE_ICONE, type NomeIcone } from "@/components/marca/Icone";

/**
 * Ícones de linha EXTRAS das páginas de negócio (mesmo estilo do Icone da
 * marca: 24×24, traço 2, cantos arredondados, cor = currentColor). Desenho
 * próprio; emoji não é ícone. Os da marca continuam vindo de Icone.tsx.
 */
const EXTRAS = {
  mesa: '<circle cx="12" cy="5.5" r="2.2"/><path d="M3.5 10h17M6 10 4.5 19.5M18 10l1.5 9.5M8.5 10v4.5h7V10"/>',
  celular: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
  cozinha: '<path d="M4 11h16v2.5a6.5 6.5 0 0 1-6.5 6.5h-3A6.5 6.5 0 0 1 4 13.5z"/><path d="M2 11h2M20 11h2M9 8c0-1.2 1-1.6 1-2.8M13.5 8c0-1.2 1-1.6 1-2.8"/>',
  moto: '<circle cx="5.5" cy="16.5" r="3"/><circle cx="18.5" cy="16.5" r="3"/><path d="M8.5 16.5h4.5l3.5-6.5H12M14.5 6h2.2l1.8 4.2M5.5 16.5 9 11h4"/>',
  contrato:
    '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M8.5 16.5c1.2-1.6 2.2-1.6 2.6 0 .4 1.4 1.4 1.3 2.4-.2.6-.9 1.4-.9 2 .2"/>',
  etiqueta: '<path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3-8.7 8.7z"/><circle cx="8" cy="8" r="1.6"/>',
  maquininha:
    '<rect x="5.5" y="2.5" width="13" height="19" rx="2.5"/><path d="M8.5 6h7v4.5h-7zM9 14.5h.01M12 14.5h.01M15 14.5h.01M9 18h.01M12 18h.01M15 18h.01"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  escudo: '<path d="M12 3 4.5 6v5.5c0 4.5 3.2 8.2 7.5 9.5 4.3-1.3 7.5-5 7.5-9.5V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  capelo: '<path d="m2.5 9 9.5-4.5L21.5 9 12 13.5z"/><path d="M6.5 11.2v4.3c1.5 1.4 3.5 2.2 5.5 2.2s4-.8 5.5-2.2v-4.3M21.5 9v5"/>',
  fone: '<path d="M4 13.5V12a8 8 0 0 1 16 0v1.5"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 1.4-1.6 2.5-4 2.5h-2"/>',
  dados: '<ellipse cx="12" cy="5.5" rx="7" ry="2.5"/><path d="M5 5.5v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6M5 11.5v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6"/>',
  computador: '<rect x="2.5" y="4" width="19" height="12.5" rx="2"/><path d="M8.5 20.5h7M12 16.5v4"/>',
  certificado:
    '<rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M7 9h6M7 12.5h4"/><circle cx="16.5" cy="11.5" r="2"/><path d="m15.4 13.3-.8 4.2 1.9-1.1 1.9 1.1-.8-4.2"/>',
  rota: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
  bandeira: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  // balão retangular genérico (nunca o balão redondo com telefone, que é a marca do WhatsApp)
  conversa: '<path d="M5 4.5h14a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-7.5l-4.5 3.5v-3.5H5A1.5 1.5 0 0 1 3.5 15V6A1.5 1.5 0 0 1 5 4.5z"/><path d="M8 9h8M8 12h5"/>',
  equipe: '<circle cx="9" cy="8" r="3"/><path d="M3.5 19.5a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9" r="2.4"/><path d="M15.8 14.3a4.6 4.6 0 0 1 5 4.7"/>',
  agenda: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01"/>',
} as const;

export type NomeIconeExtra = keyof typeof EXTRAS;
export type NomeIconeNegocio = NomeIcone | NomeIconeExtra;

export function IconeNegocio({ nome, className }: { nome: NomeIconeNegocio; className?: string }) {
  if ((NOMES_DE_ICONE as string[]).includes(nome)) return <Icone nome={nome as NomeIcone} className={className} />;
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
      dangerouslySetInnerHTML={{ __html: EXTRAS[nome as NomeIconeExtra] }}
    />
  );
}
