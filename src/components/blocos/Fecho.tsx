import { Botao } from "@/components/marca/Botao";
import { BotaoComercial } from "@/components/marca/BotaoComercial";
import { CamadasDeCinema } from "@/components/marca/FundoCinema";
import { Logo } from "@/components/marca/Logo";
import { ASSUNTOS, linkComercial } from "@/lib/comercial";

/**
 * FECHO PADRÃO (o mesmo dos vídeos), palavra por palavra — não reescrever.
 *
 * - dois públicos (home, funções, integrações, planos, suporte):
 *   "Já é cliente? Chame a nossa equipe para ativar e receber o treinamento
 *    gratuito. Ainda não é? Solicite sua demonstração."
 * - só quem ainda não é cliente (páginas de segmento e demonstração):
 *   "Quer ver tudo isso funcionando no seu negócio? Solicite sua demonstração."
 *
 * `origem` vai na mensagem do WhatsApp ("Restaurantes e bares · Fecho").
 */
export function Fecho({ publico = "dois", origem }: { publico?: "dois" | "novos"; origem: string }) {
  const idTitulo = `fecho-${publico}`;
  return (
    <section className="gt-secao gt-cinema" data-tema="escuro" data-fundo="cinema" data-secao="fecho" aria-labelledby={idTitulo}>
      <CamadasDeCinema grade colchetes />
      <div className="gt-conteudo" style={{ textAlign: "center", display: "grid", justifyItems: "center", gap: 28 }}>
        <Logo largura={220} />
        {publico === "dois" ? (
          <>
            <h2 id={idTitulo} className="gt-titulo gt-titulo--secao" style={{ maxWidth: "22ch" }}>
              Já é cliente? Ainda não é?
            </h2>
            <div className="grid gap-4 md:grid-cols-2" style={{ maxWidth: 880, width: "100%", textAlign: "left" }}>
              <div className="gt-vidro" data-tema="escuro">
                <p className="gt-vidro__texto">
                  <strong>Já é cliente?</strong> Chame a nossa equipe para ativar e receber o treinamento gratuito.
                </p>
                <div className="gt-acoes" style={{ marginTop: 18 }}>
                  <Botao
                    href={linkComercial(origem, ASSUNTOS.ativarFuncao)}
                    externo
                    variante="secundario"
                    icone="whatsapp"
                    data-contato="comercial"
                    data-origem={origem}
                  >
                    Chamar a equipe
                  </Botao>
                </div>
              </div>
              <div className="gt-vidro" data-tema="escuro">
                <p className="gt-vidro__texto">
                  <strong>Ainda não é?</strong> Solicite sua demonstração.
                </p>
                <div className="gt-acoes" style={{ marginTop: 18 }}>
                  <Botao href="/demonstracao">Solicite sua demonstração</Botao>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <h2 id={idTitulo} className="gt-titulo gt-titulo--secao" style={{ maxWidth: "24ch" }}>
              Quer ver tudo isso funcionando no seu negócio?
            </h2>
            <div className="gt-acoes" style={{ justifyContent: "center" }}>
              <Botao href="/demonstracao" tamanho="grande">
                Solicite sua demonstração
              </Botao>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

/**
 * FECHO DAS PÁGINAS DE PRODUTO contratado à parte do German Tech (Atendente de
 * IA, Atendimento em equipe). Mesma moldura do fecho padrão, mas a pergunta é a
 * do produto e o botão abre o WhatsApp do COMERCIAL com a origem: a página
 * /demonstracao mostra o sistema German Tech, não esses produtos. A pergunta e
 * o texto do botão são os mesmos do vídeo do produto.
 */
export function FechoDoProduto({ pergunta, botao, origem, assunto }: { pergunta: string; botao: string; origem: string; assunto: string }) {
  const idTitulo = "fecho-produto";
  return (
    <section className="gt-secao gt-cinema" data-tema="escuro" data-fundo="cinema" data-secao="fecho" aria-labelledby={idTitulo}>
      <CamadasDeCinema grade colchetes />
      <div className="gt-conteudo" style={{ textAlign: "center", display: "grid", justifyItems: "center", gap: 28 }}>
        <Logo largura={220} />
        <h2 id={idTitulo} className="gt-titulo gt-titulo--secao" style={{ maxWidth: "24ch" }}>
          {pergunta}
        </h2>
        <div className="gt-acoes" style={{ justifyContent: "center" }}>
          <BotaoComercial origem={origem} assunto={assunto} tamanho="grande">
            {botao}
          </BotaoComercial>
        </div>
      </div>
    </section>
  );
}
