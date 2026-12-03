/**
 * SOBRE (/sobre) — confiança: desde 2010 em Toledo (PR), a equipe toda dentro
 * de casa, fotos reais. Texto: C:\temp\site-2027\conteudo\sobre.md.
 * Números: só os aprovados (src/dados/numeros.json, publicar: true).
 * Ficam de fora até o Raul confirmar: a seção do Raul (pendência 50), os marcos
 * do meio da linha do tempo (51), CNPJ, CEP e link do mapa (30, 31), o link
 * das novidades (33) e o número de pessoas da equipe (4). LocalBusiness aqui.
 */
import { AdiadoAteRolar } from "@/components/videos/AdiadoAteRolar";
import "./sobre.css";
import { Fecho } from "@/components/blocos/Fecho";
import { Trilha } from "@/components/blocos/Trilha";
import { Botao } from "@/components/marca/Botao";
import { Icone, type NomeIcone } from "@/components/marca/Icone";
import { Secao } from "@/components/marca/Secao";
import { CartaoClaro, CartaoVidro, Ganho, TituloCena } from "@/components/marca/pecas";
import { JsonLd } from "@/components/seo/JsonLd";
import { contatos, numerosPublicados, rota } from "@/lib/dados";
import { negocioLocal } from "@/lib/jsonld";
import { metadadosDaRota } from "@/lib/seo";
import { Foto } from "./Foto";

const CAMINHO = "/sobre";
export const metadata = metadadosDaRota(CAMINHO, {
  imagem: { url: "/og/sobre.jpg", width: 1200, height: 630, alt: "German Tech: desde 2010 em Toledo (PR), com equipe própria" },
});

const EQUIPE: { icone: NomeIcone; titulo: string; texto: string }[] = [
  { icone: "faisca", titulo: "Desenvolvimento", texto: "Faz o sistema e as integrações." },
  { icone: "nota", titulo: "Especialistas fiscais", texto: "Cuidam da nota fiscal e da reforma tributária." },
  { icone: "usuario", titulo: "Consultores", texto: "Mostram o sistema, montam o pacote e implantam com você." },
  { icone: "whatsapp", titulo: "Suporte", texto: "Todos os dias até as 22h, inclusive fim de semana e feriado." },
];

const JEITO: { titulo: string; texto: string }[] = [
  { titulo: "Falar simples.", texto: "Você entende o sistema sem dicionário." },
  { titulo: "Mostrar funcionando.", texto: "Tela real, antes de qualquer contrato." },
  { titulo: "Prometer só o que o sistema faz.", texto: "Se não faz, a gente diz." },
  { titulo: "Atender até as 22h, todo dia.", texto: "Problema não escolhe horário." },
  { titulo: "Melhorar todo mês.", texto: "Muita coisa nova nasce do pedido de cliente." },
];

