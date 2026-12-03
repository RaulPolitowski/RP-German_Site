/**
 * PLANOS (/planos) — planos.md. Os pacotes do jeito que o dono entende, SEM
 * PREÇO: o que vem, para quem é e quanto custa ficar como está. A curiosidade
 * sobre o valor é o motivo da conversa com o comercial.
 *
 * Ordem: abertura → os 5 pacotes → configurador (o momento "uau") → tabela →
 * turbinas → instalado ou na nuvem → investimento → calculadora → perguntas →
 * fecho de dois públicos. Pacotes: pacotes.json + planos.json; regra do
 * configurador: configurador.json.
 */
import "./planos.css";
import { CabecaDePagina } from "@/components/blocos/CabecaDePagina";
import { Fecho } from "@/components/blocos/Fecho";
import { BotaoDeVideo } from "@/components/comercial/BotaoDeVideo";
import { Calculadora } from "@/components/comercial/Calculadora";
import { Sanfona, type ItemDaSanfona } from "@/components/comercial/Sanfona";
import { SecaoConfigurador } from "@/components/comercial/SecaoConfigurador";
import { Botao } from "@/components/marca/Botao";
import { BotaoComercial } from "@/components/marca/BotaoComercial";
import { Icone, type NomeIcone } from "@/components/marca/Icone";
import { LogoParceiro, type IdDoParceiro } from "@/components/marca/LogoParceiro";
import { Secao } from "@/components/marca/Secao";
import { CartaoVidro, Chip, Ganho, TituloCena } from "@/components/marca/pecas";
import { JsonLd } from "@/components/seo/JsonLd";
import planos from "@/dados/planos.json";
import { linkComercial } from "@/lib/comercial";
import { cx } from "@/lib/cx";
import { pacotes, rota, videoPorId } from "@/lib/dados";
import { perguntasFrequentes } from "@/lib/jsonld";
import { metadadosDaRota } from "@/lib/seo";

const CAMINHO = "/planos";
export const metadata = metadadosDaRota(CAMINHO, {
  titulo: "Planos do sistema German Tech: o pacote certo",
  tituloAbsoluto: true,
  descricao:
    "Emissor, Básico, Completo, Premium e Gourmet: veja o que vem em cada pacote e monte o seu em 4 perguntas. Proposta pelo WhatsApp, sem compromisso.",
});

type ExtraDoPacote = { ganho: string; video: { id: string; inicio: number } };
const EXTRAS = planos.pacotes as Record<string, ExtraDoPacote>;

const INVESTIMENTO: Array<{ icone: NomeIcone; titulo: string; texto: string }> = [
  { icone: "check", titulo: "Você paga pelo que usa.", texto: "O valor depende do pacote, das turbinas e do tamanho do seu negócio." },
  { icone: "nota", titulo: "Proposta por escrito, antes de decidir.", texto: "O comercial explica tudo antes: o que se paga na entrada e por mês." },
  { icone: "usuario", titulo: "Treinamento gratuito.", texto: "Na largada e a cada função nova que você ativar." },
  { icone: "seta-cima", titulo: "Cresce com você.", texto: "Ative uma turbina ou mude de pacote sem trocar de sistema e sem perder nada." },
];

