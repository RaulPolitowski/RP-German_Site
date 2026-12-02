/**
 * LINKS (/links) — a página da bio do Instagram (substitui o Linktree).
 * Leve, SEM menu (grupo "livre"), fora do Google (noindex). A mensagem do
 * WhatsApp já sai dizendo "Instagram (links)"; os utm da bio entram sozinhos
 * pela <RastreioDeOrigem>. Botões grandes, um embaixo do outro.
 */
import { Botao } from "@/components/marca/Botao";
import { BotaoComercial } from "@/components/marca/BotaoComercial";
import { FundoCinema } from "@/components/marca/FundoCinema";
import { Logo } from "@/components/marca/Logo";
import { ASSUNTOS } from "@/lib/comercial";
import { redes } from "@/lib/dados";
import { metadadosDaRota } from "@/lib/seo";

export const metadata = metadadosDaRota("/links");

const ORIGEM = "Instagram (links)";

export default function Links() {
  const youtube = redes.find((r) => r.id === "youtube");
  return (
    <FundoCinema como="main" grade colchetes className="min-h-svh" id="conteudo">
      <div style={{ maxWidth: 480, margin: "0 auto", padding: "56px 16px 64px", display: "grid", gap: 14, justifyItems: "center" }}>
        <Logo largura={220} />
        <h1 className="gt-rotulo" style={{ margin: "10px 0 18px", textAlign: "center" }}>
          Sistema de gestão // desde 2010
        </h1>
        <Botao href="/demonstracao" tamanho="grande" bloco>
          Solicite sua demonstração
        </Botao>
        <BotaoComercial origem={ORIGEM} assunto={ASSUNTOS.demonstracao} variante="secundario" tamanho="grande" bloco>
          Falar com o comercial
        </BotaoComercial>
        <Botao href="/videos" variante="secundario" tamanho="grande" icone="play" bloco>
          Ver o sistema funcionando
        </Botao>
        <Botao href="/area-do-cliente" variante="secundario" tamanho="grande" icone="usuario" bloco>
          Área do cliente
        </Botao>
        <Botao href="/trabalhe-conosco" variante="secundario" tamanho="grande" bloco>
          Trabalhe conosco
        </Botao>
        {youtube && (
          <Botao href={youtube.url} externo variante="secundario" tamanho="grande" icone="youtube" bloco>
            Canal no YouTube
          </Botao>
        )}
        <a href="/" className="gt-link gt-pequeno" style={{ marginTop: 18 }}>
          Ir para o site
        </a>
      </div>
    </FundoCinema>
  );
}
