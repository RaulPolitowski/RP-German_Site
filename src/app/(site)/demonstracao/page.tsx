/**
 * DEMONSTRAÇÃO (/demonstracao) — demonstracao.md. Página de conversão: tudo
 * leva ao pedido (#pedido) ou ao WhatsApp do comercial, sempre com a origem.
 *
 * O formulário NÃO grava nada (pendência 21, opção B): monta a mensagem e
 * abre o WhatsApp do comercial. Fora do horário, <AvisoDeHorario> diz quando a
 * pessoa será respondida. Padrões seguros (pendencias.md): demonstração "pela
 * internet", sem duração e sem dizer se tem custo (19); sem "frente da fila"
 * (20); suporte sem número publicado (25) → Área do cliente.
 */
import "./demonstracao.css";
import { AvisoDeHorario } from "@/components/blocos/AvisoDeHorario";
import { CabecaDePagina } from "@/components/blocos/CabecaDePagina";
import { BotaoDeVideo } from "@/components/comercial/BotaoDeVideo";
import { DemonstracaoComCapitulos, type CapituloDoSite } from "@/components/comercial/DemonstracaoComCapitulos";
import { FormularioDemonstracao } from "@/components/comercial/FormularioDemonstracao";
import { Sanfona, type ItemDaSanfona } from "@/components/comercial/Sanfona";
import { Botao } from "@/components/marca/Botao";
import { BotaoComercial } from "@/components/marca/BotaoComercial";
import { CamadasDeCinema } from "@/components/marca/FundoCinema";
import { Icone, type NomeIcone } from "@/components/marca/Icone";
import type { CapaDoVideo } from "@/components/marca/ImagemDaCapa";
import { Logo } from "@/components/marca/Logo";
import { Secao } from "@/components/marca/Secao";
import { Ganho, TituloCena } from "@/components/marca/pecas";
import { JsonLd } from "@/components/seo/JsonLd";
import { linkComercial } from "@/lib/comercial";
import { numerosPublicados, rota, setor, videoPorId } from "@/lib/dados";
import { perguntasFrequentes, videoObjeto } from "@/lib/jsonld";
import { metadadosDaRota } from "@/lib/seo";

const CAMINHO = "/demonstracao";
export const metadata = metadadosDaRota(CAMINHO, {
  titulo: "Solicite sua demonstração do sistema",
  descricao: "Veja o German Tech funcionando em 10 minutos e peça a sua demonstração. A nossa equipe comercial responde pelo WhatsApp.",
});

/** Os 26 capítulos com o texto do site (sem "módulo"); o tempo vem do videos.json. */
const TITULOS_DO_SITE = [
  "Para quem é este vídeo",
  "A nossa equipe e o suporte",
  "Os pacotes: Básico, Completo e Premium",
  "Caixa: abertura e fechamento",
  "Venda: dois modelos de caixa e a NFC-e",
  "Nota por e-mail e WhatsApp",
  "Formas de pagamento",
  "Maquininha integrada (TEF)",
  "Catálogo on-line e iFood",
  "Delivery e rota",
  "Marketplaces",
  "Cadastro de cliente e produto",
  "Etiquetas e promoções",
  "Nota de compra",
  "Estoque",
  "Orçamento e ordem de serviço",
  "O sistema se adapta ao seu ramo",
  "Pacote Completo: financeiro",
  "Pacote Premium: Automação de WhatsApp",
  "Campanhas que vendem",
  "Cobrança pelo WhatsApp",
  "Painel do Gestor",
  "GermanAI e o painel no celular",
  "Relatórios e DRE",
  "Backup e segurança",
  "Suporte e contato",
];

const DESTAQUES: CapituloDoSite[] = [
  { titulo: "Para quem é", inicio: 0 },
  { titulo: "A equipe e o suporte", inicio: 18 },
  { titulo: "Os pacotes", inicio: 44 },
  { titulo: "Caixa: abrir e fechar", inicio: 71 },
  { titulo: "Venda e nota no caixa", inicio: 95 },
  { titulo: "Maquininha integrada", inicio: 152 },
  { titulo: "Catálogo on-line e iFood", inicio: 171 },
  { titulo: "Marketplaces", inicio: 217 },
  { titulo: "Estoque", inicio: 283 },
  { titulo: "Orçamento e ordem de serviço", inicio: 300 },
  { titulo: "Se adapta ao seu ramo", inicio: 353 },
  { titulo: "Financeiro", inicio: 392 },
  { titulo: "Automação de WhatsApp", inicio: 428 },
  { titulo: "Painel do Gestor", inicio: 488 },
];

const PASSOS: Array<{ titulo: string; texto: string }> = [
  { titulo: "A gente chama você no WhatsApp.", texto: "Uma pessoa da nossa equipe comercial, não um robô." },
  { titulo: "Conversa rápida sobre o seu negócio.", texto: "Onde você vende, quantos caixas tem e o que mais tira o seu sono." },
  { titulo: "Demonstração com o jeito do seu negócio.", texto: "Pela internet, com a tela compartilhada." },
  { titulo: "Proposta do pacote certo.", texto: "O que você precisa hoje, no seu orçamento, pelo WhatsApp." },
  { titulo: "Se fechar, a gente cuida da largada.", texto: "Configuração fiscal, seus dados do sistema antigo e treinamento gratuito." },
];

