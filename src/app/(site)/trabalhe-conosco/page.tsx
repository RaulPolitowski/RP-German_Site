/**
 * TRABALHE CONOSCO (/trabalhe-conosco) — como entrar na equipe.
 * Decisão do Raul (02/12/2026): currículo pelo WhatsApp do administrativo/
 * financeiro (contatos.json → setor "rh"), com a mensagem pronta; sem
 * formulário, sem e-mail; o PDF vai na própria conversa. Nunca o celular
 * pessoal do Raul. Sem vaga aberta confirmada = sem JobPosting (jsonld.vaga
 * entra quando houver vaga real). Texto: C:\temp\site-2027\conteudo\trabalhe-conosco.md.
 */
import { AdiadoAteRolar } from "@/components/videos/AdiadoAteRolar";
import "./trabalhe-conosco.css";
import { Trilha } from "@/components/blocos/Trilha";
import { Botao } from "@/components/marca/Botao";
import { Icone } from "@/components/marca/Icone";
import { Secao } from "@/components/marca/Secao";
import { CartaoVidro, Chip, Ganho, TituloCena } from "@/components/marca/pecas";
import { rota, setor } from "@/lib/dados";
import { metadadosDaRota } from "@/lib/seo";
import { Foto } from "../sobre/Foto";

const CAMINHO = "/trabalhe-conosco";
const ORIGEM = "Trabalhe conosco";
export const metadata = metadadosDaRota(CAMINHO);

const AREAS = ["Desenvolvimento", "Suporte técnico", "Fiscal e tributário", "Comercial", "Administrativo e financeiro"];

const PASSOS = [
  { titulo: "Toque em “Enviar meu currículo pelo WhatsApp”.", texto: "A conversa com o nosso administrativo abre com a mensagem pronta." },
  { titulo: "Complete o seu nome e a área que você quer.", texto: "É só trocar os traços pela sua resposta." },
  { titulo: "Mande o currículo em PDF na mesma conversa.", texto: "Pelo clipe do WhatsApp, como um documento." },
];

