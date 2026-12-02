/**
 * Perguntas em sanfona, com <details>/<summary> nativos: abre no clique, no
 * Enter e no Espaço, o leitor de tela anuncia "expandido/recolhido" e funciona
 * sem JavaScript. Use com perguntasFrequentes() (JSON-LD FAQPage) só quando
 * as perguntas estão visíveis na página — e estão.
 *
 *   <Sanfona itens={[{ pergunta: "Quanto custa?", resposta: "Depende…" }]} />
 */
import "./comercial.css";
import type { ReactNode } from "react";
import { Icone } from "@/components/marca/Icone";

export type ItemDaSanfona = { pergunta: string; resposta: string; extra?: ReactNode };

export function Sanfona({ itens }: { itens: ItemDaSanfona[] }) {
  return (
    <ul className="gt-sanfona">
      {itens.map((it) => (
        <li key={it.pergunta}>
          <details>
            <summary>
              <span>{it.pergunta}</span>
              <Icone nome="seta-baixo" />
            </summary>
            <div className="gt-sanfona__resposta">
              <p>{it.resposta}</p>
              {it.extra}
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}