export default function Sobre() {
  const r = rota(CAMINHO);
  const e = contatos.empresa.endereco;
  const numero = (id: string) => numerosPublicados.find((n) => n.id === id);
  const empresas = numero("empresas-atendidas");
  const municipios = numero("municipios");
  const valor = (n: NonNullable<ReturnType<typeof numero>>) =>
    `${"prefixo" in n && n.prefixo ? n.prefixo : ""}${n.valor}${"sufixo" in n && n.sufixo ? n.sufixo : ""}`;

  return (
    <>
      <JsonLd dados={negocioLocal()} />

      <Secao nome="abertura" fundo="cinema" opcoesCinema={{ grade: true, suave: true }} espaco="colada" rotuladaPor="titulo-pagina">
        <div className="gt-sobre-abertura">
          <Trilha itens={[{ nome: r.nome, caminho: CAMINHO }]} />
          <div className="gt-sobre-abertura__grade">
            <div className="gt-sobre-abertura__texto">
              <TituloCena nivel={1} tamanho="secao" id="titulo-pagina" rotulo="Desde 2010 // Toledo (PR)">
                Sobre a German Tech: <Ganho>gente de verdade</Ganho> por trás do seu sistema
              </TituloCena>
              <p className="gt-sobre-abertura__pergunta">Quem está por trás do seu sistema?</p>
              <p>Desde 2010, a gente faz um sistema de gestão para o pequeno e o médio negócio. Tudo dentro de casa, em Toledo, no Paraná.</p>
              <div className="gt-acoes gt-acoes--empilhar">
                <Botao href="/demonstracao" tamanho="grande">
                  Solicite sua demonstração
                </Botao>
                <a className="gt-link" href="/videos">
                  Ver o sistema funcionando nos vídeos
                </a>
              </div>
            </div>
            <Foto
              nome="equipe-geral-15-anos"
              moldura
              prioridade
              sizes="(min-width: 1200px) 620px, (min-width: 1024px) 52vw, (min-width: 640px) 92vw, 340px"
              legenda="A equipe reunida nos 15 anos da German Tech, em fevereiro de 2025."
            />
          </div>
        </div>
      </Secao>

      <Secao nome="numeros" tema="claro" fundo="papel" espaco="compacta" rotuladaPor="t-numeros">
        <h2 id="t-numeros" className="sr-only">
          A German Tech em números
        </h2>
        <ul className="gt-numeros">
          <li>
            <CartaoClaro rotulo="No mercado desde" valor="2010" icone="medalha" nota="Fundada em 17 de fevereiro de 2010, em Toledo (PR)." />
          </li>
          {empresas && (
            <li>
              <CartaoClaro rotulo={empresas.rotulo} valor={valor(empresas)} icone="loja" nota="Empresas atendidas desde 2010." />
            </li>
          )}
          {municipios && (
            <li>
              <CartaoClaro rotulo={municipios.rotulo} valor={valor(municipios)} icone="local" nota="Clientes em todo o Brasil." />
            </li>
          )}
          <li>
            <CartaoClaro rotulo="Suporte até as" valor="22h" icone="relogio" nota="Todos os dias, inclusive fim de semana e feriado." />
          </li>
        </ul>
      </Secao>

      <Secao nome="historia" rotuladaPor="t-historia" className="gt-adiado">
        <div className="gt-historia">
          <div className="gt-historia__texto">
            <TituloCena id="t-historia" rotulo="História" className="mb-6">
              Começou em Toledo. <Ganho>Atende o Brasil.</Ganho>
            </TituloCena>
            <p>
              A German Tech nasceu em <strong>17 de fevereiro de 2010</strong>, em Toledo (PR).
            </p>
            <p>Desde o começo, a ideia é a mesma. O dono precisa de um sistema simples, que faça tudo. E de gente que atenda quando ele precisa.</p>
            <p>
              Hoje o German Tech cuida de lojas, mercados, restaurantes, oficinas, distribuidoras e prestadores de serviço
              {municipios ? `, com clientes em mais de ${municipios.valor} municípios` : ""}
              {empresas ? `. São mais de ${empresas.valor} empresas atendidas desde 2010` : ""}.
            </p>
            <p>E continua melhorando todo mês: cada versão nova traz o que os clientes pedem e, quando ajuda, vem com vídeo.</p>
          </div>
          <ol className="gt-linha-do-tempo" aria-label="Marcos da German Tech">
            <li className="gt-marco" data-revelar data-revelar-atraso="1">
              <span className="gt-marco__ano">2010</span>
              <div className="gt-marco__texto">
                <strong>Nasce em Toledo (PR)</strong>
                <p>A German Tech começa com o sistema de gestão para o pequeno e o médio negócio.</p>
              </div>
            </li>
            <li className="gt-marco" data-revelar data-revelar-atraso="2">
              <span className="gt-marco__ano">2025</span>
              <div className="gt-marco__texto">
                <strong>15 anos</strong>
                <p>A equipe toda reunida para comemorar, em frente à empresa.</p>
              </div>
            </li>
            <li className="gt-marco" data-revelar data-revelar-atraso="3">
              <span className="gt-marco__ano">2026</span>
              <div className="gt-marco__texto">
                <strong>Marca nova</strong>
                <p>Novas integrações e um vídeo para cada função do sistema.</p>
              </div>
            </li>
          </ol>
        </div>
      </Secao>

      <Secao nome="equipe" fundo="cartao" rotuladaPor="t-equipe" className="gt-adiado">
        <div className="gt-secao__cabeca">
          <TituloCena
            id="t-equipe"
            rotulo="Equipe própria"
            linhaFina="O seu atendimento é feito pela nossa própria equipe. Quem programa, quem configura a nota e quem atende fazem parte da mesma equipe."
          >
            Quem faz é quem <Ganho>atende</Ganho>
          </TituloCena>
        </div>
        <ul className="gt-equipe-cartoes">
          {EQUIPE.map((c, i) => (
            <li key={c.titulo} data-revelar data-revelar-atraso={String(i + 1)}>
              <CartaoVidro className="h-full">
                <span className="gt-sobre-icone" aria-hidden="true">
                  <Icone nome={c.icone} />
                </span>
                <h3>{c.titulo}</h3>
                <p>{c.texto}</p>
              </CartaoVidro>
            </li>
          ))}
        </ul>
        <p className="gt-pequeno" style={{ margin: "18px 0 0", maxWidth: "70ch" }}>
          Na equipe tem formados em sistemas de informação, direito, contabilidade, economia e administração.
        </p>
        <div className="gt-mosaico">
          <Foto nome="equipe-suporte-1" className="gt-foto--grande" sizes="(min-width: 1200px) 520px, (min-width: 900px) 42vw, 100vw" />
          <Foto nome="equipe-suporte-3" className="gt-foto--alta" sizes="(min-width: 1200px) 300px, (min-width: 900px) 24vw, 100vw" />
          <Foto nome="equipe-suporte-2" sizes="(min-width: 1200px) 400px, (min-width: 900px) 32vw, 50vw" />
          <Foto nome="equipe-suporte-4" sizes="(min-width: 1200px) 400px, (min-width: 900px) 32vw, 50vw" />
        </div>
      </Secao>

      <Secao nome="jeito" tema="claro" fundo="papel" rotuladaPor="t-jeito" className="gt-adiado">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-jeito" rotulo="O nosso jeito">
            Cinco coisas que <Ganho>não mudam</Ganho>
          </TituloCena>
        </div>
        <ol className="gt-jeito">
          {JEITO.map((j) => (
            <li key={j.titulo}>
              <div className="gt-cartao-claro">
                <strong>{j.titulo}</strong>
                <p>{j.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </Secao>

      <Secao nome="onde-estamos" espaco="compacta" rotuladaPor="t-onde">
        <CartaoVidro className="gt-endereco">
          <div>
            <TituloCena id="t-onde" rotulo="Endereço" tamanho="sub" nivel={2}>
              Onde a gente <Ganho>trabalha</Ganho>
            </TituloCena>
            <address style={{ marginTop: 14 }}>
              {e.logradouro}, {e.bairro}
              <br />
              {e.cidade} ({e.uf})
              <span>Para conhecer o sistema, a demonstração é pela internet: fale com o comercial.</span>
            </address>
          </div>
          <div className="gt-acoes">
            <a className="gt-link" href="/contato">
              Ver os contatos de cada setor
            </a>
            <a className="gt-link" href="/trabalhe-conosco">
              Trabalhe conosco
            </a>
          </div>
        </CartaoVidro>
      </Secao>

      <AdiadoAteRolar />
      <Fecho publico="novos" origem="Sobre · Fecho" />
    </>
  );
}
