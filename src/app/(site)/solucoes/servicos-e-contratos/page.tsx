/**
 * SERVIÇOS E CONTRATOS (/solucoes/servicos-e-contratos). Texto:
 * C:\temp\site-2027\conteudo\servicos-e-contratos.md. Segmentos: oficina
 * mecânica, auto elétrica, assistência técnica, locação de máquinas e
 * equipamentos, manutenção mensal e prestador de serviço (nada de academia nem
 * locação de festas). Contratos: só o que a tela registra, nada de "validade
 * jurídica". O vídeo dos Contratos abre falando com quem já é cliente: aqui o
 * player começa em 0:10 ("Onde o dinheiro escapa").
 * Padrões seguros (pendencias.md): sem a Agenda (44); NFS-e sem dizer cobertura
 * de municípios (42); sem depoimento (55).
 */
import { Fecho } from "@/components/blocos/Fecho";
import { Ganho, Rotulo } from "@/components/marca/pecas";
import { JsonLd } from "@/components/seo/JsonLd";
import { PacoteRecomendado } from "@/components/paginas-negocio/Pacote";
import {
  Abertura,
  AntesEAgora,
  BotaoDemonstracao,
  BotaoQueroVer,
  Dores,
  Equipe,
  Funcoes,
  Palco,
  Perguntas,
  SecaoDeVideo,
  Bloco,
} from "@/components/paginas-negocio/Secoes";
import { BotaoVideo } from "@/components/paginas-negocio/Video";
import { capaDo, capitulos, refVideo } from "@/components/paginas-negocio/apoio";
import { rota, videoPorId } from "@/lib/dados";
import { aplicativo, videoObjeto } from "@/lib/jsonld";
import { RevelarAoRolar } from "@/components/paginas-negocio/Revelar";
import { metadadosDaRota } from "@/lib/seo";

const CAMINHO = "/solucoes/servicos-e-contratos";
const ORIGEM = "Serviços e contratos";
const DESCRICAO = "Ordem de serviço, nota de serviço, contratos com assinatura pelo celular e cobrança todo mês. Para oficina, assistência técnica e locação.";

export const metadata = metadadosDaRota(CAMINHO, {
  titulo: "Sistema para oficina e ordem de serviço",
  descricao: DESCRICAO,
  imagem: { url: "/og/servicos-e-contratos.jpg", width: 1200, height: 630, alt: "Sistema para serviços e contratos da German Tech" },
});

const CONTRATOS = "oY9yrr85Mu0";
const DEMO = "mG36BchA98g";
const MOBILE = "zQG1wOX-zOc";
const EMISSOR = "OnidRiId4PE";
const AUTOMACAO = "trX3cZBg-J0";
/** o vídeo começa falando com quem já é cliente ("Vocês pediram") */
const INICIO_CONTRATOS = 10;

