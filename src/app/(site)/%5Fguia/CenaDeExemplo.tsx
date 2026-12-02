"use client";

import { useEffect, useRef } from "react";
import { CamadasDeCinema } from "@/components/marca/FundoCinema";
import { CenaPresa, useCena } from "@/components/marca/CenaPresa";
import { CartaoDor, Chip, SeloGanho } from "@/components/marca/pecas";

/**
 * Exemplo de <CenaPresa> para o guia: "CAIXA FURADO?" → "CAIXA QUE FECHA CERTO"
 * → selo de ganho, guiado só por CSS (--progresso e data-ato) + um contador de
 * progresso lido com useCena().aoProgredir (sem re-render a cada quadro).
 */
function Progresso() {
  const ref = useRef<HTMLSpanElement>(null);
  const { aoProgredir } = useCena();
  useEffect(() => aoProgredir((p) => {
    if (ref.current) ref.current.textContent = `${Math.round(p * 100)}%`;
  }), [aoProgredir]);
  return (
    <span ref={ref} className="gt-rotulo" aria-hidden="true">
      0%
    </span>
  );
}

function Atos() {
  return (
    <div className="guia-cena-atos">
      <div className="guia-cena-ato" data-quando="0">
        <CartaoDor como="span">Caixa furado?</CartaoDor>
      </div>
      <div className="guia-cena-ato" data-quando="1">
        <Chip icone="caixa">Caixa que fecha certo</Chip>
      </div>
      <div className="guia-cena-ato" data-quando="2">
        <SeloGanho>Caixa que fecha certo</SeloGanho>
      </div>
    </div>
  );
}

export function CenaDeExemplo() {
  return (
    <>
      <style>{`
        .guia-cena-atos { display: grid; place-items: center; gap: 28px; }
        .guia-cena-ato { transition: opacity var(--gt-mov-ui) var(--gt-ease-saida), transform var(--gt-mov-ui) var(--gt-ease-saida); }
        .gt-cena__palco .guia-cena-atos { grid-template-areas: "a"; }
        .gt-cena__palco .guia-cena-ato { grid-area: a; opacity: 0; transform: scale(.9); }
        .gt-cena__palco[data-ato="0"] [data-quando="0"],
        .gt-cena__palco[data-ato="1"] [data-quando="1"],
        .gt-cena__palco[data-ato="2"] [data-quando="2"] { opacity: 1; transform: none; }
        .guia-cena-barra { position: absolute; left: 0; top: 0; height: 3px; width: calc(var(--progresso) * 100%);
          background: linear-gradient(90deg, var(--marca-indigo-medio), var(--marca-violeta)); }
        .guia-cena-estatico { display: flex; flex-wrap: wrap; justify-content: center; gap: 20px; padding: 48px var(--margem); }
      `}</style>
      <CenaPresa
        atos={["Dor", "Virada", "Ganho"]}
        telas={3}
        rotulo="Exemplo: o caixa furado vira caixa que fecha certo"
        estatico={
          <div className="guia-cena-estatico" data-tema="escuro">
            <CartaoDor como="span">Caixa furado?</CartaoDor>
            <Chip icone="caixa">Caixa que fecha certo</Chip>
            <SeloGanho>Caixa que fecha certo</SeloGanho>
          </div>
        }
      >
        <div className="gt-cinema" data-tema="escuro" style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
          <CamadasDeCinema grade colchetes />
          <span className="guia-cena-barra" aria-hidden="true" />
          <div style={{ display: "grid", justifyItems: "center", gap: 18 }}>
            <Atos />
            <Progresso />
          </div>
        </div>
      </CenaPresa>
    </>
  );
}
