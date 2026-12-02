/**
 * Seção PRONTA do configurador: âncora #monte-o-seu-pacote, rótulo, título e
 * texto padrão (planos.md §8 / home.md §10) e o <Configurador>.
 *
 *   <SecaoConfigurador origem="Home" />
 *   <SecaoConfigurador origem="Restaurantes e bares" segmentoInicial="restaurantes-e-bares" />
 *
 * Fica no fundo de cinema (escuro): o painel do configurador é de vidro.
 */
import { Secao } from "@/components/marca/Secao";
import { Ganho, TituloCena } from "@/components/marca/pecas";
import { Configurador, type PropsConfigurador } from "./Configurador";
import { DADOS_DO_CONFIGURADOR as D } from "./regra";

export function SecaoConfigurador({
  origem,
  segmentoInicial,
  linhaFina = "Leva menos de 1 minuto. No fim, a nossa equipe recebe as respostas e monta a proposta.",
  fundo = "cinema",
}: PropsConfigurador & {
  /** texto abaixo do título (padrão: "Leva menos de 1 minuto…") */
  linhaFina?: string;
  fundo?: "cinema" | "base" | "papel";
}) {
  const idTitulo = `t-${D.ancora}`;
  return (
    <Secao id={D.ancora} nome={D.ancora} fundo={fundo} opcoesCinema={{ grade: true, suave: true }} rotuladaPor={idTitulo}>
      <div className="gt-secao__cabeca">
        <TituloCena id={idTitulo} rotulo="Monte o seu pacote" linhaFina={linhaFina}>
          Responda 4 perguntas e veja <Ganho>o seu pacote</Ganho>
        </TituloCena>
      </div>
      <Configurador origem={origem} segmentoInicial={segmentoInicial} />
    </Secao>
  );
}
