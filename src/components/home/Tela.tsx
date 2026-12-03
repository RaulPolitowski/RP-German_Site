/**
 * Tela REAL do sistema (frente de mídia: C:\temp\site-2027\midia\telas, recortes
 * dos vídeos publicados, com dados fictícios) em <picture> AVIF + WebP com srcset.
 * Arquivos em /midia/telas/<nome>-<lado>.avif|webp ("lado" = lado maior em px).
 */
export type DefinicaoDeTela = {
  nome: string;
  /** lados disponíveis (px), do menor ao maior */
  lados: number[];
  /** largura × altura do MAIOR arquivo (proporção; CLS zero) */
  largura: number;
  altura: number;
};

export const TELAS = {
  painel: { nome: "painel-do-gestor-computador", lados: [640, 960, 1440], largura: 1440, altura: 660 },
  painelCelular: { nome: "painel-do-gestor-novo-celular", lados: [640, 960, 1000], largura: 470, altura: 1000 },
  financeiro: { nome: "financeiro-contas-e-fluxo-de-caixa", lados: [640, 960, 1440], largura: 1440, altura: 660 },
  automacao: { nome: "automacao-de-whatsapp-resultados", lados: [640, 960, 1440], largura: 1440, altura: 720 },
} satisfies Record<string, DefinicaoDeTela>;

export function Tela({
  tela,
  alt,
  sizes,
  className,
  prioridade,
}: {
  tela: DefinicaoDeTela;
  /** "Tela do German Tech mostrando …, com dados de demonstração" (vazio = decorativa) */
  alt: string;
  sizes: string;
  className?: string;
  prioridade?: boolean;
}) {
  const retrato = tela.altura > tela.largura;
  // em retrato o "lado" é a altura: a largura do arquivo sai da proporção
  const largura = (lado: number) => (retrato ? Math.round((lado * tela.largura) / tela.altura) : lado);
  const lista = (ext: string) => tela.lados.map((l) => `/midia/telas/${tela.nome}-${l}.${ext} ${largura(l)}w`).join(", ");
  const maior = tela.lados[tela.lados.length - 1];
  return (
    <picture>
      <source type="image/avif" srcSet={lista("avif")} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={className}
        src={`/midia/telas/${tela.nome}-${maior}.webp`}
        srcSet={lista("webp")}
        sizes={sizes}
        width={tela.largura}
        height={tela.altura}
        alt={alt}
        loading={prioridade ? "eager" : "lazy"}
        decoding="async"
      />
    </picture>
  );
}
