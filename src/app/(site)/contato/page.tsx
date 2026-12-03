/**
 * CONTATO (/contato) — um número oficial por setor, com horário. Tudo vem de
 * src/dados/contatos.json e só aparece o que está CONFIRMADO: comercial
 * (45) 3056-9087, suporte (45) 9848-8365 e administrativo/financeiro
 * (45) 3056-9017 (decisão do Raul, 02/12/2026). Ficam de fora até confirmar:
 * e-mail comercial, qualidade, Facebook, CEP/CNPJ, mapa e o aviso contra golpe
 * (pendências 27, 28, 30–32). Texto: C:\temp\site-2027\conteudo\contato.md.
 */
import { AdiadoAteRolar } from "@/components/videos/AdiadoAteRolar";
import "./contato.css";
import { AvisoDeHorario } from "@/components/blocos/AvisoDeHorario";
import { CabecaDePagina } from "@/components/blocos/CabecaDePagina";
import { Botao } from "@/components/marca/Botao";
import { Icone, type NomeIcone } from "@/components/marca/Icone";
import { Secao } from "@/components/marca/Secao";
import { CartaoVidro, Ganho, TituloCena } from "@/components/marca/pecas";
import { JsonLd } from "@/components/seo/JsonLd";
import { ASSUNTOS, linkComercial, linkSetor } from "@/lib/comercial";
import { contatos, redes, rota, setor } from "@/lib/dados";
import { negocioLocal } from "@/lib/jsonld";
import { metadadosDaRota } from "@/lib/seo";

const CAMINHO = "/contato";
const ORIGEM = "Contato";
export const metadata = metadadosDaRota(CAMINHO);

function confirmado(c: { confirmar?: boolean } | null | undefined): boolean {
  return Boolean(c) && c?.confirmar !== true;
}

