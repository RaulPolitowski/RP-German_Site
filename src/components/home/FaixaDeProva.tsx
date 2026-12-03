import type { CSSProperties } from "react";
import { Icone, type NomeIcone } from "@/components/marca/Icone";
import { Odometro } from "@/components/marca/Odometro";
import { Secao } from "@/components/marca/Secao";
import { integracoesPublicadas, numerosPublicados, type Numero } from "@/lib/dados";

/** Os 4 cartões: SÓ números da tabela única (numeros.json, publicar: true) — aprovados em 02/12/2026. */
const CARTOES: Array<{ id: string; rotulo: string; icone: NomeIcone; nota: string }> = [
  { id: "desde", rotulo: "Desde", icone: "medalha", nota: "Sistema de gestão feito em Toledo (PR)." },
  { id: "empresas-atendidas", rotulo: "Empresas atendidas", icone: "loja", nota: "De vários segmentos, desde 2010." },
  { id: "municipios", rotulo: "Municípios", icone: "local", nota: "Com clientes German Tech, em todo o Brasil." },
  { id: "suporte-ate", rotulo: "Suporte até", icone: "relogio", nota: "Todo dia, inclusive fim de semana e feriado." },
];

const campo = (n: Numero, k: "prefixo" | "sufixo") => (k in n ? (n as Record<string, unknown>)[k] as string : undefined);

/**
 * 2. FAIXA DE PROVA — "Por que confiar". Cartões claros em fileira; os dígitos
 * rolam e assentam uma vez (Odômetro). Com "menos movimento", o número final.
 * Embaixo, os canais integrados (o nome escrito, sem logo de parceiro).
 */
export function FaixaDeProva() {
  const canais = ["ifood", "mercado-livre", "shopee", "tiktok-shop"]
    .map((id) => integracoesPublicadas.find((i) => i.id === id))
    .filter((i): i is NonNullable<typeof i> => Boolean(i));

  return (
    <Secao nome="faixa-de-prova" espaco="compacta" fundo="papel" rotuladaPor="t-prova" className="hm-prova">
      <h2 id="t-prova" className="gt-rotulo hm-prova__rotulo">
        Por que confiar
      </h2>
      <ul className="hm-prova__cartoes">
        {CARTOES.map((c, i) => {
          const n = numerosPublicados.find((x) => x.id === c.id);
          if (!n?.valor) return null;
          return (
            <li key={c.id} className="gt-cartao-claro hm-prova__cartao" data-revelar data-revelar-atraso={String(i + 1)} style={{ "--i": i } as CSSProperties}>
              <span className="gt-cartao-claro__rotulo">
                <Icone nome={c.icone} />
                {c.rotulo}
              </span>
              <span className="gt-cartao-claro__valor hm-prova__valor">
                <Odometro valor={n.valor} prefixo={campo(n, "prefixo")} sufixo={campo(n, "sufixo")} rotulo={n.texto ?? n.valor} />
              </span>
              <p className="gt-cartao-claro__nota">{c.nota}</p>
            </li>
          );
        })}
      </ul>
      {canais.length > 0 && (
        <div className="hm-prova__canais" data-revelar data-revelar-atraso="5">
          <span className="gt-rotulo">Integrados ao sistema</span>
          <ul>
            {canais.map((c) => (
              <li key={c.id}>{c.nome}</li>
            ))}
          </ul>
        </div>
      )}
    </Secao>
  );
}
