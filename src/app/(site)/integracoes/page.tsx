/**
 * INTEGRAÇÕES (/integracoes) — ESQUELETO. Só o que o cliente JÁ PODE USAR
 * (integracoes.json com publicar: true; decisão 6). Logo de parceiro nunca
 * domina nem anima. Fase 2: uma página por integração (/integracoes/ifood…).
 */
import { CabecaDePagina } from "@/components/blocos/CabecaDePagina";
import { Fecho } from "@/components/blocos/Fecho";
import { Lacuna } from "@/components/blocos/Lacuna";
import { Botao } from "@/components/marca/Botao";
import { Secao } from "@/components/marca/Secao";
import { CartaoVidro, TituloCena } from "@/components/marca/pecas";
import { integracoesPublicadas, rota } from "@/lib/dados";
import { metadadosDaRota } from "@/lib/seo";

const CAMINHO = "/integracoes";
export const metadata = metadadosDaRota(CAMINHO);

export default function Integracoes() {
  const r = rota(CAMINHO);
  return (
    <>
      <CabecaDePagina
        trilha={[{ nome: r.nome, caminho: CAMINHO }]}
        rotulo="Integrações // em produção"
        titulo="O seu sistema ligado a onde você vende"
        linhaFina="iFood, marketplaces, maquininha, bancos e a sua loja on-line conversando com o caixa, o estoque e o financeiro."
        acoes={
          <Botao href="/demonstracao" tamanho="grande">
            Solicite sua demonstração
          </Botao>
        }
      />

      <Secao nome="lista" rotuladaPor="t-lista">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-lista" rotulo="Disponíveis hoje">
            Integrações em produção
          </TituloCena>
        </div>
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {integracoesPublicadas.map((it, i) => (
            <li key={it.id} data-revelar data-revelar-atraso={String(Math.min(i + 1, 6))}>
              <CartaoVidro className="h-full">
                <h3 className="gt-titulo gt-titulo--sub" style={{ margin: "0 0 8px" }}>
                  {it.nome}
                </h3>
                <p style={{ margin: 0, fontWeight: 600, color: "var(--lavanda-suave)" }}>{it.resumo}</p>
                {"provedores" in it && it.provedores && (
                  <p className="gt-pequeno" style={{ margin: "10px 0 0" }}>
                    {it.provedores.join(" · ")}
                  </p>
                )}
              </CartaoVidro>
            </li>
          ))}
        </ul>
      </Secao>

      <Secao nome="como-funciona" fundo="papel" rotuladaPor="t-como">
        <h2 id="t-como" className="sr-only">
          Como funciona
        </h2>
        <Lacuna
          nome="como-funciona"
          oQue="Por categoria (delivery, marketplaces, pagamento, bancos, venda própria): o pedido entra sozinho → estoque → nota → financeiro, com o vídeo de cada uma (videos.json) e o pacote em que vem."
        />
      </Secao>

      <Fecho publico="dois" origem="Integrações · Fecho" />
    </>
  );
}
