"use client";

import { useEffect, useRef, useState } from "react";
import { cx } from "@/lib/cx";

/**
 * Número que ROLA e assenta (odômetro), uma vez, quando entra na tela.
 * Só número com FONTE (src/dados/numeros.json). Sem JS ou com "menos
 * movimento", o número final aparece parado. O leitor de tela lê o texto
 * inteiro (rotulo), nunca os dígitos rolando.
 *
 *   <Odometro valor="2010" rotulo="Desde 2010" />
 */
export function Odometro({
  valor,
  prefixo,
  sufixo,
  rotulo,
  className,
}: {
  /** o número como deve aparecer: "2010", "5.000", "4,9" */
  valor: string;
  prefixo?: string;
  sufixo?: string;
  /** texto para leitor de tela, ex.: "Desde 2010" */
  rotulo: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [estado, setEstado] = useState<"final" | "zero">("final");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    setEstado("zero");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          // dois quadros: garante que o "zero" foi pintado antes de rolar
          requestAnimationFrame(() => requestAnimationFrame(() => setEstado("final")));
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  let indiceDigito = 0;
  return (
    <span ref={ref} className={cx("gt-odometro", className)} data-odo={estado}>
      <span className="sr-only">{rotulo}</span>
      <span className="gt-odometro__visual" aria-hidden="true">
        {prefixo && <span className="gt-odometro__fixo">{prefixo}</span>}
        {valor.split("").map((c, i) => {
          if (!/\d/.test(c)) {
            return (
              <span key={i} className="gt-odometro__fixo">
                {c}
              </span>
            );
          }
          const ordem = indiceDigito++;
          return (
            <span key={i} className="gt-odometro__digito">
              <span className="gt-odometro__fita" style={{ ["--d" as string]: c, ["--i" as string]: ordem }}>
                {Array.from({ length: 10 }, (_, n) => (
                  <span key={n}>{n}</span>
                ))}
              </span>
            </span>
          );
        })}
        {sufixo && <span className="gt-odometro__fixo">{sufixo}</span>}
      </span>
    </span>
  );
}
