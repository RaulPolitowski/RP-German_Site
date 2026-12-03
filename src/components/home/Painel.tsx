import { BotaoComercial } from "@/components/marca/BotaoComercial";
import { CenaPresa } from "@/components/marca/CenaPresa";
import { CamadasDeCinema } from "@/components/marca/FundoCinema";
import { Icone } from "@/components/marca/Icone";
import { Secao } from "@/components/marca/Secao";
import { Ganho } from "@/components/marca/pecas";
import { PAINEL_CARTOES, destinoDeVideo } from "./conteudo";
import { BotaoDeVideo, atributosDeVideo, rotuloDeVideo } from "./LinkDeVideo";
import { PainelCena } from "./PainelCena";
import { TELAS, Tela } from "./Tela";

const PERGUNTAS = ["Quanto você vendeu hoje?", "Quanto sobrou este mês?", "Quem está te devendo?"];
const FASES = ["O dia numa tela só", "O que importa salta na frente", "De onde você estiver"];
const CHIPS = ["No computador e no celular", "Precisa da sua atenção", "Metas da equipe"];

function Cabeca({ comId }: { comId?: boolean }) {
  return (
    <div className="hm-painel__texto">
      <p className="gt-rotulo">Painel do Gestor</p>
      <p className="hm-painel__perguntas">
        {PERGUNTAS.map((p) => (
          <span key={p}>{p}</span>
        ))}
      </p>
      <h2 id={comId ? "t-dia" : undefined} className="gt-titulo gt-titulo--secao">
        O dia da sua empresa <Ganho>numa tela só</Ganho>
      </h2>
      <p className="hm-painel__linha">Abriu o sistema, o painel já mostra o que importa. E o que precisa da sua atenção vem até você.</p>
    </div>
  );
}

/** Versão parada (menos movimento e celular): tela e celular lado a lado, cartões embaixo. */
function Estatico() {
  return (
    <div className="hm-painel__estatico gt-cinema" data-tema="escuro">
      <CamadasDeCinema grade={false} />
      <div className="gt-conteudo">
        <Cabeca />
        <div className="hm-painel__lado-a-lado">
          <figure className="hm-painel__janela-estatica">
            <Tela
              tela={TELAS.painel}
              alt="Tela do Painel do Gestor do German Tech mostrando as vendas de hoje, o mês até agora e o que precisa da sua atenção, com dados de demonstração"
              sizes="(min-width: 900px) 760px, 92vw"
            />
          </figure>
          <figure className="hm-painel__celular-estatico">
            <Tela tela={TELAS.painelCelular} alt="O Painel do Gestor no celular, com as vendas de hoje, o mês contra a meta e o resultado do mês, com dados de demonstração" sizes="200px" />
          </figure>
        </div>
        <ul className="hm-painel__cartoes-estaticos">
          {PAINEL_CARTOES.map((c) => (
            <li key={c.rotulo} className="gt-cartao-claro">
              <span className="gt-cartao-claro__rotulo">
                <Icone nome={c.icone} />
                {c.rotulo}
              </span>
              <strong className="hm-pilha__valor">{c.valor}</strong>
              <span className="hm-pilha__nota">{c.nota}</span>
            </li>
          ))}
        </ul>
        <p className="hm-painel__legenda">Exemplo com dados de demonstração.</p>
      </div>
    </div>
  );
}

/**
 * 7. O DIA DA LOJA NUMA TELA SÓ — 2ª (e última) cena presa da página: as telas
 * reais do Painel em perspectiva (protótipo 04). Depois da cena, os chips, a
 * curiosidade e os botões, fora do palco (não cabem numa tela de 768 px).
 */
export function Painel() {
  const painel = destinoDeVideo("I4QLknfe_yY", 0);
  const curiosidade = destinoDeVideo("I4QLknfe_yY", 34);
  const { href, ...dados } = atributosDeVideo(curiosidade);
  return (
    <div data-secao="o-dia-da-loja" className="hm-painel">
      <CenaPresa atos={["Painel", "Números", "Celular"]} telas={3} rotulo="O dia da sua empresa numa tela só" estatico={<Estatico />}>
        <div className="hm-painel__palco gt-cinema" data-tema="escuro">
          <CamadasDeCinema grade colchetes />
          <div className="hm-painel__grade">
            <div>
              <Cabeca comId />
              <ol className="hm-painel__fases" aria-hidden="true">
                {FASES.map((f, i) => (
                  <li key={f} data-fase={i}>
                    <span className="gt-chip gt-chip--pequeno">
                      <span className="gt-chip__num">{i + 1}</span>
                      {["Painel", "Números", "Celular"][i]}
                    </span>
                    <span className="hm-painel__fase-texto">{f}</span>
                  </li>
                ))}
              </ol>
            </div>
            <PainelCena cartoes={PAINEL_CARTOES} />
          </div>
        </div>
      </CenaPresa>

      <Secao nome="o-dia-da-loja-acoes" espaco="compacta" className="hm-painel__depois" rotuladaPor="t-dia-mais">
        <h2 id="t-dia-mais" className="sr-only">
          Mais sobre o Painel do Gestor
        </h2>
        <div className="hm-painel__depois-grade">
          <div className="hm-painel__depois-esq" data-revelar>
            <ul className="hm-painel__chips" aria-label="O que o painel mostra">
              {CHIPS.map((c) => (
                <li key={c} className="gt-chip gt-chip--pequeno gt-chip--apagado gt-chip--sem-icone">
                  {c}
                </li>
              ))}
            </ul>
            <div className="gt-acoes">
              <BotaoDeVideo destino={painel} texto="Ver o painel funcionando" tamanho="grande" variante="secundario" />
              <BotaoComercial origem="Home · Painel do Gestor" assunto="Quero o Painel do Gestor no meu negócio." tamanho="grande">
                Quero esse painel no meu negócio
              </BotaoComercial>
            </div>
          </div>
          <aside className="hm-curiosidade gt-vidro" data-tema="escuro" data-revelar data-revelar-atraso="2" aria-label="Curiosidade">
            <span className="gt-rotulo">Curiosidade</span>
            <p>
              Tem uma lista no painel que quase nenhum dono olha. Ela mostra <strong>dinheiro parado na prateleira</strong>.
            </p>
            <a href={href} {...dados} className="hm-link-seta" aria-label={rotuloDeVideo(curiosidade, "Ver em 1 minuto")}>
              <Icone nome="play" />
              Ver em 1 minuto
            </a>
          </aside>
        </div>
      </Secao>
    </div>
  );
}
