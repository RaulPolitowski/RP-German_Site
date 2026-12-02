import type { ReactNode } from "react";
import { Botao, type PropsBotao } from "./Botao";
import { linkComercial, type Extra } from "@/lib/comercial";

/**
 * Botão que abre o WhatsApp do COMERCIAL com a origem na mensagem.
 * Ex.: <BotaoComercial origem="Restaurantes e bares · Fecho" assunto={ASSUNTOS.demonstracao}>Falar com o comercial</BotaoComercial>
 */
export function BotaoComercial({
  origem,
  assunto,
  extraMensagem,
  children = "Falar com o comercial",
  ...resto
}: Omit<PropsBotao, "href" | "children"> & { origem: string; assunto: string; extraMensagem?: Extra; children?: ReactNode }) {
  return (
    <Botao href={linkComercial(origem, assunto, extraMensagem)} externo icone="whatsapp" data-contato="comercial" data-origem={origem} {...resto}>
      {children}
    </Botao>
  );
}