const ICONE_DO_NUMERO: Record<string, NomeIcone> = { desde: "medalha", "empresas-atendidas": "loja", municipios: "local", "suporte-ate": "relogio" };

/** "Desde 2010", "+5.000 empresas atendidas", "+1.500 municípios", "Suporte todo dia até as 22h" (só os publicados em numeros.json) */
function textoDoNumero(n: (typeof numerosPublicados)[number]): string {
  const x = n as typeof n & { prefixo?: string; sufixo?: string };
  if (n.id !== "desde" && x.prefixo && n.valor) return `${x.prefixo}${n.valor} ${n.rotulo.toLowerCase()}`;
  return n.texto ?? n.rotulo;
}

export default function Demonstracao() {
  const r = rota(CAMINHO);
  const demo = videoPorId("mG36BchA98g");
  const ramo = demo.capitulos.find((c) => c.inicio === 353);
  if (demo.capitulos.length !== TITULOS_DO_SITE.length) throw new Error("os capítulos da demonstração mudaram: revise TITULOS_DO_SITE");
  const capitulos: CapituloDoSite[] = demo.capitulos.map((c, i) => ({ inicio: c.inicio, titulo: TITULOS_DO_SITE[i] }));
  const comercial = setor("comercial");
  const tel = "telefone" in comercial && comercial.telefone ? comercial.telefone : null;
  const email = "email" in comercial && comercial.email?.valor && !comercial.email.confirmar ? comercial.email.valor : null;
  const horario = comercial.horario ? `De ${comercial.horario.dias}, ${comercial.horario.texto}.` : null;

  const perguntas: ItemDaSanfona[] = [
    { pergunta: "Preciso instalar alguma coisa para ver?", resposta: "Não. A gente mostra pela internet, com a tela compartilhada." },
    { pergunta: "Já tenho um sistema. Vou perder meus dados?", resposta: "Não. A nossa equipe traz os seus produtos e clientes do sistema antigo." },
    {
      pergunta: "Quanto custa o sistema?",
      resposta: "Depende do seu negócio e do que você precisa. Na demonstração a gente monta o pacote e manda a proposta.",
      extra: (
        <Botao href="/planos#monte-o-seu-pacote" variante="secundario" tamanho="pequeno" iconeFim="seta">
          Monte o seu pacote
        </Botao>
      ),
    },
    {
      pergunta: "Serve para o meu tipo de negócio?",
      resposta: "O sistema se adapta ao seu ramo: loja, mercado, restaurante, delivery, quem vende na internet e quem presta serviço.",
      extra: ramo ? <BotaoDeVideo id={demo.id} titulo={`${demo.titulo} · O sistema se adapta ao seu ramo`} duracao={demo.duracao} inicio={353} >Ver o capítulo</BotaoDeVideo> : null,
    },
  ];

  return (
    <>
      <JsonLd dados={videoObjeto(demo, CAMINHO)} />
      <JsonLd dados={perguntasFrequentes(perguntas)} />

      {/* 1. ABERTURA */}
      <CabecaDePagina
        trilha={[{ nome: r.nome, caminho: CAMINHO }]}
        rotulo="Demonstração"
        titulo={
          <>
            Veja o German Tech funcionando <Ganho>no seu negócio</Ganho>
          </>
        }
        linhaFina={
          <>
            <strong className="gt-demo__pergunta">Vai abrir a sua empresa ou cansou de sistema complicado?</strong> Assista à demonstração completa agora, no
            seu tempo. Depois, peça a sua: a nossa equipe mostra o sistema com o jeito do seu negócio.
          </>
        }
        acoes={
          <>
            <Botao href="#pedido" tamanho="grande" iconeFim="seta">
              Quero a minha demonstração
            </Botao>
            <BotaoComercial origem="Demonstração · Topo" assunto="Quero ver uma demonstração." variante="secundario" tamanho="grande">
              Prefiro chamar no WhatsApp
            </BotaoComercial>
          </>
        }
      >
        <div className="gt-demo__abertura-pe">
          {numerosPublicados.length > 0 && (
            <ul className="gt-demo__prova" aria-label="A German Tech em números">
              {numerosPublicados.map((n) => (
                <li key={n.id}>
                  <Icone nome={ICONE_DO_NUMERO[n.id] ?? "check"} />
                  {textoDoNumero(n)}
                </li>
              ))}
            </ul>
          )}
          <p className="gt-demo__cliente">
            Já é cliente?{" "}
            <a className="gt-link" href="/area-do-cliente">
              Área do cliente
            </a>
          </p>
        </div>
      </CabecaDePagina>

      {/* 2. O VÍDEO DE 10 MINUTOS */}
      <Secao nome="video-da-demonstracao" id="video" rotuladaPor="t-video">
        <div className="gt-secao__cabeca">
          <TituloCena
            id="t-video"
            rotulo={`Demonstração completa · ${demo.duracao}`}
            linhaFina="Pule direto para o que importa para você. Cada capítulo abre o vídeo no ponto certo."
          >
            Da venda no caixa ao painel <Ganho>no celular</Ganho>
          </TituloCena>
        </div>
        <DemonstracaoComCapitulos
          id={demo.id}
          titulo={demo.titulo}
          duracao={demo.duracao}
          capa={demo.capa as CapaDoVideo}
          destaques={DESTAQUES}
          capitulos={capitulos}
        />
      </Secao>

      {/* 3. O PEDIDO (formulário) + 4. PREFERE O WHATSAPP? */}
      <Secao nome="pedido" id="pedido" tema="claro" fundo="papel" rotuladaPor="t-pedido">
        <div className="gt-demo__pedido">
          <div className="gt-demo__pedido-cabeca">
            <TituloCena id="t-pedido" rotulo="Peça a sua" linhaFina="4 campos e pronto. O seu pedido vai escrito para o WhatsApp do comercial.">
              Peça a sua <Ganho>demonstração</Ganho>
            </TituloCena>
            <div className="gt-demo__horario">
              <AvisoDeHorario setor="comercial" />
            </div>
          </div>
          <div className="gt-demo__pedido-form">
            <FormularioDemonstracao />
          </div>
          <aside className="gt-demo__contato" aria-labelledby="t-contato">
            <span className="gt-rotulo">Comercial</span>
            <h3 id="t-contato">
              Prefere conversar <Ganho>agora</Ganho>?
            </h3>
            <p>Fale direto com a nossa equipe comercial. A mensagem já vai dizendo que você veio do site.</p>
            {tel && (
              <a className="gt-demo__telefone" href={`tel:${tel.numero}`} aria-label={`Ligar para o comercial: ${tel.exibicao}`}>
                <Icone nome="telefone" />
                {tel.exibicao}
              </a>
            )}
            <ul className="gt-demo__contato-lista">
              {email && (
                <li>
                  <Icone nome="email" />
                  <a className="gt-link" href={`mailto:${email}`}>
                    {email}
                  </a>
                </li>
              )}
              {horario && (
                <li>
                  <Icone nome="relogio" />
                  {horario}
                </li>
              )}
            </ul>
            <BotaoComercial origem="Demonstração · Prefere o WhatsApp" assunto="Quero ver uma demonstração." bloco>
              Chamar o comercial no WhatsApp
            </BotaoComercial>
          </aside>
        </div>
      </Secao>

      {/* 5. O QUE ACONTECE DEPOIS */}
      <Secao nome="o-que-acontece-depois" rotuladaPor="t-depois">
        <div className="gt-demo__depois">
          <div className="gt-secao__cabeca">
            <TituloCena id="t-depois" rotulo="Passo a passo">
              O que acontece depois do pedido
            </TituloCena>
            <p className="gt-demo__horario-texto">
              <Icone nome="relogio" />
              <span>
                O comercial atende {horario ? horario.charAt(0).toLowerCase() + horario.slice(1, -1) : "em horário comercial"}. O suporte, para quem já é
                cliente, atende todo dia até as 22h.
              </span>
            </p>
          </div>
          <ol className="gt-demo__passos">
            {PASSOS.map((p, i) => (
              <li key={p.titulo} data-revelar data-revelar-atraso={String(i + 1)}>
                <span className="gt-demo__passo-num" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Secao>

      {/* 7. PERGUNTAS RÁPIDAS */}
      <Secao nome="perguntas" tema="claro" fundo="papel" rotuladaPor="t-duvidas">
        <div className="gt-demo__perguntas">
          <div className="gt-secao__cabeca">
            <TituloCena id="t-duvidas" rotulo="Dúvidas">
              Antes de pedir
            </TituloCena>
          </div>
          <Sanfona itens={perguntas} />
        </div>
      </Secao>

      {/* 8. FECHO (só quem não é cliente): o mesmo texto do <Fecho publico="novos">, levando ao pedido desta página */}
      <section className="gt-secao gt-cinema" data-tema="escuro" data-fundo="cinema" data-secao="fecho" aria-labelledby="fecho-novos">
        <CamadasDeCinema grade colchetes />
        <div className="gt-conteudo gt-demo__fecho">
          <Logo largura={220} />
          <h2 id="fecho-novos" className="gt-titulo gt-titulo--secao">
            Quer ver tudo isso funcionando no seu negócio?
          </h2>
          <div className="gt-acoes" style={{ justifyContent: "center" }}>
            <Botao href="#pedido" tamanho="grande">
              Solicite sua demonstração
            </Botao>
          </div>
          <p className="gt-demo__fecho-whats">
            Ou{" "}
            <a
              className="gt-link"
              href={linkComercial("Demonstração · Fecho", "Quero ver uma demonstração.")}
              target="_blank"
              rel="noopener"
              data-contato="comercial"
              data-origem="Demonstração · Fecho"
            >
              chame o comercial no WhatsApp<span className="sr-only"> (abre em nova aba)</span>
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
