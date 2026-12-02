/**
 * ÁREA DO CLIENTE (/area-do-cliente) — ESQUELETO. Hub de quem JÁ é cliente:
 * suporte, segunda via do boleto, ativar função nova (treinamento gratuito),
 * novidades e vídeos de treinamento. Botão do cliente: "Chamar a equipe".
 */
import { CabecaDePagina } from "@/components/blocos/CabecaDePagina";
import { Lacuna } from "@/components/blocos/Lacuna";
import { JsonLd } from "@/components/seo/JsonLd";
import { Botao } from "@/components/marca/Botao";
import { Secao } from "@/components/marca/Secao";
import { VideoFacade } from "@/components/marca/VideoFacade";
import { CartaoVidro, TituloCena } from "@/components/marca/pecas";
import { ASSUNTOS, linkComercial, linkSetor } from "@/lib/comercial";
import { rota, videoPorId } from "@/lib/dados";
import { videoObjeto } from "@/lib/jsonld";
import { metadadosDaRota } from "@/lib/seo";

const CAMINHO = "/area-do-cliente";
const ORIGEM = "Área do cliente";
export const metadata = metadadosDaRota(CAMINHO);

export default function AreaDoCliente() {
  const r = rota(CAMINHO);
  const upgrade = videoPorId("eRlwaIgEEQM");
  const atalhos = [
    { titulo: "Preciso de suporte", texto: "Fale com o suporte pelo WhatsApp.", href: linkSetor("suporte", ORIGEM, "Preciso de suporte."), contato: "suporte", rotulo: "Chamar o suporte" },
    { titulo: "Segunda via do boleto", texto: "O financeiro manda a segunda via.", href: linkSetor("financeiro", ORIGEM, "Preciso da segunda via do boleto."), contato: "financeiro", rotulo: "Chamar o financeiro" },
    { titulo: "Ativar uma função nova", texto: "Chame a nossa equipe para ativar e receber o treinamento gratuito.", href: linkComercial(ORIGEM, ASSUNTOS.ativarFuncao), contato: "comercial", rotulo: "Chamar a equipe" },
  ];
  return (
    <>
      <JsonLd dados={videoObjeto(upgrade, CAMINHO)} />
      <CabecaDePagina trilha={[{ nome: r.nome, caminho: CAMINHO }]} rotulo="Já é cliente" titulo="Área do cliente" linhaFina="Suporte, financeiro e funções novas num lugar só." />

      <Secao nome="atalhos" rotuladaPor="t-atalhos">
        <h2 id="t-atalhos" className="sr-only">
          O que você precisa
        </h2>
        <ul className="grid gap-4 md:grid-cols-3" style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {atalhos.map((a) => (
            <li key={a.titulo}>
              <CartaoVidro className="h-full" style={{ display: "grid", gap: 14, alignContent: "space-between" }}>
                <div>
                  <h3 className="gt-titulo gt-titulo--sub" style={{ margin: "0 0 6px" }}>
                    {a.titulo}
                  </h3>
                  <p style={{ margin: 0, fontWeight: 600, color: "var(--lavanda-suave)" }}>{a.texto}</p>
                </div>
                <Botao href={a.href} externo variante="secundario" icone="whatsapp" data-contato={a.contato} data-origem={ORIGEM}>
                  {a.rotulo}
                </Botao>
              </CartaoVidro>
            </li>
          ))}
        </ul>
      </Secao>

      <Secao nome="upgrade" fundo="papel" rotuladaPor="t-upgrade">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-upgrade" rotulo={`Para quem usa o Básico // ${upgrade.duracao}`} linhaFina={upgrade.resumo}>
            Vale a pena o Completo?
          </TituloCena>
        </div>
        <div style={{ maxWidth: 860 }}>
          <VideoFacade id={upgrade.id} titulo={upgrade.titulo} duracao={upgrade.duracao} capa={upgrade.capa} />
        </div>
      </Secao>

      <Secao nome="novidades-e-treinamento" rotuladaPor="t-novidades">
        <h2 id="t-novidades" className="sr-only">
          Novidades e treinamento
        </h2>
        <Lacuna
          nome="novidades-e-treinamento"
          oQue="Link para a página pública de novidades do sistema (URL a confirmar), vídeos de treinamento por função e o acesso ao German Tech Web (contatos.json → sistemas, a confirmar)."
        />
      </Secao>
    </>
  );
}