export default function TrabalheConosco() {
  const r = rota(CAMINHO);
  const rh = setor("rh");
  const zap = "whatsapp" in rh && rh.whatsapp ? (rh.whatsapp as { numero: string; exibicao: string; mensagem?: string }) : null;
  if (!zap?.mensagem) throw new Error("contatos.json → setor rh precisa de whatsapp com mensagem (decisão do Raul, 02/12/2026)");
  const mensagem = zap.mensagem;
  // mensagem EXATA decidida pelo Raul (a única exceção ao "Vim pelo site da German Tech (origem)")
  const link = `https://wa.me/${zap.numero}?text=${encodeURIComponent(mensagem)}`;
  const partes = mensagem.split("___");

  const botao = (tamanho: "grande" | "normal" = "grande") => (
    <Botao href={link} externo tamanho={tamanho} icone="whatsapp" data-contato="rh" data-origem={ORIGEM} data-utm="ok">
      Enviar meu currículo pelo WhatsApp
    </Botao>
  );

  return (
    <>
      <Secao nome="abertura" fundo="cinema" opcoesCinema={{ grade: true, suave: true }} espaco="colada" rotuladaPor="titulo-pagina">
        <div className="gt-tc-abertura">
          <Trilha itens={[{ nome: r.nome, caminho: CAMINHO }]} />
          <div className="gt-tc-abertura__grade">
            <div className="gt-tc-abertura__texto">
              <TituloCena nivel={1} id="titulo-pagina" rotulo="Trabalhe conosco // Toledo (PR)">
                Trabalhe na <Ganho>German Tech</Ganho>
              </TituloCena>
              <p>Desde 2010 fazendo sistema de gestão em Toledo (PR), com tudo dentro de casa.</p>
              <p>Se você gosta de resolver problema de gente de verdade, a gente quer te conhecer.</p>
              <div className="gt-acoes gt-acoes--empilhar">{botao()}</div>
            </div>
            <Foto nome="equipe-suporte-2" moldura prioridade sizes="(min-width: 1200px) 560px, (min-width: 1024px) 46vw, (min-width: 640px) 92vw, 340px" legenda="Parte da equipe na entrada da empresa, em Toledo (PR)." />
          </div>
        </div>
      </Secao>

      <Secao nome="areas" espaco="compacta" rotuladaPor="t-areas">
        <div className="gt-secao__cabeca" style={{ marginBottom: 24 }}>
          <TituloCena id="t-areas" rotulo="Onde você pode entrar">
            Áreas <Ganho>da equipe</Ganho>
          </TituloCena>
        </div>
        <ul className="gt-tc-areas">
          {AREAS.map((a) => (
            <li key={a}>
              <Chip>{a}</Chip>
            </li>
          ))}
        </ul>
      </Secao>

      <Secao nome="vagas" espaco="compacta" rotuladaPor="t-vagas">
        <CartaoVidro rotulo="Vagas abertas" style={{ display: "grid", gap: 14, maxWidth: 860 }}>
          <h2 id="t-vagas" className="gt-titulo gt-titulo--sub" style={{ margin: 0, color: "#fff" }}>
            No momento não temos vaga aberta.
          </h2>
          <p style={{ margin: 0, fontWeight: 600, color: "var(--lavanda-suave)" }}>
            Mande o seu currículo mesmo assim: ele fica no nosso banco de talentos, e a gente chama quando abrir uma vaga na sua área.
          </p>
        </CartaoVidro>
      </Secao>

      <Secao nome="como-enviar" id="como-enviar" tema="claro" fundo="papel" rotuladaPor="t-enviar" className="gt-adiado">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-enviar" rotulo="Passo a passo">
            Mande <Ganho>pelo WhatsApp</Ganho>
          </TituloCena>
        </div>
        <div className="gt-tc-passos">
          <ol className="gt-tc-lista">
            {PASSOS.map((p) => (
              <li key={p.titulo}>
                <div className="gt-cartao-claro">
                  <div>
                    <strong>{p.titulo}</strong>
                    <p>{p.texto}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <div className="gt-tc-conversa" data-tema="escuro">
            <div className="gt-tc-conversa__topo">
              <span className="gt-tc-conversa__avatar" aria-hidden="true">
                <Icone nome="whatsapp" />
              </span>
              <div>
                <strong>Administrativo da German Tech</strong>
                <span>WhatsApp {zap.exibicao}</span>
              </div>
            </div>
            <p className="gt-tc-balao">
              <span className="sr-only">Mensagem que já vai escrita: </span>
              {partes.map((p, i) => (
                <span key={i}>
                  {p}
                  {i < partes.length - 1 && (
                    <mark>
                      ___<span className="sr-only"> (complete aqui)</span>
                    </mark>
                  )}
                </span>
              ))}
              <small aria-hidden="true">mensagem pronta</small>
            </p>
            <div className="gt-acoes">{botao("normal")}</div>
            <p className="gt-pequeno">Não abriu? Mande a mensagem para o WhatsApp {zap.exibicao}.</p>
          </div>
        </div>
      </Secao>

      <AdiadoAteRolar />
      <Secao nome="seus-dados" espaco="compacta" rotuladaPor="t-dados">
        <div className="gt-texto" style={{ maxWidth: 760 }}>
          <TituloCena id="t-dados" rotulo="Privacidade" tamanho="sub" nivel={2}>
            Os seus dados
          </TituloCena>
          <p>Usamos o seu currículo só para o processo seletivo.</p>
          <p>Quer que a gente apague o seu currículo? É só pedir na mesma conversa.</p>
          <p>A German Tech nunca cobra nada para você participar de um processo seletivo.</p>
          <p>
            Saiba mais na{" "}
            <a className="gt-link" href="/privacidade">
              política de privacidade
            </a>
            .
          </p>
        </div>
      </Secao>
    </>
  );
}
