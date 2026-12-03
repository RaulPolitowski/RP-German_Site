import { FOTOS, TELAS, type Midia, type NomeFoto, type NomeTela } from "./midia";

/**
 * Imagem no tamanho certo: <picture> com AVIF e WebP em todos os tamanhos que a
 * mídia gerou (o export estático não otimiza imagem). width/height do maior
 * arquivo = proporção reservada (CLS zero). Fora da primeira dobra: lazy.
 */
export function Imagem({
  midia,
  alt,
  sizes,
  prioridade,
  className,
}: {
  midia: Midia;
  alt: string;
  /** largura que a imagem ocupa na tela, ex.: "(min-width: 1024px) 560px, 92vw" */
  sizes: string;
  /** está na primeira dobra: carrega já (sem fetchpriority alta: no celular a tela fica abaixo do título e não deve disputar banda com o CSS e a fonte) */
  prioridade?: boolean;
  className?: string;
}) {
  const arquivos = midia.arquivos;
  const maior = arquivos[arquivos.length - 1];
  const lista = (f: "avif" | "webp") => arquivos.map((a) => `${a[f]} ${a.largura}w`).join(", ");
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={lista("avif")} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={maior.webp}
        srcSet={lista("webp")}
        sizes={sizes}
        width={maior.largura}
        height={maior.altura}
        alt={alt}
        loading={prioridade ? "eager" : "lazy"}
        decoding="async"
      />
    </picture>
  );
}

/** Texto alternativo padrão de tela (microtextos §8): "Tela do German Tech mostrando …, com dados de demonstração". */
export function altDaTela(nome: NomeTela): string {
  const d = TELAS[nome].descricao;
  // só baixa a primeira letra de palavra comum ("Contas a pagar" → "contas a pagar"); sigla e nome
  // próprio ficam como estão (antes saía "nFC-e" e "painel do Gestor")
  const proprio = /^(S*[A-Z]S*[A-Z]|Painel do Gestor|German|Gourmet|Mercado Livre|Shopee|TikTok|Stone|Pix|PDV)/.test(d);
  const inicio = proprio ? d : d.charAt(0).toLowerCase() + d.slice(1);
  return `Tela do German Tech mostrando ${inicio}, com dados de demonstração`;
}

/** Tela REAL do sistema (das gravações dos vídeos publicados, dados fictícios). */
export function Tela({ nome, alt, ...resto }: { nome: NomeTela; alt?: string; sizes: string; prioridade?: boolean; className?: string }) {
  return <Imagem midia={TELAS[nome]} alt={alt ?? altDaTela(nome)} {...resto} />;
}

/** Foto real da equipe (acervo do site atual, otimizada pela frente de mídia). */
export function Foto({ nome, alt, ...resto }: { nome: NomeFoto; alt?: string; sizes: string; prioridade?: boolean; className?: string }) {
  return <Imagem midia={FOTOS[nome]} alt={alt ?? `${FOTOS[nome].descricao}: equipe da German Tech em Toledo (PR)`} {...resto} />;
}
