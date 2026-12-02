/**
 * HOME — ESQUELETO DA FUNDAÇÃO. O agente da home substitui cada <Lacuna> pela
 * seção pronta, na ordem do plano ("A home, seção a seção"). Já é real: a
 * abertura (h1 provisório = manchete A, recomendada; decisão 1 pendente), a
 * faixa de prova (só "Desde 2010"), as portas por negócio, o mapa do sistema
 * (componente base) e o fecho padrão.
 * Regras: no máximo 2 <CenaPresa> por página; nada de data-revelar no h1.
 */
import { Fecho } from "@/components/blocos/Fecho";
import { Lacuna } from "@/components/blocos/Lacuna";
import { JsonLd } from "@/components/seo/JsonLd";
import { Botao } from "@/components/marca/Botao";
import { FundoCinema } from "@/components/marca/FundoCinema";
import { MapaDoSistema } from "@/components/marca/MapaDoSistema";
import { Odometro } from "@/components/marca/Odometro";
import { CartaoVidro, Chip, Ganho, TituloCena } from "@/components/marca/pecas";
import { Secao } from "@/components/marca/Secao";
import { mapaDoSistema, numerosPublicados, rota, segmentosPublicados, videoPorId } from "@/lib/dados";
import { aplicativo, siteWeb } from "@/lib/jsonld";
import { metadadosDaRota } from "@/lib/seo";

export const metadata = metadadosDaRota("/");

