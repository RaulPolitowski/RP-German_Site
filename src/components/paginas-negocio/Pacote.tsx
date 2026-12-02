/**
 * O PACOTE RECOMENDADO do negócio (sem preço: "Valor sob medida"), as turbinas
 * e logo depois o configurador "Monte o seu pacote" (<SecaoConfigurador> do
 * comercial, âncora #monte-o-seu-pacote) com a pergunta 1 já marcada.
 * Nomes dos pacotes vêm do pacotes.json; o texto de cada cartão vem da página.
 */
import { Suspense, type ReactNode } from "react";
import { Botao } from "@/components/marca/Botao";
import { Icone } from "@/components/marca/Icone";
import { Secao } from "@/components/marca/Secao";
import { CartaoVidro, Chip, Rotulo } from "@/components/marca/pecas";
import { SecaoConfigurador } from "@/components/comercial/SecaoConfigurador";
import { frasesDeValor, pacotes } from "@/lib/dados";
import { linkComercial } from "@/lib/comercial";
import { cx } from "@/lib/cx";
import { CabecaDeSecao } from "./Secoes";

export type IdPacote = "emissor" | "basico" | "completo" | "premium" | "gourmet";
export type OpcaoDePacote = { pacote: IdPacote; texto: ReactNode; destaque?: boolean; nome?: string; itens?: string[] };

export function nomeDoPacote(id: IdPacote): string {
  const p = pacotes.find((x) => x.id === id);
  if (!p) throw new Error(`pacote ${id} não está em pacotes.json`);
  return p.nome;
}

export function PacoteRecomendado({
  id = "pacote",
  rotulo = "Pacote recomendado",
  titulo,
  texto,
  opcoes,
  turbinas,
  origem,
  especialista,
  segmentoConfigurador,
}: {
  id?: string;
  rotulo?: ReactNode;
  titulo: ReactNode;
  texto: string[];
  opcoes: OpcaoDePacote[];
  /** turbinas que somam ao pacote (nome escrito, sem logo) */
  turbinas?: string[];
  /** nome da página para a origem do WhatsApp ("Loja e varejo") */
  origem: string;
  /** "Falar com um especialista em {especialista}" */
  especialista: string;
  /** id da pergunta 1 do configurador (planos.md §8.1): loja, alimentacao, delivery, internet, servicos */
  segmentoConfigurador: string;
}) {
  const t = `t-${id}`;
  const origemPacote = `${origem} · Pacote recomendado`;
  return (
    <Suspense>
      <Secao nome={id} id={id} rotuladaPor={t}>
        <CabecaDeSecao
          id={t}
          rotulo={rotulo}
          titulo={titulo}
          texto={
            <div>
              {texto.map((p) => (
                <p key={p} className="pn-texto">
                  {p}
                </p>
              ))}
            </div>
          }
        />
        {(() => {
          const cartoes = (
            <ul className={cx("pn-pacotes", opcoes.length === 2 && "pn-pacotes--2", opcoes.length === 1 && "pn-pacotes--1")}>
              {opcoes.map((o, i) => {
                const nome = o.nome ?? nomeDoPacote(o.pacote);
                const p = pacotes.find((x) => x.id === o.pacote);
                return (
                  <li key={nome} data-pn-revelar="" data-pn-atraso={String(i + 1)}>
                    <CartaoVidro
                      como="article"
                      className={cx("pn-pacote", o.destaque && "pn-pacote--destaque")}
                      aria-label={`Pacote ${nome}${o.destaque ? ", recomendado" : ""}`}
                    >
                      <div className="pn-pacote__marca">
                        <Chip className={o.pacote === "gourmet" ? "pn-chip-gourmet" : undefined}>{nome}</Chip>
                        {o.destaque && (
                          <span className="pn-selo-recomendado">
                            <Icone nome="estrela" />
                            Recomendado
                          </span>
                        )}
                      </div>
                      <h3 className="sr-only">{nome}</h3>
                      {p && <Rotulo className="pn-pacote__para">{p.paraQuem}</Rotulo>}
                      <p>{o.texto}</p>
                      {!o.itens && p && (
                        <ul className="pn-lista" aria-label={`O que vem no ${nome}`}>
                          {p.itens.map((it) => (
                            <li key={it}>
                              <Icone nome="check" />
                              {it}
                            </li>
                          ))}
                        </ul>
                      )}
                      {o.itens && (
                        <ul className="pn-pacote__itens" aria-label={`O que vem no ${nome}`}>
                          {o.itens.map((it) => (
                            <li key={it}>
                              <Chip pequeno icone="check">
                                {it}
                              </Chip>
                            </li>
                          ))}
                        </ul>
                      )}
                    </CartaoVidro>
                  </li>
                );
              })}
            </ul>
          );
          const resto = (
            <>
              {turbinas && turbinas.length > 0 && (
                <div className="pn-turbinas">
                  <Rotulo id={`${id}-turbinas`}>Turbinas que somam ao pacote</Rotulo>
                  <ul aria-labelledby={`${id}-turbinas`}>
                    {turbinas.map((tb) => (
                      <li key={tb}>
                        <Chip pequeno apagado>
                          + {tb}
                        </Chip>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <p className="pn-pacote__final">{frasesDeValor[1]}</p>
              <div className="gt-acoes gt-acoes--empilhar pn-pacote__acoes">
                <Botao href="#monte-o-seu-pacote" tamanho="grande">
                  Monte o seu pacote
                </Botao>
                <Botao
                  href={linkComercial(origemPacote, `Quero falar com um especialista em ${especialista}.`)}
                  externo
                  variante="secundario"
                  tamanho="grande"
                  icone="whatsapp"
                  data-contato="comercial"
                  data-origem={origemPacote}
                >
                  Falar com um especialista em {especialista}
                </Botao>
              </div>
            </>
          );
          return opcoes.length === 1 ? (
            <div className="pn-pacote-unico">
              {cartoes}
              <div className="pn-pacote-unico__lado">{resto}</div>
            </div>
          ) : (
            <>
              {cartoes}
              {resto}
            </>
          );
        })()}
      </Secao>
      <Suspense>
        <SecaoConfigurador origem={origem} segmentoInicial={segmentoConfigurador} />
      </Suspense>
    </Suspense>
  );
}
