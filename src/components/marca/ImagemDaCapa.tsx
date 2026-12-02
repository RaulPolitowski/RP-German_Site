/**
 * Capa própria de um vídeo (frente de mídia): <picture> com AVIF e WebP em 640
 * e 1280 px. O navegador escolhe o formato e o tamanho; o espaço 16:9 já está
 * reservado pelo contêiner (CLS zero). Decorativa: o nome vem do botão/link.
 */
export type CapaDoVideo = {
  avif640?: string;
  avif1280?: string;
  webp640?: string;
  webp1280?: string;
  largura?: number;
  altura?: number;
};

export function ImagemDaCapa({
  capa,
  sizes = "(min-width: 1200px) 760px, 100vw",
  prioridade,
  className,
}: {
  capa: CapaDoVideo | string;
  sizes?: string;
  /** é o conteúdo principal da dobra: carrega já, com prioridade alta */
  prioridade?: boolean;
  className?: string;
}) {
  const c: CapaDoVideo = typeof capa === "string" ? { webp1280: capa } : capa;
  const lista = (p640?: string, p1280?: string) => [p640 && `${p640} 640w`, p1280 && `${p1280} 1280w`].filter(Boolean).join(", ");
  const avif = lista(c.avif640, c.avif1280);
  const webp = lista(c.webp640, c.webp1280);
  return (
    <picture>
      {avif && <source type="image/avif" srcSet={avif} sizes={sizes} />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={className}
        src={c.webp1280 ?? c.webp640}
        srcSet={webp || undefined}
        sizes={sizes}
        width={c.largura ?? 1280}
        height={c.altura ?? 720}
        alt=""
        loading={prioridade ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={prioridade ? "high" : "auto"}
      />
    </picture>
  );
}
