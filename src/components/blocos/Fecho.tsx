import { Botao } from "@/components/marca/Botao";
import { Icone } from "@/components/marca/Icone";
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
            {/* o título fica para o leitor de tela: as duas perguntas já estão nos cartões */}
            <h2 id={idTitulo} className="sr-only">
              Já é cliente? Ainda não é?
            </h2>
            {/* dois cartões da MESMA altura: a pergunta como título, o botão sempre no pé (alinhados) */}
            <div className="gt-fecho__cartoes">
              <div className="gt-vidro gt-fecho__cartao" data-tema="escuro">
                <span className="gt-fecho__icone" aria-hidden="true">
                  <Icone nome="check" />
                </span>
                <h3 className="gt-fecho__pergunta">Já é cliente?</h3>
                <p className="gt-fecho__texto">Chame a nossa equipe para ativar e receber o treinamento gratuito.</p>
                <Botao
                  href={linkComercial(origem, ASSUNTOS.ativarFuncao)}
                  externo
                  variante="secundario"
                  tamanho="grande"
                  icone="whatsapp"
                  className="gt-fecho__botao"
                  data-contato="comercial"
                  data-origem={origem}
                >
                  Chamar a equipe
                </Botao>
              </div>
              <div className="gt-vidro gt-fecho__cartao gt-fecho__cartao--destaque" data-tema="escuro">
                <span className="gt-fecho__icone" aria-hidden="true">
                  <Icone nome="play" />
                </span>
                <h3 className="gt-fecho__pergunta">Ainda não é?</h3>
                <p className="gt-fecho__texto">Solicite sua demonstração.</p>
                <Botao href="/demonstracao" tamanho="grande" className="gt-fecho__botao">
                  Solicite sua demonstração
                </Botao>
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
