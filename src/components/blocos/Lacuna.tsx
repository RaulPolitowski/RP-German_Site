import type { CSSProperties } from "react";

/**
 * ESPAÇO RESERVADO do esqueleto: marca onde o agente de página vai construir
 * uma seção e o que vai nela (tirado do plano aprovado). SUBSTITUIR antes de
 * publicar: o scripts/publicar.sh recusa qualquer página com data-lacuna.
 */
export function Lacuna({ nome, oQue, altura }: { nome: string; oQue: string; altura?: number }) {
  return (
    <div
      className="gt-lacuna"
      data-lacuna={nome}
      style={altura ? ({ "--lacuna-altura": `${altura}px` } as CSSProperties) : undefined}
    >
      <p className="gt-rotulo gt-lacuna__nome">A construir · {nome}</p>
      <p className="gt-lacuna__o-que">{oQue}</p>
    </div>
  );
}
