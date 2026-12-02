/**
 * PRIVACIDADE (/privacidade) — ESQUELETO. Texto LEGAL: escrever com o Raul (e
 * o jurídico) e publicar antes de qualquer formulário ir ao ar. Texto legal
 * NUNCA anima.
 */
import { CabecaDePagina } from "@/components/blocos/CabecaDePagina";
import { Lacuna } from "@/components/blocos/Lacuna";
import { Secao } from "@/components/marca/Secao";
import { rota } from "@/lib/dados";
import { metadadosDaRota } from "@/lib/seo";

const CAMINHO = "/privacidade";
export const metadata = metadadosDaRota(CAMINHO);

export default function Privacidade() {
  const r = rota(CAMINHO);
  return (
    <>
      <CabecaDePagina trilha={[{ nome: r.nome, caminho: CAMINHO }]} rotulo="LGPD" titulo="Política de privacidade" />
      <Secao nome="politica" rotuladaPor="t-politica">
        <h2 id="t-politica" className="sr-only">
          Texto da política
        </h2>
        <Lacuna
          nome="politica"
          altura={320}
          oQue="Quem é o controlador (razão social e CNPJ: contatos.json, a confirmar) e o encarregado; quais dados o site recebe (formulário de demonstração: nome, WhatsApp, negócio, cidade; mensagens de WhatsApp); para quê; por quanto tempo; direitos do titular. O site não usa cookie de rastreio nem ferramenta que segue a pessoa entre sites; o YouTube só carrega quando a pessoa clica no vídeo (youtube-nocookie)."
        />
      </Secao>
    </>
  );
}
