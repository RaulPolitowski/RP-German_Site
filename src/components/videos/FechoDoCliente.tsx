import { Botao } from "@/components/marca/Botao";
import { CamadasDeCinema } from "@/components/marca/FundoCinema";
import { Logo } from "@/components/marca/Logo";
import { ASSUNTOS, linkComercial } from "@/lib/comercial";

/**
 * FECHO DE QUEM JÁ É CLIENTE (Área do cliente, vídeo do upgrade). Mesmo texto
 * fixo do fecho de dois públicos, só a metade do cliente:
 * "Já é cliente? Chame a nossa equipe para ativar e receber o treinamento
 * gratuito." + "Chamar a equipe". Linha pequena para quem caiu aqui por engano.
 * "Chamar a equipe" vai para o comercial (pendência 22, padrão).
 */
export function FechoDoCliente({ origem, assunto = ASSUNTOS.ativarFuncao }: { origem: string; assunto?: string }) {
  return (
    <section className="gt-secao gt-cinema" data-tema="escuro" data-fundo="cinema" data-secao="fecho" aria-labelledby="fecho-cliente">
      <CamadasDeCinema grade colchetes />
      <div className="gt-conteudo" style={{ textAlign: "center", display: "grid", justifyItems: "center", gap: 26 }}>
        <Logo largura={220} />
        <h2 id="fecho-cliente" className="gt-titulo gt-titulo--secao" style={{ maxWidth: "22ch" }}>
          Já é cliente?
        </h2>
        <p className="gt-destaque" style={{ margin: 0, maxWidth: "44ch" }}>
          Chame a nossa equipe para ativar e receber o treinamento gratuito.
        </p>
        <div className="gt-acoes" style={{ justifyContent: "center" }}>
          <Botao href={linkComercial(origem, assunto)} externo tamanho="grande" icone="whatsapp" data-contato="comercial" data-origem={origem}>
            Chamar a equipe
          </Botao>
        </div>
        <p className="gt-pequeno" style={{ margin: 0 }}>
          Ainda não é cliente?{" "}
          <a href="/demonstracao" className="gt-link">
            Solicite sua demonstração
          </a>
        </p>
      </div>
    </section>
  );
}