export default function Inicio() {
  const demo = videoPorId("mG36BchA98g");
  const desde = numerosPublicados.find((n) => n.id === "desde");
  return (
    <>
      <JsonLd dados={[siteWeb(), aplicativo({ descricao: rota("/").descricao, caminho: "/" })]} />

      {/* 1. ABERTURA — o h1 é o conteúdo principal (LCP): não animar a entrada dele */}
      <FundoCinema como="section" grade colchetes animado className="gt-secao" id="abertura">
        <div className="gt-conteudo" style={{ minHeight: "min(78svh, 760px)", display: "grid", alignContent: "center", gap: 28 }}>
          <TituloCena nivel={1} tamanho="pagina" rotulo="German Tech // sistema de gestão" id="titulo-home"
            linhaFina="Caixa, nota fiscal, estoque e financeiro ligados ao iFood, aos marketplaces e à Automação de WhatsApp, com a equipe que configura, migra, treina e atende até as 22h.">
            Tudo do seu negócio <Ganho>num sistema só</Ganho>. E gente de verdade do seu lado.
          </TituloCena>
          <div className="gt-acoes gt-acoes--empilhar">
            <Botao href="/demonstracao" tamanho="grande">Solicite sua demonstração</Botao>
            <Botao href={`/videos/${demo.slug}`} variante="secundario" tamanho="grande" icone="play" extra={demo.duracao}>
              Ver o sistema funcionando
            </Botao>
          </div>
          <Lacuna nome="abertura (efeito)" altura={96}
            oQue="Hero de cinema (protótipo 01): a logo se monta (LogoInline com lâmina), o título sobe da máscara, a corrente de módulos acende; na rolagem a logo voa para o cabeçalho. Manchete final = decisão 1." />
        </div>
      </FundoCinema>

      {/* 2. FAIXA DE PROVA — só número com fonte (numeros.json) */}
      <Secao nome="faixa-de-prova" espaco="compacta" fundo="papel" rotuladaPor="t-prova">
        <h2 id="t-prova" className="sr-only">A German Tech em números</h2>
        <div className="grid gap-5 md:grid-cols-[minmax(0,280px)_1fr] md:items-center">
          {desde && (
            <div className="gt-cartao-claro" data-revelar>
              <span className="gt-cartao-claro__rotulo">{desde.rotulo}</span>
              <span className="gt-cartao-claro__valor">
                <Odometro valor={desde.valor ?? ""} rotulo={desde.texto ?? ""} />
              </span>
              <p className="gt-cartao-claro__nota">Desde 2010</p>
            </div>
          )}
          <Lacuna nome="faixa-de-prova" altura={120}
            oQue="Odômetro com os números da tabela oficial (decisões 2 a 4: empresas atendidas, suporte até 22h, integrações em produção). Até lá, só 'Desde 2010'." />
        </div>
      </Secao>

      {/* 3. QUAL É O SEU NEGÓCIO? */}
      <Secao nome="qual-e-o-seu-negocio" rotuladaPor="t-negocio">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-negocio" rotulo="Soluções por negócio">Qual é o seu negócio?</TituloCena>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {segmentosPublicados.map((s, i) => (
            <li key={s.id} data-revelar data-revelar-atraso={String(Math.min(i + 1, 6))}>
              <CartaoVidro className="h-full">
                <h3 className="gt-titulo gt-titulo--sub" style={{ marginBottom: 8 }}>
                  <a href={s.rota} className="gt-link" style={{ color: "inherit" }}>{s.nome}</a>
                </h3>
                <p className="gt-pequeno" style={{ margin: 0 }}>{s.variedade}</p>
              </CartaoVidro>
            </li>
          ))}
        </ul>
        <div style={{ marginTop: 24 }}>
          <Lacuna nome="qual-e-o-seu-negocio (efeito)" altura={80}
            oQue="Cartões de vidro que acendem no hover, com a capa do vídeo de cada segmento, + o cartão '+ o seu negócio'." />
        </div>
      </Secao>

      {/* 4. TUDO NUM SISTEMA SÓ — mapa do sistema (base) */}
      <Secao nome="tudo-num-sistema-so" fundo="cinema" opcoesCinema={{ grade: false, suave: true }} rotuladaPor="t-mapa">
        <div className="gt-secao__cabeca">
          <TituloCena id="t-mapa" rotulo="Mapa do sistema" linhaFina="Escolha uma parte do sistema: ela acende, mostra o que faz e abre o trecho certo da demonstração.">
            Um sistema. <Ganho>Tudo conectado.</Ganho>
          </TituloCena>
        </div>
        <MapaDoSistema modulos={mapaDoSistema.modulos} video={mapaDoSistema.video} tituloDoVideo={demo.titulo} duracaoDoVideo={demo.duracao} />
        <div style={{ marginTop: 24 }}>
          <Lacuna nome="tudo-num-sistema-so (efeito)" altura={80}
            oQue="Protótipo 02: linhas se desenhando a partir da logo, pulso da corrente, tour automático, prévia de cada módulo (a frente de mídia gera /midia/mapa/<id>.mp4)." />
        </div>
      </Secao>

      {/* 5 a 10 — a construir */}
      <Secao nome="dor-vira-solucao" rotuladaPor="t-dor">
        <h2 id="t-dor" className="sr-only">A dor vira solução</h2>
        <Lacuna nome="dor-vira-solucao" altura={220}
          oQue="'CAIXA FURADO?' vira 'CAIXA QUE FECHA CERTO' em 3 atos, numa <CenaPresa atos={['Dor','Virada','Ganho']}> (protótipo 03): o vermelho treme, a lâmina atravessa, o SeloGanho estoura e a tela real do Painel entra em 3D. Estado final parado com menos movimento." />
      </Secao>

      <Secao nome="canais-que-vendem" fundo="papel" rotuladaPor="t-canais">
        <h2 id="t-canais" className="sr-only">Canais que vendem por você</h2>
        <Lacuna nome="canais-que-vendem" altura={180}
          oQue="iFood, marketplaces, catálogo on-line e Automação de WhatsApp (só integracoes.json com publicar: true), chips sem logo de parceiro dominando, com os vídeos iFood, Marketplaces, Catálogo e Automação." />
      </Secao>

      <Secao nome="o-dia-da-loja" rotuladaPor="t-dia">
        <h2 id="t-dia" className="sr-only">O dia da loja numa tela só</h2>
        <Lacuna nome="o-dia-da-loja" altura={220}
          oQue="Painel do Gestor no computador e no celular: 'Quanto vendeu hoje? Quanto sobrou?'. Telas reais em perspectiva que se abrem e cartões claros saltando (protótipo 04), com a legenda 'exemplo do painel de demonstração'. Vídeos Painel do Gestor e German Tech Mobile." />
      </Secao>

      <Secao nome="gente-de-verdade" fundo="papel" rotuladaPor="t-gente">
        <h2 id="t-gente" className="sr-only">Gente de verdade do seu lado</h2>
        <Lacuna nome="gente-de-verdade" altura={180}
          oQue="Configuração fiscal, migração, treinamento e suporte até 22h, com fotos reais da equipe (acervo/equipe, otimizar para AVIF) e números do suporte com período (só com fonte)." />
      </Secao>

      <Secao nome="veja-funcionando" rotuladaPor="t-veja">
        <h2 id="t-veja" className="sr-only">Veja funcionando</h2>
        <Lacuna nome="veja-funcionando" altura={200}
          oQue="Galeria com prévia muda no hover (protótipo 05) a partir de videos.json, e a faixa de Reels. Prévias e capas: frente de mídia." />
      </Secao>

      <Secao nome="monte-o-seu-pacote" fundo="papel" rotuladaPor="t-pacote">
        <h2 id="t-pacote" className="sr-only">Monte o seu pacote</h2>
        <Lacuna nome="monte-o-seu-pacote" altura={200}
          oQue="Configurador (plano, 'Lado comercial'): negócio, onde vende, o que tira o sono, quantos caixas → pacote recomendado (pacotes.json) + SeloGanho ligado à dor + vídeo do negócio + UM botão 'Quero a proposta do meu pacote' (linkComercial com as respostas em extra). Sem preço." />
      </Secao>

      <Secao nome="clientes" rotuladaPor="t-clientes">
        <h2 id="t-clientes" className="sr-only">Clientes</h2>
        <Lacuna nome="clientes" altura={180}
          oQue="Depoimentos do mesmo porte e de vários segmentos (prints em acervo/depoimentos, inteiros, com autorização), carrossel acessível por teclado e com pausa." />
      </Secao>

      {/* 11. FECHO — texto padrão dos vídeos */}
      <Fecho publico="dois" origem="Home · Fecho" />
    </>
  );
}