export default function ServicosEContratos() {
  const r = rota(CAMINHO);
  return (
    <div className="pn-pagina">
      <RevelarAoRolar />
      <JsonLd dados={aplicativo({ nome: "German Tech para serviços e contratos", descricao: DESCRICAO, caminho: CAMINHO })} />
      {[CONTRATOS, DEMO, MOBILE, EMISSOR, AUTOMACAO].map((id) => (
        <JsonLd key={id} dados={videoObjeto(videoPorId(id), CAMINHO)} />
      ))}

      <Abertura
        trilha={{ nome: r.nome, caminho: CAMINHO }}
        rotulo={<Rotulo>Soluções // Serviços e contratos</Rotulo>}
        pergunta={
          <>
            Quanto dinheiro escapa num contrato no papel, <strong>numa cobrança que ninguém lançou?</strong>
          </>
        }
        tituloLongo
        titulo={
          <>
            Sistema para oficina, assistência e locação: ordem de serviço, contrato e <Ganho>cobrança em dia</Ganho>
          </>
        }
        apoio="A ordem de serviço sai no PDF, o contrato é assinado pelo celular e a cobrança entra todo mês sozinha. E a nota de serviço sai no mesmo caminho."
        acoes={
          <>
            <BotaoDemonstracao />
            <BotaoVideo video={refVideo(CONTRATOS, INICIO_CONTRATOS)} texto="Ver funcionando" tamanho="grande" extra="2:23" />
          </>
        }
        palco={<Palco principal="contratos-revisar-e-assinar" virada={{ dor: "Contrato na gaveta?", ganho: "Contrato sem papelada" }} />}
        variedade={[
          "Oficina mecânica",
          "Auto elétrica",
          "Assistência técnica",
          "Locação de máquinas e equipamentos",
          "Manutenção mensal",
          "Prestador de serviço",
          "+ o seu serviço",
        ]}
      />

      <Dores
        rotulo="Onde o dinheiro escapa"
        titulo={
          <>
            Serviço feito, <Ganho>dinheiro no caixa</Ganho>
          </>
        }
        itens={[
          {
            dor: "Ordem de serviço no papel?",
            solucao: "A OS registra o problema e o serviço feito, e o PDF sai na hora, até pelo celular.",
            ganho: "Serviço registrado",
          },
          {
            dor: "Equipamento voltou com defeito?",
            solucao: "Retirada e devolução conferidas item por item. Atraso, conserto e reposição já somados para cobrar.",
            ganho: "Devolução conferida",
          },
          {
            dor: "Cobrança que ninguém lançou?",
            solucao: "Contrato mensal: as cobranças entram sozinhas no contas a receber, todo mês, e podem sair com boleto.",
            ganho: "Cobrança que não se esquece",
          },
          {
            dor: "Contrato perdido na gaveta?",
            solucao: "Modelos prontos ou o seu contrato do Word, preenchido sozinho e assinado pelo celular.",
            ganho: "Contrato sem papelada",
          },
          {
            dor: "Cliente esquece o vencimento?",
            solucao: "Lembrete antes do vencimento pelo WhatsApp em um clique, ou sozinho com a Automação de WhatsApp.",
            ganho: "Cliente lembrado sem você lembrar",
          },
        ]}
        acao={<BotaoQueroVer />}
      />

      <Funcoes
        fundo="papel"
        colunas={3}
        rotulo="Funções"
        titulo={
          <>
            Do orçamento à cobrança, <Ganho>tudo ligado</Ganho>
          </>
        }
        grupos={[
          {
            titulo: "Ordem de serviço e nota",
            icone: "nota",
            itens: [
              "Orçamento e ordem de serviço com o problema e o serviço executado, e o PDF na hora.",
              "OS, pedido e orçamento também pelo celular, no app German Tech Mobile (com o German Tech em nuvem).",
              "Nota fiscal de serviço (NFS-e) no mesmo caminho: serviço, tomador, pagamento e salvar.",
            ],
            video: refVideo(DEMO, 300),
          },
          {
            titulo: "Contratos",
            icone: "contrato",
            itens: [
              "Modelos prontos (locação, manutenção, mensalidade, prestação de serviço) ou o seu, importado do Word.",
              "Cláusulas que você liga e desliga: caução, diária de atraso, reajuste.",
              "Assinatura pelo celular: o cliente recebe o link, confirma nome e CPF e assina com o dedo. O comprovante sai em PDF, com data, hora e o código do documento.",
              "Retirada e devolução conferidas item por item.",
            ],
            video: refVideo(CONTRATOS, 62),
          },
          {
            titulo: "Cobrança",
            icone: "financeiro",
            itens: [
              "Contrato mensal: as cobranças entram sozinhas no contas a receber e podem sair com boleto.",
              "Boleto nos principais bancos; no Sicredi, com Pix.",
              "Lembrete antes do vencimento pelo WhatsApp e por e-mail, direto da cobrança.",
              "“Precisa de atenção” logo ao abrir os contratos, e o histórico de cada um.",
            ],
            video: refVideo(CONTRATOS, 92),
          },
        ]}
      />

      <AntesEAgora
        titulo="A betoneira voltou. E a diária de atraso?"
        exemplo="Exemplo com dados fictícios de uma locadora de máquinas."
        antes={["Contrato no papel, assinatura no balcão.", "A betoneira volta 3 dias depois, com a roda quebrada.", "Ninguém lança o atraso nem o conserto."]}
        agora={["O cliente assina no celular.", "Na devolução, a conferência item por item já soma os 3 dias e o conserto.", "A cobrança está pronta."]}
        ganho="Cobrança que não se esquece"
      />

      <SecaoDeVideo
        rotulo="Vídeo"
        titulo={
          <>
            Contrato assinado no celular, <Ganho>cobrança todo mês</Ganho>
          </>
        }
        videos={[
          {
            video: refVideo(CONTRATOS, INICIO_CONTRATOS),
            capa: capaDo(CONTRATOS),
            capitulos: capitulos(CONTRATOS, [
              [10, "Onde o dinheiro escapa"],
              [24, "Do seu jeito, para qualquer negócio"],
              [45, "Na prática: locação de equipamentos"],
              [62, "Assinatura pelo celular"],
              [77, "Retirada e devolução"],
              [92, "Contrato mensal e cobranças"],
              [112, "Tudo sob controle"],
            ]),
          },
        ]}
        apoio={[
          {
            video: refVideo(DEMO, 300),
            capa: capaDo(DEMO),
            titulo: "Orçamento e ordem de serviço",
            resumo: "Na demonstração completa, do orçamento à OS com o PDF.",
          },
          {
            video: refVideo(MOBILE, 112),
            capa: capaDo(MOBILE),
            titulo: "OS pelo celular",
            resumo: "Ordem de serviço, pedido e orçamento no app German Tech Mobile.",
          },
          { video: refVideo(EMISSOR, 65), capa: capaDo(EMISSOR), titulo: "Nota de serviço", resumo: "A NFS-e no mesmo caminho da venda, também pelo celular." },
          {
            video: refVideo(AUTOMACAO, 51),
            capa: capaDo(AUTOMACAO),
            titulo: "Cobrança pelo WhatsApp",
            resumo: "Lembrete e cobrança saindo sozinhos, sem você ligar para ninguém.",
          },
        ]}
      />

      <PacoteRecomendado
        titulo={
          <>
            Do tamanho <Ganho>do seu serviço</Ganho>
          </>
        }
        texto={["A oficina de bairro e a locadora com muitas máquinas não precisam do mesmo pacote.", "Valor sob medida. Você paga pelo que usa."]}
        opcoes={[
          { pacote: "basico", texto: "Ordem de serviço, orçamento, caixa e nota de serviço. Para quem está começando." },
          { pacote: "completo", destaque: true, texto: "Tudo do Básico + contratos, financeiro, boletos e o Painel do Gestor completo." },
          { pacote: "premium", texto: "Tudo do Completo + Automação de WhatsApp: lembrete de vencimento e cobrança saindo sozinhos." },
        ]}
        origem={ORIGEM}
        especialista="serviços"
        segmentoConfigurador="servicos"
      />

      <Equipe
        titulo={
          <>
            O seu contrato, <Ganho>do seu jeito</Ganho>
          </>
        }
        itens={[
          { icone: "contrato", texto: "A nossa equipe ajuda a montar o seu modelo de contrato a partir do seu Word." },
          { icone: "nota", texto: "A nota de serviço fica configurada pela nossa equipe, com você." },
          { icone: "fone", texto: "Treinamento gratuito e suporte todo dia até as 22h." },
        ]}
        foto="equipe-suporte-2"
      />

      <Perguntas
        rotulo="Perguntas de prestador de serviço"
        titulo="O que todo dono pergunta antes"
        itens={[
          {
            pergunta: "Sou pequeno. Preciso disso?",
            resposta: "Tem pacote para quem está começando. Comece com a ordem de serviço e a nota, e ative contratos e cobrança quando precisar.",
          },
          { pergunta: "Meu contrato é diferente dos outros.", resposta: "Importe o seu do Word e ligue só as cláusulas que você usa." },
          {
            pergunta: "Meu cliente não vai assinar no celular.",
            resposta:
              "Ele recebe um link, confirma nome e CPF e assina com o dedo. Não precisa instalar nada. E, se preferir, o contrato também pode ser assinado no papel, no balcão.",
          },
          {
            pergunta: "A nota de serviço da minha cidade é complicada.",
            resposta: "A NFS-e sai no mesmo caminho da venda, e a nossa equipe configura com você.",
          },
          { pergunta: "Cobrar constrange.", resposta: "O lembrete sai pelo WhatsApp antes do vencimento, sem você ligar para ninguém." },
        ]}
      />

      <Bloco>
        <Fecho publico="novos" origem={`${ORIGEM} · Fecho`} />
      </Bloco>
    </div>
  );
}