const PERGUNTAS: ItemDaSanfona[] = [
  { pergunta: "Quanto custa?", resposta: "Depende do pacote, das turbinas e do tamanho do seu negócio. A nossa equipe monta a proposta e manda pelo WhatsApp, sem compromisso." },
  { pergunta: "Por que não tem preço no site?", resposta: "Porque o pacote da pizzaria não é o da loja de roupas. Um preço só na tela seria caro para um e incompleto para outro." },
  { pergunta: "Tem custo para começar?", resposta: "O comercial explica tudo antes: o que se paga na entrada e por mês, por escrito." },
  { pergunta: "O treinamento é pago?", resposta: "Não. O treinamento é gratuito, na rotina real da sua equipe, e de novo a cada função que você ativar." },
  { pergunta: "Posso começar pequeno e crescer?", resposta: "Pode. Comece com o que precisa hoje e ative o resto quando crescer, sem trocar de sistema." },
  { pergunta: "Vocês trazem os dados do meu sistema antigo?", resposta: "Sim. A nossa equipe traz os seus produtos e clientes." },
  { pergunta: "O que eu preciso para começar?", resposta: "CNPJ e, para emitir nota, o certificado digital (o A1 é o mais prático; o A3 também funciona). Empresa abrindo? Já dá para montar os cadastros." },
  { pergunta: "E se eu tiver mais de uma loja?", resposta: "Tem pacote para quem já tem várias lojas. Conte na proposta quantas são." },
  { pergunta: "Quem cuida da cópia de segurança?", resposta: "O sistema faz a cópia automática para a nuvem da sua empresa. A guarda dos dados é sua, e a nossa equipe ajuda a configurar." },
  { pergunta: "Tem aplicativo?", resposta: "Tem. O German Tech Mobile está no Android e no iPhone e funciona com o German Tech em nuvem. No Gourmet, a comanda eletrônica também é app." },
];

const NOME_DA_COLUNA = Object.fromEntries(pacotes.map((p) => [p.id, p.nome]));

/** logos oficiais das integrações (src/dados/logos-parceiros.json), onde a função é a de um parceiro */
const LOGOS_DA_TURBINA: Record<string, IdDoParceiro[]> = {
  ifood: ["ifood"],
  marketplaces: ["mercado-livre", "shopee", "tiktok-shop"],
  tef: ["stone"],
};
const LOGOS_DA_LINHA: Record<string, IdDoParceiro[]> = {
  "Automação de WhatsApp": ["whatsapp-icone"],
  "Cardápio digital e iFood": ["ifood"],
  "Maquininha integrada (TEF)": ["stone"],
  Marketplaces: ["mercado-livre", "shopee", "tiktok-shop"],
};

function Celula({ valor }: { valor: string }) {
  if (valor === "sim")
    return (
      <span className="gt-planos__sim">
        <Icone nome="check" />
        <span className="sr-only">{planos.comparativo.legenda.sim}</span>
      </span>
    );
  if (valor === "nao")
    return (
      <span className="gt-planos__nao">
        <span aria-hidden="true">—</span>
        <span className="sr-only">{planos.comparativo.legenda.nao}</span>
      </span>
    );
  if (valor === "turbina") return <span className="gt-planos__selo-turbina">Turbina</span>;
  if (valor === "fale") return <span className="gt-planos__fale">Fale com a gente</span>;
  return <span className="gt-planos__texto-celula">{valor}</span>;
}

