import { Botao } from "@/components/marca/Botao";
import { CenaPresa } from "@/components/marca/CenaPresa";
import { CamadasDeCinema } from "@/components/marca/FundoCinema";
import { Icone } from "@/components/marca/Icone";
import { Secao } from "@/components/marca/Secao";
import { CartaoDor, SeloGanho } from "@/components/marca/pecas";
import { DOR_PRINCIPAL as D, DORES_MENORES } from "./conteudo";
import { BotaoDeVideo } from "./LinkDeVideo";
import { TELAS, Tela } from "./Tela";

/** Resumo do fechamento (ilustração no estilo do vídeo, com dados de demonstração). */
const RESUMO = [
  { forma: "Dinheiro", valor: "850,00" },
  { forma: "Pix", valor: "1.239,00" },
  { forma: "Cartão", valor: "2.021,00" },
  { forma: "Crediário", valor: "120,00" },
];
const TOTAL = "4.230,00";

function ResumoDoCaixa() {
  return (
    <div className="hm-resumo" role="group" aria-label="Exemplo de resumo do fechamento de caixa">
      <span className="gt-rotulo hm-resumo__rotulo">Fechamento do caixa</span>
      <dl>
        {RESUMO.map((r) => (
          <div key={r.forma}>
            <dt>{r.forma}</dt>
            <dd>{r.valor}</dd>
          </div>
        ))}
        <div className="hm-resumo__total">
          <dt>Total do dia</dt>
          <dd>R$ {TOTAL}</dd>
        </div>
      </dl>
      <p className="hm-resumo__ok">
        <Icone nome="check" />
        Confere com a gaveta
      </p>
    </div>
  );
}

/** O "antes": o caderno de papel em que a conta não fecha (ilustração, sem números). */
function Caderno() {
  return (
    <div className="hm-caderno" aria-hidden="true">
      <span className="hm-caderno__titulo">Caixa de hoje</span>
      <ul>
        <li>
          <span>Dinheiro</span>
          <i className="hm-caderno__rabisco" />
        </li>
        <li>
          <span>Pix</span>
          <i className="hm-caderno__rabisco hm-caderno__rabisco--riscado" />
        </li>
        <li>
          <span>Cartão</span>
          <i className="hm-caderno__rabisco" />
        </li>
        <li>
          <span>Fiado</span>
          <b>?</b>
        </li>
      </ul>
      <p className="hm-caderno__total">
        <span>Gaveta</span>
        <b>não bate</b>
      </p>
    </div>
  );
}

function Prova() {
  return (
    <figure className="hm-dor__prova">
      <div className="hm-dor__moldura gt-vidro" data-tema="escuro">
        <div className="hm-dor__moldura-topo">
          <span className="gt-rotulo">Tela real</span>
          <span className="gt-chip gt-chip--pequeno">
            <Icone nome="caixa" />
            Caixa e financeiro
          </span>
        </div>
        <Tela
          tela={TELAS.financeiro}
          alt="Tela do German Tech mostrando o que entra e o que sai no dia e o fluxo de caixa do mês, com dados de demonstração"
          sizes="(min-width: 1100px) 520px, (min-width: 900px) 44vw, 92vw"
          className="hm-dor__tela"
        />
      </div>
      <ResumoDoCaixa />
      <figcaption className="hm-dor__legenda">Exemplo com dados de demonstração.</figcaption>
    </figure>
  );
}

function AntesAgora() {
  return (
    <dl className="hm-antes-agora">
      <div>
        <dt>Antes</dt>
        <dd>{D.antes.charAt(0).toUpperCase() + D.antes.slice(1)}</dd>
      </div>
      <div>
        <dt>Agora</dt>
        <dd>{D.agora.charAt(0).toUpperCase() + D.agora.slice(1)}</dd>
      </div>
    </dl>
  );
}

