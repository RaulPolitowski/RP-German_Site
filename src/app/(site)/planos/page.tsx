/**
 * PLANOS (/planos) — ESQUELETO. Os pacotes do jeito que o dono entende, SEM
 * PREÇO (decisão 9). Nomes e conteúdo a confirmar (decisão 5): pacotes.json.
 */
import { CabecaDePagina } from "@/components/blocos/CabecaDePagina";
import { Fecho } from "@/components/blocos/Fecho";
import { Lacuna } from "@/components/blocos/Lacuna";
import { Botao } from "@/components/marca/Botao";
import { Secao } from "@/components/marca/Secao";
import { CartaoVidro, Chip, TituloCena } from "@/components/marca/pecas";
import { frasesDeValor, pacotes, rota } from "@/lib/dados";
import { metadadosDaRota } from "@/lib/seo";

const CAMINHO = "/planos";
export const metadata = metadadosDaRota(CAMINHO);

export default function Planos() {
  const r = rota(CAMINHO);
  return (
    <>
      <CabecaDePagina
        trilha={[{ nome: r.nome, caminho: CAMINHO }]}
        rotulo="Planos // pacotes"
        titulo="O pacote certo para o seu negócio"
        linhaFina={frasesDeValor[0]}
        acoes={
          <Botao href="/demonstracao" tamanho="grande">
            Solicite sua demonstração
          </Botao>
        }
      />

      <Secao nome="pacotes" rotuladaPor="t-pacotes">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-pacotes" rotulo="Pacotes" linhaFina={frasesDeValor[1]}>
            O que vem em cada pacote
          </TituloCena>
        </div>
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {pacotes.map((p, i) => (
            <li key={p.id} data-revelar data-revelar-atraso={String(Math.min(i + 1, 6))}>
              <CartaoVidro className="h-full" rotulo={p.paraQuem}>
                <h3 style={{ margin: "0 0 12px" }}>
                  <Chip numero={i + 1}>{p.nome}</Chip>
                </h3>
                <p className="gt-vidro__texto" style={{ fontSize: "1rem", fontWeight: 600 }}>
                  {p.resumo}
                </p>
              </CartaoVidro>
            </li>
          ))}
        </ul>
        <div style={{ marginTop: 24 }}>
          <Lacuna
            nome="pacotes (acabamento)"
            altura={90}
            oQue="Tabela única de pacotes (decisão 5), igual em site, vídeos e Instagram; integrações como 'turbinas' que se somam; trecho 0:44 da demonstração ('Os módulos')."
          />
        </div>
      </Secao>

      <Secao nome="monte-o-seu-pacote" fundo="papel" rotuladaPor="t-config">
        <h2 id="t-config" className="sr-only">
          Monte o seu pacote
        </h2>
        <Lacuna
          nome="monte-o-seu-pacote"
          altura={200}
          oQue="O configurador (o mesmo da home): negócio, onde vende, o que tira o sono, quantos caixas → pacote recomendado e o botão 'Quero a proposta do meu pacote'."
        />
      </Secao>

      <Secao nome="instalado-ou-na-nuvem" rotuladaPor="t-nuvem">
        <h2 id="t-nuvem" className="sr-only">
          Instalado ou na nuvem
        </h2>
        <Lacuna
          nome="instalado-ou-na-nuvem"
          oQue="German Tech Desktop (instalado) × German Tech Web (na nuvem): para quem é cada um, sem jargão; backup (na Web é automático; no instalado vai para a nuvem DA EMPRESA)."
        />
      </Secao>

      <Secao nome="como-funciona-o-investimento" fundo="papel" rotuladaPor="t-invest">
        <h2 id="t-invest" className="sr-only">
          Como funciona o investimento
        </h2>
        <Lacuna
          nome="como-funciona-o-investimento"
          oQue="Sem preço: 'você paga pelo que usa', 'ative o resto quando crescer'; a calculadora 'quanto você perde hoje' (o dono digita os próprios números); treinamento gratuito (decisão 7)."
        />
      </Secao>

      <Fecho publico="dois" origem="Planos · Fecho" />
    </>
  );
}
