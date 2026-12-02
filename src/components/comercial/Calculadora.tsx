"use client";

import "./comercial.css";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Botao } from "@/components/marca/Botao";
import { linkComercial } from "@/lib/comercial";
import { cx } from "@/lib/cx";
import { movimentoReduzido } from "@/movimento/useMovimentoReduzido";

/**
 * CALCULADORA "Quanto você perde hoje" (planos.md §7). O dono põe os próprios
 * números e vê quanto custa ficar como está, por mês. Não é promessa de
 * economia (o aviso fica no cartão). Nada sai do navegador: só a frase das
 * horas vai na mensagem, se a pessoa tocar no botão.
 *
 * Campos em texto com máscara pt-BR (vírgula decimal, ponto no milhar), nunca
 * type=number cru: teclado numérico no celular (inputMode) e nada de setinha.
 *
 *   <Calculadora origem="Planos" />   → WhatsApp com "Onde eu estava: Planos · Calculadora"
 */
type IdCampo = "min_caixa" | "min_digitar" | "valor_hora" | "dias" | "atrasado";
type Campo = {
  id: IdCampo;
  rotulo: string;
  inicial: number;
  min: number;
  max: number;
  /** reais aceita vírgula e ponto de milhar */
  tipo: "inteiro" | "reais";
  antes?: string;
  depois?: string;
  dica: string;
  largo?: boolean;
};

const CAMPOS: Campo[] = [
  { id: "min_caixa", rotulo: "Minutos por dia fechando caixa e conferindo papel", inicial: 30, min: 0, max: 240, tipo: "inteiro", depois: "min por dia", dica: "De 0 a 240." },
  { id: "min_digitar", rotulo: "Minutos por dia digitando pedido de novo (iFood, WhatsApp, marketplace)", inicial: 20, min: 0, max: 480, tipo: "inteiro", depois: "min por dia", dica: "De 0 a 480." },
  { id: "valor_hora", rotulo: "Quanto vale 1 hora do seu tempo ou de um funcionário", inicial: 25, min: 0, max: 500, tipo: "reais", antes: "R$", depois: "por hora", dica: "De R$ 0 a R$ 500." },
  { id: "dias", rotulo: "Dias de trabalho no mês", inicial: 26, min: 1, max: 31, tipo: "inteiro", depois: "dias", dica: "De 1 a 31." },
  { id: "atrasado", rotulo: "Fiado e contas a receber atrasadas no mês", inicial: 0, min: 0, max: 1_000_000, tipo: "reais", antes: "R$", dica: "Não sabe? Deixe 0.", largo: true },
];

const fmtInteiro = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 0 });
const fmtUmaCasa = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });
const fmtReaisCampo = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 });

/** "1.234,5" → 1234.5 ; "" → NaN */
export function lerNumero(texto: string): number {
  const limpo = texto.replace(/\./g, "").replace(",", ".").trim();
  return limpo === "" ? NaN : Number(limpo);
}

/** máscara enquanto digita: só dígitos (inteiro) ou dígitos + vírgula com milhar (reais) */
export function mascarar(texto: string, tipo: Campo["tipo"], max: number): string {
  if (tipo === "inteiro") return texto.replace(/\D/g, "").slice(0, String(max).length + 1);
  const so = texto.replace(/[^\d,]/g, "");
  const [inteiro = "", ...resto] = so.split(",");
  const decimais = resto.join("").slice(0, 2);
  const semZeros = inteiro.replace(/^0+(?=\d)/, "").slice(0, String(max).length + 1);
  const comMilhar = semZeros.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return so.includes(",") ? `${comMilhar || "0"},${decimais}` : comMilhar;
}

function formatarCampo(v: number, tipo: Campo["tipo"]): string {
  return tipo === "inteiro" ? String(Math.round(v)) : fmtReaisCampo.format(v);
}

const limitar = (v: number, c: Campo) => Math.min(c.max, Math.max(c.min, Number.isFinite(v) ? v : c.min));

export type ContaDaCalculadora = { horas: number; custoTempo: number; atrasado: number; total: number };

/** planos.md §7: horas_mes = (min_caixa + min_digitar) × dias ÷ 60; custo = horas × valor_hora; total = custo + atrasado */
export function fazerConta(v: Record<IdCampo, number>): ContaDaCalculadora {
  const horas = ((v.min_caixa + v.min_digitar) * v.dias) / 60;
  const custoTempo = horas * v.valor_hora;
  return { horas, custoTempo, atrasado: v.atrasado, total: custoTempo + v.atrasado };
}

/** o número grande rola até o valor novo (uma vez a cada mudança, sem loop); com "menos movimento", troca direto */
function useNumeroQueRola(alvo: number): number {
  const [mostrado, setMostrado] = useState(alvo);
  const atual = useRef(alvo);
  useEffect(() => {
    if (movimentoReduzido()) {
      atual.current = alvo;
      setMostrado(alvo);
      return;
    }
    const de = atual.current;
    const inicio = performance.now();
    const duracao = 650;
    let quadro = 0;
    const passo = (t: number) => {
      const p = Math.min(1, (t - inicio) / duracao);
      const curva = 1 - Math.pow(2, -10 * p); // expo.out
      const v = p >= 1 ? alvo : de + (alvo - de) * curva;
      atual.current = v;
      setMostrado(v);
      if (p < 1) quadro = requestAnimationFrame(passo);
    };
    quadro = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(quadro);
  }, [alvo]);
  return mostrado;
}