/** A versão parada (menos movimento e celular): os três atos em sequência, no estado final. */
function Estatico() {
  return (
    <div className="hm-dor__estatico gt-cinema" data-tema="escuro">
      <CamadasDeCinema grade={false} />
      <div className="gt-conteudo hm-dor__estatico-grade">
        <div className="hm-dor__estatico-texto">
          <p className="gt-rotulo">Dor → solução</p>
          <h2 className="sr-only">A dor vira solução</h2>
          <CartaoDor className="hm-dor__dor-estatica">{D.dor}</CartaoDor>
          <p className="hm-dor__texto">{D.dorTexto}</p>
          <div className="hm-dor__solucao-estatica">
            <p className="hm-dor__solucao-titulo">Cada venda no caixa certo</p>
            <p className="hm-dor__texto">{D.solucao}</p>
          </div>
          <SeloGanho>{D.ganho}</SeloGanho>
          <AntesAgora />
        </div>
        <Prova />
      </div>
    </div>
  );
}

/**
 * 5. A DOR VIRA SOLUÇÃO — cena presa à rolagem em 3 atos (protótipo 03, portado;
 * 1ª das 2 cenas presas da página). Tudo em CSS a partir do --progresso e do
 * data-ato que a <CenaPresa> põe no palco: o cartão vermelho entra e treme, a
 * lâmina atravessa e ele vira índigo (a solução), o selo verde estoura e a tela
 * real entra em 3D. Celular e "menos movimento": a versão parada (<Estatico>).
 * Logo abaixo, os 3 cartões menores: CartaoDor que vira SeloGanho ao entrar (uma vez).
 */
export function DorSolucao() {
  return (
    <div data-secao="dor-vira-solucao" className="hm-dor">
      <CenaPresa atos={["Dor", "Virada", "Ganho"]} telas={3} rotulo="A dor vira solução: caixa furado" estatico={<Estatico />}>
        <div className="hm-dor__palco gt-cinema" data-tema="escuro">
          <CamadasDeCinema grade colchetes />
          <div className="hm-dor__luz-dor" aria-hidden="true" />
          <div className="hm-dor__luz-ganho" aria-hidden="true" />
          <div className="hm-dor__grade">
            <div className="hm-dor__cena">
              <p className="gt-rotulo">Dor → solução</p>
              <h2 className="sr-only">A dor vira solução</h2>
              <div className="hm-dor__cartao">
                <span className="hm-dor__face-dor" aria-hidden="true" />
                <span className="hm-dor__face-sol" aria-hidden="true" />
                <span className="hm-dor__lamina" aria-hidden="true" />
                <div className="hm-dor__frases">
                  <p className="hm-dor__frase hm-dor__frase--dor">
                    <Icone nome="alerta" />
                    {D.dor}
                  </p>
                  <p className="hm-dor__frase hm-dor__frase--sol">Cada venda no caixa certo</p>
                </div>
              </div>
              <div className="hm-dor__textos">
                <p className="hm-dor__texto hm-dor__texto--dor">{D.dorTexto}</p>
                <p className="hm-dor__texto hm-dor__texto--sol">{D.solucao}</p>
              </div>
              <div className="hm-dor__ganho">
                <SeloGanho>{D.ganho}</SeloGanho>
                <AntesAgora />
              </div>
            </div>
            <div className="hm-dor__direita">
              <Caderno />
              <Prova />
            </div>
          </div>
        </div>
      </CenaPresa>

      <Secao nome="dor-vira-solucao-cartoes" espaco="compacta" rotuladaPor="t-dores" className="hm-dores">
        <h2 id="t-dores" className="sr-only">
          Outras dores que o German Tech resolve
        </h2>
        <ul className="hm-dores__grade">
          {DORES_MENORES.map((d, i) => (
            <li key={d.dor} className="hm-dores__cartao gt-vidro" data-tema="escuro" data-revelar data-revelar-atraso={String(i + 1)}>
              <p className="sr-only">
                Problema: {d.dor} Solução: {d.ganho}.
              </p>
              <div className="hm-vira" aria-hidden="true">
                <CartaoDor como="span" className="hm-vira__dor">
                  {d.dor}
                </CartaoDor>
                <SeloGanho className="hm-vira__ganho">{d.ganho}</SeloGanho>
              </div>
              <p className="hm-dores__texto">{d.solucao}</p>
              <BotaoDeVideo destino={d.destino} texto="Ver o capítulo" variante="secundario" tamanho="pequeno" />
            </li>
          ))}
        </ul>
        <div className="hm-dores__acao" data-revelar>
          <Botao href="/demonstracao" tamanho="grande" iconeFim="seta">
            Quero ver no meu negócio
          </Botao>
        </div>
      </Secao>
    </div>
  );
}
