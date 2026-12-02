/**
 * CONTATO (/contato) — um número oficial por setor, com horário. Tudo vem de
 * src/dados/contatos.json (campos com "confirmar": true aguardam a decisão 8).
 */
import { AvisoDeHorario } from "@/components/blocos/AvisoDeHorario";
import { CabecaDePagina } from "@/components/blocos/CabecaDePagina";
import { JsonLd } from "@/components/seo/JsonLd";
import { Botao } from "@/components/marca/Botao";
import { Secao } from "@/components/marca/Secao";
import { CartaoVidro, TituloCena } from "@/components/marca/pecas";
import { linkComercial, linkSetor } from "@/lib/comercial";
import { contatos, rota } from "@/lib/dados";
import { negocioLocal } from "@/lib/jsonld";
import { metadadosDaRota } from "@/lib/seo";

const CAMINHO = "/contato";
const ORIGEM = "Contato";
export const metadata = metadadosDaRota(CAMINHO);

const ASSUNTO: Record<string, string> = {
  comercial: "Quero falar com o comercial.",
  suporte: "Preciso de suporte.",
  financeiro: "Preciso falar com o financeiro.",
  qualidade: "Quero avaliar um atendimento.",
};

export default function Contato() {
  const r = rota(CAMINHO);
  const e = contatos.empresa.endereco;
  const setores = contatos.setores.filter((s) => "whatsapp" in s && s.whatsapp);
  return (
    <>
      <JsonLd dados={negocioLocal()} />
      <CabecaDePagina trilha={[{ nome: r.nome, caminho: CAMINHO }]} rotulo="Contato // por setor" titulo="Fale com a gente" linhaFina="Escolha o setor: cada um tem o seu WhatsApp e o seu horário." />

      <Secao nome="setores" rotuladaPor="t-setores">
        <h2 id="t-setores" className="sr-only">
          Setores
        </h2>
        <ul className="grid gap-4 md:grid-cols-2" style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {setores.map((s) => {
            const whatsapp = "whatsapp" in s ? s.whatsapp : undefined;
            const href = s.id === "comercial" ? linkComercial(ORIGEM, ASSUNTO.comercial) : linkSetor(s.id as "suporte" | "financeiro" | "qualidade", ORIGEM, ASSUNTO[s.id]);
            return (
              <li key={s.id}>
                <CartaoVidro className="h-full" rotulo={s.para} style={{ display: "grid", gap: 14, alignContent: "space-between" }}>
                  <div>
                    <h3 className="gt-titulo gt-titulo--sub" style={{ margin: "0 0 6px" }}>
                      {s.nome}
                    </h3>
                    {s.horario && <p style={{ margin: 0, fontWeight: 600, color: "var(--lavanda-suave)" }}>{s.horario.dias === "todos os dias" ? s.horario.texto : `${s.horario.dias}, ${s.horario.texto}`}</p>}
                    {s.id === "comercial" && <AvisoDeHorario setor="comercial" />}
                  </div>
                  <div className="gt-acoes">
                    <Botao href={href} externo variante={s.id === "comercial" ? "primario" : "secundario"} icone="whatsapp" data-contato={s.id} data-origem={ORIGEM}>
                      WhatsApp {whatsapp?.exibicao}
                    </Botao>
                    {"email" in s && s.email?.valor && (
                      <Botao href={`mailto:${s.email.valor}`} variante="secundario" icone="email">
                        {s.email.valor}
                      </Botao>
                    )}
                  </div>
                </CartaoVidro>
              </li>
            );
          })}
        </ul>
      </Secao>

      <Secao nome="endereco" fundo="papel" rotuladaPor="t-endereco">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-endereco" rotulo="Sede">
            Endereço
          </TituloCena>
        </div>
        <address style={{ fontStyle: "normal", fontWeight: 600, lineHeight: 1.6 }}>
          {e.logradouro}, {e.bairro}
          <br />
          {e.cidade} ({e.uf})
        </address>
      </Secao>
    </>
  );
}
