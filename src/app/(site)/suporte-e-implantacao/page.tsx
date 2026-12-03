/**
 * SUPORTE E IMPLANTAÇÃO (/suporte-e-implantacao). Texto:
 * C:\temp\site-2027\conteudo\suporte-e-implantacao.md. Derruba a objeção
 * "e depois que eu contratar?": o caminho do contrato ao primeiro dia,
 * treinamento gratuito (nunca "implantação grátis"), suporte até 22h e a
 * equipe própria, com fotos reais.
 * Números: só os aprovados (numeros.json: Desde 2010, +5.000 empresas,
 * +1.500 municípios, suporte até 22h). As estatísticas de atendimento do
 * Instagram NÃO entram (não aprovadas).
 * Padrões seguros (pendencias.md): sem prazo de implantação (7); migração sem
 * dizer custo nem sistemas (18); sem a fidelidade (17); requisitos de computador
 * com a frase genérica (43); seção da reforma tributária fora até a revisão
 * fiscal (45).
 */
import { Fecho } from "@/components/blocos/Fecho";
import { Trilha } from "@/components/blocos/Trilha";
import { Botao } from "@/components/marca/Botao";
import { Odometro } from "@/components/marca/Odometro";
import { Secao } from "@/components/marca/Secao";
import { CartaoClaro, CartaoVidro, Chip, Ganho, Rotulo, SeloGanho } from "@/components/marca/pecas";
import { JsonLd } from "@/components/seo/JsonLd";
import { Foto } from "@/components/paginas-negocio/Imagem";
import { CabecaDeSecao, Corrente, ItensComIcone, Perguntas, Bloco } from "@/components/paginas-negocio/Secoes";
import { BotaoVideo } from "@/components/paginas-negocio/Video";
import { refVideo } from "@/components/paginas-negocio/apoio";
import { numerosPublicados, rota, setor, videoPorId } from "@/lib/dados";
import { linkSetor } from "@/lib/comercial";
import { videoObjeto } from "@/lib/jsonld";
import { RevelarAoRolar } from "@/components/paginas-negocio/Revelar";
import { metadadosDaRota } from "@/lib/seo";

const CAMINHO = "/suporte-e-implantacao";
const ORIGEM = "Suporte e implantação";
const DESCRICAO =
  "A nossa equipe configura a parte fiscal, traz os seus dados do sistema antigo e treina você. Suporte todo dia até as 22h, com gente de verdade.";

export const metadata = metadadosDaRota(CAMINHO, {
  titulo: "Suporte até 22h e implantação com a equipe",
  descricao: DESCRICAO,
  imagem: { url: "/og/suporte-e-implantacao.jpg", width: 1200, height: 630, alt: "Equipe de suporte da German Tech" },
});

const DEMO = "mG36BchA98g";
const PEDIDO_DE_AJUDA = "Sou cliente German Tech e preciso de ajuda.";

/** como cada número aprovado aparece no cartão (o valor e o texto vêm do numeros.json) */
const PROVA: Record<string, { rotulo?: string; prefixo?: string; nota: string }> = {
  "suporte-ate": { rotulo: "Suporte", prefixo: "até ", nota: "Todo dia, inclusive fim de semana e feriado" },
  desde: { rotulo: "No mercado desde", nota: "Sistema e equipe em Toledo (PR)" },
  "empresas-atendidas": { nota: "Empresas atendidas desde 2010" },
  municipios: { nota: "Municípios com clientes German Tech" },
};

/** número aprovado (numeros.json), pelo id */
function numero(id: string) {
  return numerosPublicados.find((n) => n.id === id);
}

function BotaoSuporte({ origem }: { origem: string }) {
  return (
    <Botao
      href={linkSetor("suporte", `${ORIGEM} · ${origem}`, PEDIDO_DE_AJUDA)}
      externo
      variante="secundario"
      icone="whatsapp"
      data-contato="suporte"
      data-origem={`${ORIGEM} · ${origem}`}
    >
      Chamar o suporte
    </Botao>
  );
}