export default function Planos() {
  const r = rota(CAMINHO);
  return (
    <>
      <JsonLd dados={perguntasFrequentes(PERGUNTAS)} />

      {/* 1. ABERTURA */}
      <CabecaDePagina
        trilha={[{ nome: r.nome, caminho: CAMINHO }]}
        rotulo="Planos"
        titulo={
          <>
            Planos do German Tech: o pacote certo <Ganho>para o seu negócio</Ganho>
          </>
        }
        linhaFina={
          <>
            <strong className="gt-planos__pergunta-abertura">Quanto custa um sistema que faz tudo isso?</strong> Depende do seu negócio. Por isso a
            proposta é sob medida, e não um número igual para todos.
          </>
        }
        acoes={
          <>
            <Botao href="#monte-o-seu-pacote" tamanho="grande" iconeFim="seta">
              Monte o seu pacote
            </Botao>
            <Botao href="/demonstracao" variante="secundario" tamanho="grande">
              Solicite sua demonstração
            </Botao>
          </>
        }
      >
        <div className="gt-planos__abertura-pe">
          <p className="gt-planos__abertura-texto">Tem pacote para quem está começando e para quem já tem várias lojas. Você paga pelo que usa.</p>
          <ul className="gt-planos__fila" aria-label="Os cinco pacotes">
            {pacotes.map((p, i) => (
              <li key={p.id} style={{ ["--i" as string]: i }}>
                <Chip numero={i + 1} href={`#pacote-${p.id}`} className={cx(p.id === "gourmet" && "gt-chip--gourmet")}>
                  {p.nome}
                </Chip>
              </li>
            ))}
          </ul>
        </div>
      </CabecaDePagina>

      {/* 2. OS PACOTES */}
      <Secao nome="pacotes" tema="claro" fundo="papel" largura="larga" rotuladaPor="t-pacotes">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-pacotes" rotulo="Pacotes" linhaFina="Comece com o que precisa hoje e ative o resto quando crescer, sem trocar de sistema.">
            Cinco pacotes. <Ganho>Um é o seu.</Ganho>
          </TituloCena>
        </div>
        <div className="gt-planos__trilho" role="region" aria-label="Os cinco pacotes, lado a lado" tabIndex={0}>
          <ul className="gt-planos__pacotes">
            {pacotes.map((p, i) => {
              const extra = EXTRAS[p.id];
              const v = videoPorId(extra.video.id);
              const gourmet = p.id === "gourmet";
              return (
                <li key={p.id} id={`pacote-${p.id}`}>
                  <CartaoVidro como="article" className={cx("gt-planos__pacote", gourmet && "gt-planos__pacote--gourmet")} aria-labelledby={`nome-${p.id}`}>
                    <h3 id={`nome-${p.id}`} className="gt-planos__pacote-nome">
                      <Chip numero={i + 1} className={cx(gourmet && "gt-chip--gourmet")}>
                        {p.nome}
                      </Chip>
                    </h3>
                    <p className="gt-planos__para-quem">{p.paraQuem}</p>
                    <ul className="gt-planos__itens">
                      {p.itens.map((it) => (
                        <li key={it}>
                          <Icone nome="check" />
                          {it}
                        </li>
                      ))}
                    </ul>
                    <p className="gt-planos__ganho">
                      <Icone nome="seta-cima" />
                      {extra.ganho}
                    </p>
                    <div className="gt-planos__pacote-acoes">
                      <BotaoComercial
                        origem={`Planos · Pacote ${p.nome}`}
                        assunto={`Quero saber mais sobre o pacote ${p.nome}.`}
                        tamanho="pequeno"
                        bloco
                      >
                        Quero este pacote
                      </BotaoComercial>
                      <BotaoDeVideo id={v.id} titulo={v.titulo} duracao={v.duracao} inicio={extra.video.inicio} className="gt-botao--bloco" />
                    </div>
                  </CartaoVidro>
                </li>
              );
            })}
          </ul>
        </div>
        <p className="gt-planos__sem-valor">
          <Icone nome="nota" />
          Sem valor na tela, sem surpresa depois: a proposta chega por escrito no seu WhatsApp.
        </p>
      </Secao>

      {/* 3. CONFIGURADOR (o mesmo da home e das páginas de negócio) */}
      <SecaoConfigurador origem="Planos" />

      {/* 4. TABELA */}
      <Secao nome="compare" tema="claro" rotuladaPor="t-compare">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-compare" rotulo="Compare">
            O que vem em cada pacote
          </TituloCena>
          <ul className="gt-planos__legenda" aria-label="Como ler a tabela">
            <li>
              <span className="gt-planos__sim" aria-hidden="true">
                <Icone nome="check" />
              </span>
              vem no pacote
            </li>
            <li>
              <span className="gt-planos__selo-turbina" aria-hidden="true">
                Turbina
              </span>
              soma ao pacote quando você quiser
            </li>
            <li>
              <span className="gt-planos__nao" aria-hidden="true">
                —
              </span>
              não vem
            </li>
          </ul>
        </div>
        <p className="gt-planos__deslize" aria-hidden="true">
          Deslize a tabela para o lado e veja todos os pacotes
          <Icone nome="seta" />
        </p>
        <div className="gt-planos__tabela-rolagem" role="region" aria-labelledby="t-compare" tabIndex={0}>
          <table className="gt-planos__tabela">
            <caption className="sr-only">O que vem em cada pacote do German Tech, sem valores</caption>
            <thead>
              <tr>
                <th scope="col">Função</th>
                {planos.comparativo.colunas.map((c) => (
                  <th scope="col" key={c} className={cx(c === "gourmet" && "gt-planos__col-gourmet")}>
                    {NOME_DA_COLUNA[c]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {planos.comparativo.linhas.map((l) => (
                <tr key={l.funcao}>
                  <th scope="row">
                    {l.funcao}
                    {LOGOS_DA_LINHA[l.funcao] && (
                      <span className="gt-planos__marcas">
                        {LOGOS_DA_LINHA[l.funcao].map((id) => (
                          <LogoParceiro key={id} id={id} tamanho="mini" decorativa={id === "whatsapp-icone" || id === "ifood"} />
                        ))}
                      </span>
                    )}
                  </th>
                  {l.valores.map((v, i) => (
                    <td key={i}>
                      <Celula valor={v} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="gt-planos__nota">{planos.comparativo.nota}</p>
        <p className="gt-planos__nota">As marcas citadas pertencem aos seus donos e aparecem só para mostrar com o que o German Tech se integra.</p>
      </Secao>

      {/* 5. TURBINAS */}
      <Secao nome="turbinas" rotuladaPor="t-turbinas">
        <div className="gt-secao__cabeca">
          <p className="gt-planos__pergunta">Já vende no iFood, no Mercado Livre ou na maquininha?</p>
          <TituloCena
            id="t-turbinas"
            rotulo="Turbinas"
            linhaFina="Você liga quando precisar. Tudo entra no mesmo caixa, no mesmo estoque e no mesmo financeiro."
          >
            Turbinas que <Ganho>se somam</Ganho> ao seu pacote
          </TituloCena>
        </div>
        <ul className="gt-planos__turbinas">
          {planos.turbinas.map((t, i) => {
            const v = videoPorId(t.video.id);
            const marcas = LOGOS_DA_TURBINA[t.id];
            return (
              <li key={t.id} data-revelar data-revelar-atraso={String(Math.min(i + 1, 6))}>
                <CartaoVidro className="gt-planos__turbina">
                  {marcas ? (
                    <span className="gt-planos__marcas gt-planos__marcas--turbina">
                      {marcas.map((id) => (
                        <LogoParceiro key={id} id={id} tamanho={marcas.length > 1 ? "trio" : "media"} decorativa={t.nome.includes("iFood") && id === "ifood"} />
                      ))}
                    </span>
                  ) : (
                    <span className="gt-planos__turbina-icone" aria-hidden="true">
                      <Icone nome={t.icone as NomeIcone} />
                    </span>
                  )}
                  <h3>{t.nome}</h3>
                  <p className="gt-planos__turbina-texto">{t.texto}</p>
                  {t.minimo && (
                    <p className="gt-planos__minimo">
                      <span className="gt-rotulo">Pede no mínimo</span> {t.minimo}
                    </p>
                  )}
                  <BotaoDeVideo id={v.id} titulo={v.titulo} duracao={v.duracao} inicio={t.video.inicio} />
                </CartaoVidro>
              </li>
            );
          })}
        </ul>
        <div className="gt-acoes gt-planos__acoes-centro">
          <BotaoComercial origem="Planos · Turbinas" assunto="Quero turbinar o meu pacote." tamanho="grande">
            Quero turbinar o meu pacote
          </BotaoComercial>
        </div>
      </Secao>

      {/* 6. INSTALADO OU NA NUVEM */}
      <Secao nome="instalado-ou-na-nuvem" fundo="papel" rotuladaPor="t-nuvem">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-nuvem" rotulo="Como você prefere">
            No computador ou na nuvem. <Ganho>Você escolhe.</Ganho>
          </TituloCena>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <CartaoVidro className="gt-planos__jeito" data-revelar>
            <span className="gt-planos__jeito-icone" aria-hidden="true">
              <Icone nome="computador" />
            </span>
            <h3>German Tech instalado (Windows)</h3>
            <p>Roda no computador da loja, com balança e impressora ligadas. A cópia de segurança vai automática para a nuvem da sua empresa.</p>
          </CartaoVidro>
          <CartaoVidro className="gt-planos__jeito" data-revelar data-revelar-atraso="1">
            <span className="gt-planos__jeito-icone" aria-hidden="true">
              <Icone nome="nuvem" />
            </span>
            <h3>German Tech Web (na nuvem)</h3>
            <p>Abre no navegador, de onde você estiver. Funciona com o app German Tech Mobile no celular.</p>
          </CartaoVidro>
        </div>
        <p className="gt-planos__linha-final">
          Não sabe qual combina com você? A gente ajuda a escolher na{" "}
          <a className="gt-link" href="/demonstracao">
            demonstração
          </a>
          .
        </p>
      </Secao>

      {/* 7. COMO FUNCIONA O INVESTIMENTO */}
      <Secao nome="como-funciona-o-investimento" tema="claro" fundo="papel" rotuladaPor="t-invest">
        <div className="gt-planos__invest">
          <div className="gt-secao__cabeca">
            <TituloCena id="t-invest" rotulo="Investimento" linhaFina="Sem número na tela, e sem surpresa depois. É assim:">
              Como funciona o investimento
            </TituloCena>
            <div className="gt-acoes" style={{ marginTop: 28 }}>
              <Botao href="#monte-o-seu-pacote" tamanho="grande" iconeFim="seta">
                Quero a proposta do meu pacote
              </Botao>
            </div>
          </div>
          <ol className="gt-planos__invest-lista">
            {INVESTIMENTO.map((it, i) => (
              <li key={it.titulo} data-revelar data-revelar-atraso={String(i + 1)}>
                <span className="gt-planos__invest-icone" aria-hidden="true">
                  <Icone nome={it.icone} />
                </span>
                <p>
                  <strong>{it.titulo}</strong> {it.texto}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Secao>

      {/* 8. CALCULADORA */}
      <Secao nome="quanto-voce-perde-hoje" id="quanto-voce-perde-hoje" rotuladaPor="t-calc">
        <div className="gt-secao__cabeca">
          <p className="gt-planos__pergunta">Quanto custa um caixa que não fecha? Uma hora por dia digitando pedido?</p>
          <TituloCena id="t-calc" rotulo="Faça a conta" linhaFina="Coloque os seus números. A conta é sua: não é promessa de economia.">
            Quanto você perde hoje
          </TituloCena>
        </div>
        <Calculadora origem="Planos" />
      </Secao>

      {/* 9. PERGUNTAS */}
      <Secao nome="perguntas" tema="claro" fundo="papel" rotuladaPor="t-perguntas">
        <div className="gt-planos__perguntas">
          <div className="gt-secao__cabeca">
            <TituloCena id="t-perguntas" rotulo="Perguntas">
              O que todo dono pergunta antes
            </TituloCena>
            <p className="gt-planos__perguntas-apoio">
              Ficou alguma dúvida?{" "}
              <a
                className="gt-link"
                href={linkComercial("Planos · Perguntas", "Tenho uma dúvida sobre os pacotes.")}
                target="_blank"
                rel="noopener"
                data-contato="comercial"
                data-origem="Planos · Perguntas"
              >
                Chame o comercial no WhatsApp<span className="sr-only"> (abre em nova aba)</span>
              </a>
              : a mensagem já vai dizendo que você veio do site.
            </p>
          </div>
          <Sanfona itens={PERGUNTAS} />
        </div>
      </Secao>

      {/* 10. FECHO */}
      <Fecho publico="dois" origem="Planos · Fecho" />
    </>
  );
}
