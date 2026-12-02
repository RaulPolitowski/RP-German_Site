"use client";

import { useEffect, useState } from "react";
import contatos from "@/dados/contatos.json";
import { situacaoDoSetor } from "@/lib/horario";

/**
 * Diz se o setor está atendendo AGORA e, fora do horário, quando a pessoa será
 * respondida (regra do plano para a página de demonstração). Calculado no
 * navegador, no fuso de Brasília (o HTML é gerado no build, não sabe a hora).
 */
export function AvisoDeHorario({ setor = "comercial" }: { setor?: "comercial" | "suporte" }) {
  const [texto, setTexto] = useState<string | null>(null);

  useEffect(() => {
    const s = contatos.setores.find((x) => x.id === setor);
    const h = s && "horario" in s ? s.horario : null;
    if (!h) return;
    const atualizar = () => setTexto(situacaoDoSetor(h).texto);
    atualizar();
    const t = setInterval(atualizar, 60_000);
    return () => clearInterval(t);
  }, [setor]);

  return (
    <p className="gt-pequeno" aria-live="polite" style={{ minHeight: "1.5em" }}>
      {texto}
    </p>
  );
}
