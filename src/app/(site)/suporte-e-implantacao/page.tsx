/**
 * SUPORTE E IMPLANTAÇÃO (/suporte-e-implantacao) — ESQUELETO. Derruba a
 * objeção "e depois?": configuração fiscal, migração, treinamento e suporte
 * até 22h. Números do suporte só com fonte e período (numeros.json).
 */
import { CabecaDePagina } from "@/components/blocos/CabecaDePagina";
import { Fecho } from "@/components/blocos/Fecho";
import { Lacuna } from "@/components/blocos/Lacuna";
import { Botao } from "@/components/marca/Botao";
import { Secao } from "@/components/marca/Secao";
import { CartaoVidro, TituloCena } from "@/components/marca/pecas";
import { rota, setor } from "@/lib/dados";
import { metadadosDaRota } from "@/lib/seo";

const CAMINHO = "/suporte-e-implantacao";
export const metadata = metadadosDaRota(CAMINHO);

export default function SuporteEImplantacao() {
  const r = rota(CAMINHO);
  const setores = [setor("comercial"), setor("suporte")];
  return (
    <>
      <CabecaDePagina
        trilha={[{ nome: r.nome, caminho: CAMINHO }]}
        rotulo="Suporte // implantação"
        titulo="Você não fica sozinho"
        linhaFina="A nossa equipe configura a parte fiscal, traz os seus dados do sistema antigo, treina você e atende todo dia até as 22h."
        acoes={
          <Botao href="/demonstracao" tamanho="grande">
            Solicite sua demonstração
          </Botao>
        }
      />

      <Secao nome="o-que-a-equipe-faz" rotuladaPor="t-equipe">
        <h2 id="t-equipe" className="sr-only">
          O que a equipe faz por você
        </h2>
        <Lacuna
          nome="o-que-a-equipe-faz"
          altura={200}
          oQue="Os 4 passos: configuração fiscal por especialista, migração dos dados do sistema antigo, treinamento gratuito (decisão 7) e suporte pelo WhatsApp. Vídeo: demonstração no trecho 0:18 ('Nossa equipe e o suporte')."
        />
      </Secao>

      <Secao nome="horarios" fundo="papel" rotuladaPor="t-horarios">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-horarios" rotulo="Horários">
            Quando a gente atende
          </TituloCena>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {setores.map((s) => (
            <CartaoVidro key={s.id} rotulo={s.para}>
              <h3 className="gt-titulo gt-titulo--sub" style={{ margin: "0 0 6px" }}>
                {s.nome}
              </h3>
              {s.horario && (
                <p style={{ margin: 0, fontWeight: 600 }}>
                  {s.horario.dias === "todos os dias" ? s.horario.texto : `${s.horario.dias}, ${s.horario.texto}`}
                </p>
              )}
            </CartaoVidro>
          ))}
        </div>
      </Secao>

      <Secao nome="equipe" rotuladaPor="t-fotos">
        <h2 id="t-fotos" className="sr-only">
          A equipe
        </h2>
        <Lacuna
          nome="equipe"
          oQue="Fotos reais da equipe (acervo/equipe, otimizar para AVIF/WebP no tamanho certo) e as áreas: desenvolvimento, fiscal, consultoria e suporte."
        />
      </Secao>

      <Secao nome="perguntas-frequentes" fundo="papel" rotuladaPor="t-faq">
        <h2 id="t-faq" className="sr-only">
          Perguntas frequentes
        </h2>
        <Lacuna
          nome="perguntas-frequentes"
          oQue="As perguntas de src/dados/faq.json DEPOIS da revisão (itens com 'revisar'), em sanfona acessível, com FAQPage (jsonld.perguntasFrequentes) só porque estão visíveis."
        />
      </Secao>

      <Fecho publico="dois" origem="Suporte e implantação · Fecho" />
    </>
  );
}
