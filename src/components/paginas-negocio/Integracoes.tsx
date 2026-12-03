/**
 * Peças da página de Integrações: o hub (a logo no meio, os grupos ligados nela)
 * e o cartão de cada integração. A LISTA sai do integracoes.json (só o que está
 * em produção e com publicar: true): integração despublicada some sozinha.
 * Logo de parceiro: a OFICIAL, numa placa branca (LogoParceiro), só para indicar
 * com o que o sistema se integra; nada de parceiro animando ou endossando.
 */
import type { CSSProperties, ReactNode } from "react";
import { Logo } from "@/components/marca/Logo";
import { LogoParceiro, PlacaDaCasa, type IdDoParceiro } from "@/components/marca/LogoParceiro";
import type { NomeIcone } from "@/components/marca/Icone";
import { CartaoVidro, Rotulo } from "@/components/marca/pecas";
import type { Integracao } from "@/lib/dados";
import { cx } from "@/lib/cx";
import logos from "@/dados/logos-parceiros.json";
import { IconeNegocio, type NomeIconeNegocio } from "./IconeNegocio";
import { Tela } from "./Imagem";
import type { NomeTela } from "./midia";
import { BotaoVideo, type RefVideo } from "./Video";

/** item do hub: o nome; com logo, a logo oficial (e o texto só quando ele diz mais que a marca) */
export type ItemDoHub = { texto: string; logo?: IdDoParceiro; soLogo?: boolean; casa?: NomeIcone };
export type GrupoDoHub = { nome: string; itens: ItemDoHub[] };

/** banco (como está no integracoes.json) → logo oficial */
const LOGO_DO_BANCO: Record<string, IdDoParceiro> = {
  "Banco do Brasil": "banco-do-brasil",
  "Banco do Nordeste": "banco-do-nordeste",
  Santander: "santander",
  Banrisul: "banrisul",
  Caixa: "caixa",
  "Itaú": "itau",
  Sicredi: "sicredi",
  Sicoob: "sicoob",
  Bradesco: "bradesco",
  Safra: "safra",
  Cresol: "cresol",
};

export function Hub({ esquerda, direita, legenda }: { esquerda: GrupoDoHub[]; direita: GrupoDoHub[]; legenda: ReactNode }) {
  const grupo = (g: GrupoDoHub, i: number) => (
    <li key={g.nome} className="pn-hub__grupo" style={{ "--i": i } as CSSProperties}>
      <Rotulo como="p">{g.nome}</Rotulo>
      <ul>
        {g.itens.map((it) =>
          it.casa ? (
            <li key={it.texto} className="pn-hub__marca">
              <PlacaDaCasa icone={it.casa} texto={it.texto} />
            </li>
          ) : it.logo && it.soLogo ? (
            <li key={it.texto} className="pn-hub__marca">
              <LogoParceiro id={it.logo} tamanho="pequena" />
            </li>
          ) : (
            <li key={it.texto} className={it.logo ? "pn-hub__com-marca" : undefined}>
              {it.texto}
              {it.logo && <LogoParceiro id={it.logo} tamanho="pequena" />}
            </li>
          ),
        )}
      </ul>
    </li>
  );
  return (
    <div className="pn-hub">
      <CartaoVidro className="pn-hub__nucleo">
        <Logo largura={220} titulo="German Tech" />
        <p>{legenda}</p>
      </CartaoVidro>
      <ul className="pn-hub__grupos pn-hub__grupos--esq">{esquerda.map((g, i) => grupo(g, i))}</ul>
      <ul className="pn-hub__grupos pn-hub__grupos--dir">{direita.map((g, i) => grupo(g, i + esquerda.length))}</ul>
    </div>
  );
}

export type DadosDoCartao = {
  /** o nome que aparece (padrão: o do integracoes.json) */
  nome?: string;
  icone: NomeIconeNegocio;
  texto: ReactNode;
  /** em qual pacote vem (sem preço) */
  pacote?: string;
  video?: RefVideo;
  tela?: NomeTela;
  telaCelular?: boolean;
  /** logos oficiais no topo do cartão, no lugar do ícone */
  logos?: IdDoParceiro[];
  /** lista (ex.: os bancos): com logo oficial quando houver, senão o nome escrito */
  lista?: string[];
  rotuloDaLista?: string;
  /** a tela (celular) ao lado do texto, não embaixo */
  lado?: boolean;
};

function nomeDaMarca(id: IdDoParceiro) {
  return logos.logos[id].nome;
}

export function CartaoDeIntegracao({ integracao, dados, indice }: { integracao?: Integracao; dados: DadosDoCartao; indice: number }) {
  const nome = dados.nome ?? integracao?.nome ?? "";
  return (
    <li data-pn-revelar="" data-pn-atraso={String(Math.min(indice + 1, 6))}>
      <CartaoVidro como="article" className={cx("pn-integracao pn-grupo", dados.lado && "pn-integracao--lado")}>
        <div className="pn-integracao__corpo">
          <div className="pn-grupo__topo">
            {dados.logos ? (
              <span className="pn-integracao__marcas">
                {dados.logos.map((l) => (
                  <LogoParceiro key={l} id={l} decorativa={nome.includes(nomeDaMarca(l))} />
                ))}
              </span>
            ) : (
              <span className="pn-grupo__icone" aria-hidden="true">
                <IconeNegocio nome={dados.icone} />
              </span>
            )}
            <h3>{nome}</h3>
          </div>
          <p>{dados.texto}</p>
          {dados.lista && (
            <div>
              {dados.rotuloDaLista && (
                <Rotulo como="p" className="mb-2">
                  {dados.rotuloDaLista}
                </Rotulo>
              )}
              <ul className="pn-bancos">
                {dados.lista.map((b) =>
                  LOGO_DO_BANCO[b] ? (
                    <li key={b} className="pn-bancos__marca">
                      <LogoParceiro id={LOGO_DO_BANCO[b]} tamanho="pequena" />
                    </li>
                  ) : (
                    <li key={b}>{b}</li>
                  ),
                )}
              </ul>
            </div>
          )}
          {dados.tela && !dados.lado && (
            <div className={cx("pn-grupo__tela", dados.telaCelular && "pn-grupo__tela--celular")}>
              <Tela nome={dados.tela} sizes={dados.telaCelular ? "230px" : "(min-width: 1100px) 360px, (min-width: 768px) 46vw, 92vw"} />
            </div>
          )}
          <div className="pn-integracao__rodape pn-grupo__rodape">
            {dados.pacote && <span className="pn-integracao__pacote">Pacote: {dados.pacote}</span>}
            {dados.video && <BotaoVideo video={dados.video} texto="Ver o capítulo" tamanho="pequeno" />}
          </div>
        </div>
        {dados.tela && dados.lado && (
          <div className="pn-integracao__tela">
            <Tela nome={dados.tela} sizes="(min-width: 640px) 200px, 60vw" />
          </div>
        )}
      </CartaoVidro>
    </li>
  );
}