export default function SuporteEImplantacao() {
  const r = rota(CAMINHO);
  const suporte = setor("suporte");
  const horarioSuporte = suporte.horario?.texto ?? "todos os dias até as 22h";
  const provas = ["suporte-ate", "desde", "empresas-atendidas", "municipios"].map(numero).filter((n): n is NonNullable<typeof n> => Boolean(n));

  return (
    <div className="pn-pagina">
      <RevelarAoRolar />
      <JsonLd dados={videoObjeto(videoPorId(DEMO), CAMINHO)} />

      {/* ---------- abertura ---------- */}
      {/* sem <Bloco>: o H1 tem que sair no lugar certo do HTML */}
      <>
        <Secao
          nome="abertura"
          fundo="cinema"
          opcoesCinema={{ grade: true, colchetes: true }}
          espaco="colada"
          rotuladaPor="titulo-pagina"
          className="pn-abertura"
        >
          <div className="pn-abertura__grade">
            <div className="pn-abertura__texto">
              <Trilha itens={[{ nome: r.nome, caminho: CAMINHO }]} />
              <Rotulo>Suporte // implantação</Rotulo>
              <p className="pn-abertura__pergunta">
                O seu suporte some às 18h <strong>e no fim de semana?</strong>
              </p>
              <h1 id="titulo-pagina" className="gt-titulo gt-titulo--pagina">
                Suporte e implantação: você <Ganho>não fica sozinho</Ganho>
              </h1>
              <p className="pn-abertura__apoio">
                A gente configura, traz os seus dados, treina e atende. Todo dia até as 22h, inclusive sábado, domingo e feriado.
              </p>
              <ul className="pn-pacote__itens pn-chips-abertura" aria-label="Por que confiar">
                {provas.map((n, i) => (
                  <li key={n.id} style={{ ["--i" as string]: i }}>
                    <Chip pequeno apagado>
                      {n.texto}
                    </Chip>
                  </li>
                ))}
              </ul>
              <div className="gt-acoes gt-acoes--empilhar">
                <Botao href="/demonstracao" tamanho="grande">
                  Solicite sua demonstração
                </Botao>
              </div>
              <p className="pn-nota" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 12px" }}>
                Já é cliente e precisa de ajuda agora?
                <a
                  className="pn-link"
                  href={linkSetor("suporte", `${ORIGEM} · Topo`, PEDIDO_DE_AJUDA)}
                  target="_blank"
                  rel="noopener"
                  data-contato="suporte"
                  data-origem={`${ORIGEM} · Topo`}
                >
                  Chamar o suporte
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </p>
            </div>
            <figure className="pn-equipe__foto">
              <Foto
                nome="equipe-suporte-2"
                sizes="(min-width: 1360px) 600px, (min-width: 1024px) 46vw, 92vw"
                prioridade
                alt="Equipe de suporte da German Tech na escada da entrada da empresa, em Toledo (PR)"
              />
              <figcaption>Parte da equipe de suporte, em Toledo (PR)</figcaption>
            </figure>
          </div>
        </Secao>
      </>

      {/* ---------- do sim ao primeiro dia ---------- */}
      <Bloco>
        <Secao nome="implantacao" id="implantacao" rotuladaPor="t-implantacao">
          <CabecaDeSecao
            id="t-implantacao"
            rotulo="Do sim ao primeiro dia"
            titulo={
              <>
                Do contrato à primeira venda, <Ganho>com a gente do lado</Ganho>
              </>
            }
            texto="Você não troca de sistema sozinho. Este é o caminho, passo a passo."
          />
          <Corrente
            rotulo="O caminho da implantação"
            etapas={[
              { titulo: "A gente entende o seu negócio", texto: "Como você vende, quantos caixas, que notas emite." },
              { titulo: "Configuração fiscal", texto: "Especialistas da nossa equipe deixam a parte fiscal pronta para a sua empresa." },
              { titulo: "Seus dados do sistema antigo", texto: "A nossa equipe traz os seus produtos e clientes. Você não começa do zero." },
              { titulo: "Treinamento gratuito", texto: "Na rotina real da sua equipe, no seu computador." },
              { titulo: "Primeira venda e acompanhamento", texto: "O suporte acompanha os primeiros dias de perto." },
            ]}
          />
          <p className="pn-pacote__final">Empresa abrindo? Já dá para montar os cadastros antes do CNPJ ficar ativo.</p>
        </Secao>
      </Bloco>

      {/* ---------- o que você precisa ter ---------- */}
      <Bloco>
        <Secao nome="para-comecar" id="para-comecar" tema="claro" fundo="papel" rotuladaPor="t-comecar">
          <div className="pn-equipe">
            <CabecaDeSecao
              id="t-comecar"
              rotulo="Para começar"
              titulo={
                <>
                  Pouca coisa <Ganho>para começar</Ganho>
                </>
              }
              texto="O resto fica com a gente: configuração, dados e treinamento."
            />
            <ItensComIcone
              itens={[
                {
                  icone: "loja",
                  texto: (
                    <>
                      <strong>CNPJ.</strong> Se a empresa está abrindo, os cadastros já podem ser montados.
                    </>
                  ),
                },
                {
                  icone: "certificado",
                  texto: (
                    <>
                      <strong>Certificado digital</strong> para emitir nota. O A1 é o mais prático; o A3 também funciona.
                    </>
                  ),
                },
                {
                  icone: "computador",
                  texto: (
                    <>
                      <strong>Computador com Windows</strong> para a versão instalada, ou só o navegador para a versão em nuvem.
                    </>
                  ),
                },
                {
                  icone: "dados",
                  texto: (
                    <>
                      <strong>Os dados do seu sistema antigo</strong>, se tiver. A gente cuida do resto.
                    </>
                  ),
                },
              ]}
            />
          </div>
        </Secao>
      </Bloco>

      {/* ---------- treinamento ---------- */}
      <Bloco>
        <Secao nome="treinamento" id="treinamento" fundo="cinema" opcoesCinema={{ suave: true }} rotuladaPor="t-treinamento">
          <div className="pn-equipe">
            <div>
              <CabecaDeSecao
                id="t-treinamento"
                rotulo="Treinamento"
                titulo={
                  <>
                    O treinamento <Ganho>é gratuito</Ganho>
                  </>
                }
                texto={
                  <div>
                    <p className="pn-texto">Na largada e a cada função nova que você ativar.</p>
                    <p className="pn-texto">Com quem conhece o sistema por dentro, na rotina real da sua equipe.</p>
                  </div>
                }
              />
              <SeloGanho>Equipe que sabe usar</SeloGanho>
            </div>
            <CartaoVidro className="pn-grupo" rotulo="Para quem">
              <ul className="pn-lista">
                {["Para você", "Para quem fica no caixa", "Para quem está na rua", "Para quem entrou depois"].map((t) => (
                  <li key={t} style={{ fontSize: "1.0625rem" }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m5 12.5 4.5 4.5L19 7.5" />
                    </svg>
                    {t}
                  </li>
                ))}
              </ul>
              <p style={{ margin: "6px 0 0", color: "var(--lavanda-suave)", fontWeight: 600 }}>
                E vídeos curtos de cada função, para rever quando quiser:{" "}
                <a className="pn-link" href="/videos" style={{ minHeight: 0, display: "inline" }}>
                  ver os vídeos
                </a>
                .
              </p>
            </CartaoVidro>
          </div>
        </Secao>
      </Bloco>

      {/* ---------- o suporte ---------- */}
      <Bloco>
        <Secao nome="suporte" id="suporte" rotuladaPor="t-suporte">
          <CabecaDeSecao
            id="t-suporte"
            rotulo="Suporte"
            titulo={
              <>
                Gente de verdade, <Ganho>todo dia até as 22h</Ganho>
              </>
            }
            texto="Direto pelo WhatsApp, com a nossa equipe. Do primeiro dia de uso à troca de computador, você fala com gente que conhece o sistema por dentro. Sem robô e sem fila de chamado."
          />
          <ul className="pn-numeros">
            {provas.map((n, i) => (
              <li key={n.id} data-pn-revelar="" data-pn-atraso={String(i + 1)}>
                <CartaoClaro
                  className="h-full"
                  rotulo={PROVA[n.id]?.rotulo ?? n.rotulo}
                  valor={
                    <Odometro
                      valor={n.valor ?? ""}
                      prefixo={PROVA[n.id]?.prefixo ?? ("prefixo" in n ? n.prefixo : undefined)}
                      sufixo={"sufixo" in n ? n.sufixo : undefined}
                      rotulo={n.texto ?? ""}
                    />
                  }
                  nota={PROVA[n.id]?.nota}
                />
              </li>
            ))}
          </ul>
          <div style={{ marginTop: "clamp(32px, 4vw, 48px)" }}>
            <Rotulo como="h3" id="t-pedidos">
              No dia a dia, a gente resolve com você
            </Rotulo>
            <ul className="pn-pacote__itens" style={{ marginTop: 14 }} aria-labelledby="t-pedidos">
              {["Nota fiscal", "Nota de compra", "Cadastros", "Arquivos do contador", "Certificado digital", "Impressora", "Computador novo", "Relatórios"].map(
                (t) => (
                  <li key={t}>
                    <Chip pequeno apagado>
                      {t}
                    </Chip>
                  </li>
                ),
              )}
            </ul>
          </div>
          <div className="gt-acoes" style={{ marginTop: 28 }}>
            <BotaoSuporte origem="Suporte" />
            <span className="pn-nota">Para quem já é cliente: {horarioSuporte}.</span>
          </div>
        </Secao>
      </Bloco>

      {/* ---------- a equipe ---------- */}
      <Bloco>
        <Secao nome="equipe" id="equipe" fundo="papel" rotuladaPor="t-equipe">
          <div className="pn-cabeca__dupla">
            <CabecaDeSecao
              id="t-equipe"
              rotulo="Equipe própria"
              titulo={
                <>
                  Quem faz o sistema <Ganho>atende você</Ganho>
                </>
              }
              texto="Desde 2010 em Toledo (PR). Desenvolvimento, fiscal, consultoria e suporte dentro de casa: quando você chama, fala com quem conhece o sistema por dentro."
            />
            <BotaoVideo video={refVideo(DEMO, 18)} texto="Ver o capítulo" extra="0:18" />
          </div>
          <div className="pn-fotos">
            <figure data-pn-revelar="">
              <Foto
                nome="equipe-geral-15-anos"
                sizes="(min-width: 1200px) 690px, (min-width: 768px) 56vw, 92vw"
                alt="Equipe completa da German Tech na comemoração dos 15 anos, em frente à empresa, em Toledo (PR)"
              />
            </figure>
            <figure data-pn-revelar="" data-pn-atraso="1">
              <Foto
                nome="equipe-suporte-1"
                sizes="(min-width: 1200px) 500px, (min-width: 768px) 42vw, 92vw"
                alt="Cinco colaboradoras da German Tech em frente à empresa"
              />
            </figure>
            <figure data-pn-revelar="" data-pn-atraso="2">
              <Foto
                nome="equipe-suporte-4"
                sizes="(min-width: 1200px) 500px, (min-width: 768px) 42vw, 92vw"
                alt="Quatro pessoas da equipe da German Tech em frente à empresa"
              />
            </figure>
          </div>
          <ul className="pn-areas" style={{ marginTop: 22 }} aria-label="Áreas da equipe">
            {["Desenvolvimento", "Fiscal", "Consultoria", "Suporte"].map((a) => (
              <li key={a}>
                <Chip pequeno>{a}</Chip>
              </li>
            ))}
          </ul>
        </Secao>
      </Bloco>

      <Perguntas
        id="perguntas"
        rotulo="Perguntas"
        titulo={
          <>
            Dúvidas de quem <Ganho>vai trocar de sistema</Ganho>
          </>
        }
        itens={[
          {
            pergunta: "Como funciona a implantação?",
            resposta:
              "A nossa equipe configura o sistema com o jeito da sua operação e acompanha os primeiros dias com você. Atendimento prático, na sua realidade.",
          },
          {
            pergunta: "Em quanto tempo começo a usar?",
            resposta: "O acesso sai logo depois da contratação. Você começa os cadastros enquanto a equipe faz os ajustes.",
          },
          { pergunta: "O que preciso para contratar?", resposta: "CNPJ. Se estiver abrindo a empresa, já dá para montar a base e os cadastros." },
          { pergunta: "Tem treinamento para a equipe?", resposta: "Tem, e é gratuito, na rotina real de quem usa." },
          {
            pergunta: "Como funciona o suporte?",
            resposta: "Direto pelo WhatsApp, com a nossa equipe, sem abrir chamado por e-mail. Todo dia até as 22h.",
          },
          {
            pergunta: "O sistema se adapta ao meu negócio?",
            resposta: "Sim. Ele se ajusta ao jeito da sua operação: loja, oficina, restaurante, mercado.",
          },
          { pergunta: "O que preciso para emitir nota?", resposta: "Certificado digital. O A1 é o mais prático; o A3 também funciona." },
          {
            pergunta: "Funciona em qualquer computador?",
            resposta: "Funciona na maioria dos computadores atuais. Quanto melhor o equipamento, mais rápido com muitos dados.",
          },
          {
            pergunta: "Tem aplicativo?",
            resposta: "O German Tech Mobile está no Android e no iPhone e funciona com o German Tech em nuvem. No Gourmet, a comanda eletrônica também é app.",
          },
          { pergunta: "É instalado ou na nuvem?", resposta: "Os dois. Você escolhe o que combina com a sua estrutura." },
          {
            pergunta: "E o backup?",
            resposta: "O sistema faz a cópia de segurança automática para a nuvem da sua empresa. A guarda dos dados é sua; a nossa equipe ajuda a configurar.",
          },
          {
            pergunta: "Como funciona o investimento?",
            resposta: "Depende das suas necessidades, do pacote e do porte da empresa. O comercial monta a proposta.",
          },
        ]}
      />

      <Bloco>
        <Fecho publico="novos" origem={`${ORIGEM} · Fecho`} />
      </Bloco>
      <Bloco>
        <Secao nome="atalho-do-cliente" fundo="cinema" opcoesCinema={{ suave: true, grade: false }} espaco="compacta" rotuladaPor="t-atalho">
          <div className="pn-atalho-cliente">
            <h2 id="t-atalho" className="sr-only">
              Atalho para quem já é cliente
            </h2>
            <p>Já é cliente e precisa de ajuda?</p>
            <BotaoSuporte origem="Fecho" />
            <p className="pn-nota">Todo dia até as 22h.</p>
          </div>
        </Secao>
      </Bloco>
    </div>
  );
}
