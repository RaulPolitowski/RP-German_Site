"use client";

import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { pedirTrecho } from "./player";

/**
 * Botão (ou link, quando há `href`) que pede ao palco do vídeo da página para
 * tocar a partir de um segundo. Com `href` (âncora do palco), funciona mesmo sem
 * JavaScript: a página só rola até o vídeo.
 */
export function BotaoDeTrecho({
  id,
  segundos,
  href,
  className,
  children,
  rotulo,
}: {
  id: string;
  segundos: number;
  href?: string;
  className?: string;
  children: ReactNode;
  /** aria-label (quando o texto visível não basta) */
  rotulo?: string;
}) {
  if (href) {
    return (
      <a
        href={href}
        className={className}
        aria-label={rotulo}
        onClick={(e) => {
          e.preventDefault();
          pedirTrecho(id, segundos);
        }}
      >
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={cx(className)} aria-label={rotulo} onClick={() => pedirTrecho(id, segundos)}>
      {children}
    </button>
  );
}