export default function Contato() {
  const r = rota(CAMINHO);
  const e = contatos.empresa.endereco;
  const comercial = setor("comercial");
  const suporte = setor("suporte");
  const financeiro = setor("financeiro");
  const zapComercial = "whatsapp" in comercial ? comercial.whatsapp : undefined;
  const telComercial = "telefone" in comercial ? comercial.telefone : undefined;
  const zapSuporte = "whatsapp" in suporte ? suporte.whatsapp : undefined;
  const zapFinanceiro = "whatsapp" in financeiro ? financeiro.whatsapp : undefined;
  const origemComercial = `${ORIGEM} · Comercial`;
  const redesConfirmadas = redes.filter((x) => !("confirmar" in x && x.confirmar));
  const iconeDaRede: Record<string, NomeIcone> = { instagram: "instagram", youtube: "youtube", facebook: "facebook" };

  const clientes = [
    confirmado(zapSuporte) && zapSuporte
      ? {
          id: "suporte",
          icone: "whatsapp" as NomeIcone,
          titulo: "Suporte",
          para: "Dúvida no sistema, nota fiscal, certificado, impressora ou computador novo.",
          numero: zapSuporte.exibicao,
          horario: "Todos os dias até as 22h, inclusive fim de semana e feriado.",
          botao: "Chamar o suporte",
          href: linkSetor("suporte", `${ORIGEM} · Suporte`, "Sou cliente e preciso de ajuda."),
          origem: `${ORIGEM} · Suporte`,
        }
      : null,
    confirmado(zapFinanceiro) && zapFinanceiro
      ? {
          id: "financeiro",
          icone: "financeiro" as NomeIcone,
          titulo: "Administrativo e financeiro",
          para: "2ª via do boleto, pagamento e nota fiscal do serviço.",
          numero: zapFinanceiro.exibicao,
          horario: null,
          botao: "Falar com o financeiro",
          href: linkSetor("financeiro", `${ORIGEM} · Financeiro`, "Sou cliente e quero falar sobre boleto ou pagamento."),
          origem: `${ORIGEM} · Financeiro`,
        }
      : null,
  ].filter((x): x is NonNullable<typeof x> => x !== null);

  return (
    <>
      <JsonLd dados={negocioLocal()} />
      <CabecaDePagina
        trilha={[{ nome: r.nome, caminho: CAMINHO }]}
        rotulo="Contato // por setor"
        titulo="Fale com a German Tech"
        linhaFina="Escolha o setor e fale com quem resolve. Cada um tem o seu WhatsApp e o seu horário."
      />

      {zapComercial && (
        <Secao nome="comercial" espaco="compacta" rotuladaPor="t-comercial">
          <CartaoVidro className="gt-contato-comercial">
            <div className="gt-contato-comercial__texto">
              <TituloCena id="t-comercial" tamanho="secao" rotulo="Comercial // ainda não é cliente">
                Quer <Ganho>conhecer o sistema</Ganho>?
              </TituloCena>
              <p>Demonstração, proposta e dúvidas sobre os pacotes.</p>
              <div className="gt-acoes gt-acoes--empilhar">
                <Botao href={linkComercial(origemComercial, ASSUNTOS.demonstracao)} externo tamanho="grande" icone="whatsapp" data-contato="comercial" data-origem={origemComercial}>
                  Chamar o comercial no WhatsApp
                </Botao>
                <Botao href="/demonstracao" variante="secundario" tamanho="grande">
                  Solicite sua demonstração
                </Botao>
              </div>
            </div>
            <div className="gt-contato-numero">
              <span className="gt-rotulo">WhatsApp e telefone</span>
              <span className="gt-contato-numero__valor">{zapComercial.exibicao}</span>
              {comercial.horario && (
                <p className="gt-contato-numero__linha">
                  <Icone nome="relogio" />
                  De {comercial.horario.dias}, {comercial.horario.texto}.
                </p>
              )}
              {telComercial && (
                <p className="gt-contato-numero__linha">
                  <Icone nome="telefone" />
                  <a href={`tel:${telComercial.numero}`}>Ligar para o comercial: {telComercial.exibicao}</a>
                </p>
              )}
              <AvisoDeHorario setor="comercial" />
            </div>
          </CartaoVidro>
        </Secao>
      )}

      <Secao nome="clientes" fundo="papel" rotuladaPor="t-clientes">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-clientes" rotulo="Cliente German Tech">
            Precisa de <Ganho>ajuda</Ganho>?
          </TituloCena>
        </div>
        <ul className="gt-setores">
          {clientes.map((s) => (
            <li key={s.id}>
              <CartaoVidro className="gt-setor">
                <h3>{s.titulo}</h3>
                <p>{s.para}</p>
                <ul className="gt-setor__dados">
                  <li>
                    <Icone nome="whatsapp" />
                    WhatsApp {s.numero}
                  </li>
                  {s.horario && (
                    <li>
                      <Icone nome="relogio" />
                      {s.horario}
                    </li>
                  )}
                </ul>
                <div className="gt-acoes">
                  <Botao href={s.href} externo variante={s.id === "suporte" ? "primario" : "secundario"} icone={s.icone} data-contato={s.id} data-origem={s.origem}>
                    {s.botao}
                  </Botao>
                </div>
              </CartaoVidro>
            </li>
          ))}
        </ul>
        <CartaoVidro className="gt-faixa-linha" style={{ marginTop: 16 }}>
          <p>Quer ativar uma função nova ou fazer o upgrade do pacote?</p>
          <Botao
            href={linkComercial(`${ORIGEM} · Ativar função`, ASSUNTOS.ativarFuncao)}
            externo
            variante="secundario"
            icone="whatsapp"
            data-contato="comercial"
            data-origem={`${ORIGEM} · Ativar função`}
          >
            Chamar a equipe
          </Botao>
        </CartaoVidro>
        <p className="gt-pequeno" style={{ margin: "16px 0 0" }}>
          Atalhos para quem já é cliente, vídeos de treinamento e o upgrade estão na{" "}
          <a className="gt-link" href="/area-do-cliente">
            Área do cliente
          </a>
          .
        </p>
      </Secao>

      <AdiadoAteRolar />
      <Secao nome="mais" espaco="compacta" rotuladaPor="t-mais" className="gt-adiado">
        <h2 id="t-mais" className="sr-only">
          Endereço, redes e vagas
        </h2>
        <div className="gt-contato-fim">
          <CartaoVidro rotulo="Onde estamos">
            <address>
              German Tech
              <br />
              {e.logradouro}, {e.bairro}
              <br />
              {e.cidade} ({e.uf})
            </address>
          </CartaoVidro>
          <CartaoVidro rotulo="Redes">
            <ul className="gt-redes">
              {redesConfirmadas.map((x) => (
                <li key={x.id}>
                  <a href={x.url} target="_blank" rel="noopener">
                    <Icone nome={iconeDaRede[x.id] ?? "externo"} />
                    {x.nome}
                    <small>{x.usuario}</small>
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </li>
              ))}
            </ul>
          </CartaoVidro>
          <CartaoVidro rotulo="Trabalhe conosco">
            <p style={{ margin: "0 0 14px", fontWeight: 600, color: "var(--lavanda-suave)" }}>
              Currículos vão pelo WhatsApp do nosso administrativo, com a mensagem pronta.
            </p>
            <a className="gt-link" href="/trabalhe-conosco">
              Ver como mandar o currículo
            </a>
          </CartaoVidro>
        </div>
      </Secao>
    </>
  );
}
