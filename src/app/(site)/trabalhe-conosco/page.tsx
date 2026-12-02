/**
 * TRABALHE CONOSCO (/trabalhe-conosco) — ESQUELETO.
 * Currículo vai para o e-mail do RH (decisão 8) — NUNCA para o celular pessoal
 * do Raul e NUNCA por formulário que finge enviar. Cada vaga ABERTA ganha um
 * JobPosting (jsonld.vaga); tirar quando a vaga fechar.
 */
import { CabecaDePagina } from "@/components/blocos/CabecaDePagina";
import { Lacuna } from "@/components/blocos/Lacuna";
import { Secao } from "@/components/marca/Secao";
import { rota } from "@/lib/dados";
import { metadadosDaRota } from "@/lib/seo";

const CAMINHO = "/trabalhe-conosco";
export const metadata = metadadosDaRota(CAMINHO);

export default function TrabalheConosco() {
  const r = rota(CAMINHO);
  return (
    <>
      <CabecaDePagina trilha={[{ nome: r.nome, caminho: CAMINHO }]} rotulo="Vagas // Toledo (PR)" titulo="Trabalhe conosco" linhaFina="Desenvolvimento, suporte, fiscal e comercial: a equipe da German Tech é toda dentro de casa." />

      <Secao nome="por-que" rotuladaPor="t-porque">
        <h2 id="t-porque" className="sr-only">
          Por que trabalhar aqui
        </h2>
        <Lacuna nome="por-que" oQue="Como é trabalhar na German Tech, com fotos reais da equipe (acervo/equipe). Sem números sem fonte." />
      </Secao>

      <Secao nome="vagas" fundo="papel" rotuladaPor="t-vagas">
        <h2 id="t-vagas" className="sr-only">
          Vagas abertas
        </h2>
        <Lacuna nome="vagas" oQue="Lista das vagas abertas (cada uma com JobPosting) e, quando não houver, o convite para o banco de currículos." />
      </Secao>

      <Secao nome="como-enviar" rotuladaPor="t-enviar">
        <h2 id="t-enviar" className="sr-only">
          Como enviar o currículo
        </h2>
        <Lacuna nome="como-enviar" oQue="O e-mail do RH (contatos.json → setor 'rh', a confirmar) e o aviso de privacidade (link para /privacidade). Pendente da decisão 8." />
      </Secao>
    </>
  );
}