export function Calculadora({ origem = "Planos" }: { origem?: string }) {
  const base = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [textos, setTextos] = useState<Record<IdCampo, string>>(
    () => Object.fromEntries(CAMPOS.map((c) => [c.id, formatarCampo(c.inicial, c.tipo)])) as Record<IdCampo, string>,
  );
  const valores = useMemo(
    () => Object.fromEntries(CAMPOS.map((c) => [c.id, limitar(lerNumero(textos[c.id]), c)])) as Record<IdCampo, number>,
    [textos],
  );
  const conta = fazerConta(valores);
  const horasTxt = fmtUmaCasa.format(Math.round(conta.horas * 10) / 10);
  const custoTxt = fmtInteiro.format(Math.round(conta.custoTempo));
  const totalTxt = fmtInteiro.format(Math.round(conta.total));
  const anoTxt = fmtInteiro.format(Math.round(conta.custoTempo * 12));
  const diasDe8 = conta.horas / 8;
  const rolando = useNumeroQueRola(Math.round(conta.total));

  // leitor de tela: o resumo só depois que a pessoa para de digitar
  const [anuncio, setAnuncio] = useState("");
  const primeira = useRef(true);
  useEffect(() => {
    if (primeira.current) {
      primeira.current = false;
      return;
    }
    const t = setTimeout(() => setAnuncio(`Ficar como está custa cerca de R$ ${totalTxt} por mês: ${horasTxt} horas do seu tempo.`), 800);
    return () => clearTimeout(t);
  }, [totalTxt, horasTxt]);

  const origemCompleta = `${origem} · Calculadora`;
  const href = linkComercial(origemCompleta, `Fiz a conta no site: perco cerca de ${horasTxt} horas por mês. Quero a proposta do meu pacote.`);

  return (
    <div className="gt-calc" data-calculadora>
      <form className="gt-vidro gt-calc__campos" data-tema="escuro" onSubmit={(e) => e.preventDefault()} noValidate aria-label="Os seus números">
        <div className="gt-calc__grade">
          {CAMPOS.map((c) => {
            const id = `${base}-${c.id}`;
            const bruto = lerNumero(textos[c.id]);
            const fora = Number.isFinite(bruto) && (bruto > c.max || bruto < c.min);
            return (
              <div key={c.id} className={cx("gt-campo", c.largo && "gt-campo--largo")} data-invalido={fora ? "" : undefined}>
                <label className="gt-campo__rotulo" htmlFor={id}>
                  {c.rotulo}
                </label>
                <div className="gt-campo__caixa">
                  {c.antes && (
                    <span className="gt-campo__unidade gt-campo__unidade--antes" aria-hidden="true">
                      {c.antes}
                    </span>
                  )}
                  <input
                    id={id}
                    className="gt-campo__entrada"
                    type="text"
                    inputMode={c.tipo === "reais" ? "decimal" : "numeric"}
                    autoComplete="off"
                    enterKeyHint="next"
                    value={textos[c.id]}
                    placeholder={String(c.min)}
                    aria-describedby={`${id}-dica`}
                    aria-invalid={fora || undefined}
                    data-campo={c.id}
                    onChange={(e) => {
                      const v = mascarar(e.target.value, c.tipo, c.max);
                      setTextos((t) => ({ ...t, [c.id]: v }));
                    }}
                    onBlur={() => setTextos((t) => ({ ...t, [c.id]: formatarCampo(limitar(lerNumero(t[c.id]), c), c.tipo) }))}
                  />
                  {c.depois && (
                    <span className="gt-campo__unidade" aria-hidden="true">
                      {c.depois}
                    </span>
                  )}
                </div>
                <p id={`${id}-dica`} className="gt-campo__dica">
                  {c.antes ? `Em reais. ${c.dica}` : c.dica}
                  {fora && <strong> A conta usa o limite.</strong>}
                </p>
              </div>
            );
          })}
        </div>
      </form>

      <div className="gt-calc__resultado" data-tema="claro" data-calc-total={Math.round(conta.total)} data-calc-horas={horasTxt}>
        <span className="gt-rotulo gt-calc__rotulo">Ficar como está custa, por mês</span>
        <p className="gt-calc__numero" aria-hidden="true">
          R$ {fmtInteiro.format(Math.round(rolando))}
        </p>
        <ul className="gt-calc__frases">
          <li>
            Por mês, isso dá <strong>{horasTxt} horas</strong> e <strong>R$ {custoTxt}</strong> do seu tempo.
          </li>
          {diasDe8 >= 1 && (
            <li>
              São <strong>{fmtUmaCasa.format(Math.round(diasDe8 * 10) / 10)} dias</strong> inteiros de trabalho de 8 horas, todo mês. Em 12 meses, <strong>R$ {anoTxt}</strong>.
            </li>
          )}
          {conta.atrasado > 0 && (
            <li>
              Somando o que está atrasado, são <strong>R$ {totalTxt}</strong> parados todo mês.
            </li>
          )}
        </ul>
        <p className="gt-calc__chamada">Agora imagine esse tempo vendendo. Peça a proposta e compare.</p>
        <div className="gt-calc__acoes">
          <Botao key={href} href={href} externo icone="whatsapp" tamanho="grande" data-contato="comercial" data-origem={origemCompleta} data-calc-whatsapp>
            Quero a proposta do meu pacote
          </Botao>
          <p className="gt-calc__nota">A conta é sua, com os seus números: não é promessa de economia.</p>
        </div>
        <p className="sr-only" aria-live="polite">
          {anuncio}
        </p>
      </div>
    </div>
  );
}
