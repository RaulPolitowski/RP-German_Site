/**
 * SOBRE (/sobre) — ESQUELETO. Confiança: desde 2010, Toledo (PR), equipe
 * dentro de casa. Sem números sem fonte (só "Desde 2010"). LocalBusiness aqui.
 */
import { CabecaDePagina } from "@/components/blocos/CabecaDePagina";
import { Fecho } from "@/components/blocos/Fecho";
import { Lacuna } from "@/components/blocos/Lacuna";
import { JsonLd } from "@/components/seo/JsonLd";
import { Botao } from "@/components/marca/Botao";
import { Secao } from "@/components/marca/Secao";
import { CartaoVidro, TituloCena } from "@/components/marca/pecas";
import { contatos, rota } from "@/lib/dados";
import { negocioLocal } from "@/lib/jsonld";
import { metadadosDaRota } from "@/lib/seo";

const CAMINHO = "/sobre";
export const metadata = metadadosDaRota(CAMINHO);

export default function Sobre() {
  const r = rota(CAMINHO);
  const e = contatos.empresa.endereco;
  return (
    <>
      <JsonLd dados={negocioLocal()} />
      <CabecaDePagina
        trilha={[{ nome: r.nome, caminho: CAMINHO }]}
        rotulo="Nossa história // desde 2010"
        titulo="Sobre a German Tech"
        linhaFina="Desde 2010 em Toledo (PR), com a equipe que desenvolve, configura, treina e atende dentro de casa."
        acoes={
          <Botao href="/demonstracao" tamanho="grande">
            Solicite sua demonstração
          </Botao>
        }
      />

      <Secao nome="historia" rotuladaPor="t-historia">
        <h2 id="t-historia" className="sr-only">
          Nossa história
        </h2>
        <Lacuna
          nome="historia"
          altura={220}
          oQue="A história desde 17/02/2010 em linguagem simples (sem '17 anos' antes de 17/02/2027 e sem números sem fonte), a equipe dentro de casa e quem lidera (decisão 12 para citar sócios)."
        />
      </Secao>

      <Secao nome="equipe" fundo="papel" rotuladaPor="t-equipe">
        <h2 id="t-equipe" className="sr-only">
          A equipe
        </h2>
        <Lacuna nome="equipe" oQue="Fotos reais da equipe (acervo/equipe; foto nova da equipe a fazer) e as áreas: desenvolvimento, fiscal e tributário, consultoria e suporte." />
      </Secao>

      <Secao nome="onde-estamos" rotuladaPor="t-onde">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-onde" rotulo="Sede">
            Onde estamos
          </TituloCena>
        </div>
        <CartaoVidro style={{ maxWidth: 560 }}>
          <address style={{ fontStyle: "normal", fontWeight: 600, lineHeight: 1.6 }}>
            {e.logradouro}
            <br />
            {e.bairro}, {e.cidade} ({e.uf})
          </address>
        </CartaoVidro>
      </Secao>

      <Fecho publico="dois" origem="Sobre · Fecho" />
    </>
  );
}
