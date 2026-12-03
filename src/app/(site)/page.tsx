/**
 * HOME — as 12 seções do home.md (C:\temp\site-2027\conteudo\home.md), na ordem
 * do plano: abertura, faixa de prova, qual é o seu negócio, mapa do sistema,
 * dor → solução, canais, o dia da loja, gente de verdade, veja funcionando,
 * monte o seu pacote, clientes e o fecho padrão.
 * Efeitos dos protótipos aprovados (motion\prototipos 01 a 05) em src/components/home/.
 * Regras: 2 cenas presas (dor → solução e o Painel); nada de vídeo antes do clique
 * ou do hover; "menos movimento" = estado final; o h1 não usa data-revelar.
 */
import "@/components/home/home.css";
import type { Metadata } from "next";
import { Suspense } from "react";
import { Fecho } from "@/components/blocos/Fecho";
import { Configurador } from "@/components/comercial/Configurador";
import { Abertura } from "@/components/home/Abertura";
import { CabecaDeSecao } from "@/components/home/CabecaDeSecao";
import { Canais } from "@/components/home/Canais";
import { Clientes } from "@/components/home/Clientes";
import { DorSolucao } from "@/components/home/DorSolucao";
import { FaixaDeProva } from "@/components/home/FaixaDeProva";
import { Galeria, type CartaoDaGaleria } from "@/components/home/Galeria";
import { Gente } from "@/components/home/Gente";
import { BotaoDeVideo } from "@/components/home/LinkDeVideo";
import { MapaVivo } from "@/components/home/MapaVivo";
import { Painel } from "@/components/home/Painel";
import { PlayerDaPagina } from "@/components/home/PlayerDaPagina";
import { Portas } from "@/components/home/Portas";
import { FILTROS_GALERIA, GALERIA, MODULOS, PRINTS, PRINTS_LIBERADOS, destinoDeVideo } from "@/components/home/conteudo";
import { Botao } from "@/components/marca/Botao";
import type { CapaDoVideo } from "@/components/marca/ImagemDaCapa";
import { Icone } from "@/components/marca/Icone";
import { Secao } from "@/components/marca/Secao";
import { Ganho } from "@/components/marca/pecas";
import { JsonLd } from "@/components/seo/JsonLd";
import { redes, rota, videoPorId } from "@/lib/dados";
import { ConviteRedes } from "@/components/blocos/ConviteRedes";
import { aplicativo, siteWeb, videoObjeto } from "@/lib/jsonld";
import { metadadosDaRota } from "@/lib/seo";

// o GSAP da home só serve a efeitos de rolagem: carrega na 1ª interação (src/movimento/carregar.ts)
export const metadata: Metadata = { ...metadadosDaRota("/"), other: { "gt-movimento": "na-interacao" } };

export default function Inicio() {
  const demo = videoPorId("mG36BchA98g");
  const demoCompleta = destinoDeVideo(demo.id, 0);
  const youtube = redes.find((r) => r.id === "youtube")?.url ?? "https://www.youtube.com/@germantechsistemas";

  // a galeria só leva ao navegador o que o cartão mostra
  const cartoes: CartaoDaGaleria[] = GALERIA.map((g) => {
    const v = videoPorId(g.id);
    return {
      id: g.id,
      titulo: g.titulo,
      duracao: v.duracao,
      inicio: g.inicio,
      filtros: g.filtros,
      capa: (v.capa as CapaDoVideo | null) ?? null,
      previa: v.previa ?? null,
    };
  });

  return (
    <>
      <JsonLd dados={[siteWeb(), aplicativo({ descricao: rota("/").descricao, caminho: "/" }), videoObjeto(demo, "/")]} />

      {/* 1. ABERTURA — o h1 é o conteúdo principal (LCP) */}
      <Abertura demo={demo} />

      {/* 2. FAIXA DE PROVA */}
      <Suspense fallback={null}>
        <FaixaDeProva />
      </Suspense>

      {/* 2b. ACOMPANHE A GERMAN TECH — convite ao canal do YouTube e ao Instagram, logo na 2ª tela */}
      <Suspense fallback={null}>
        <ConviteRedes origem="home" />
      </Suspense>

      {/* 3. QUAL É O SEU NEGÓCIO? */}
      <Suspense fallback={null}>
        <Portas />
      </Suspense>

      {/* 4. TUDO NUM SISTEMA SÓ — mapa do sistema */}
      <Suspense fallback={null}>
        <Secao
          id="mapa"
          nome="tudo-num-sistema-so"
          fundo="cinema"
          opcoesCinema={{ grade: false, suave: true, colchetes: true }}
          rotuladaPor="t-mapa"
          className="hm-secao-mapa"
        >
          <CabecaDeSecao
            id="t-mapa"
            rotulo="Mapa do sistema"
            pergunta="Quantos programas você abre para fechar um dia?"
            titulo={
              <>
                Uma venda. <Ganho>Tudo atualizado.</Ganho>
              </>
            }
            textos={[
              "Vendeu no balcão, no iFood ou na internet? O estoque baixa, a nota sai e o dinheiro aparece no financeiro.",
              "Toque em cada parte e veja funcionando.",
            ]}
          />
          <MapaVivo modulos={MODULOS} />
          <div className="gt-acoes hm-mapa__acoes" data-revelar>
            <BotaoDeVideo destino={demoCompleta} texto="Ver a demonstração completa" tamanho="grande" />
            <Botao href="#monte-o-seu-pacote" variante="secundario" tamanho="grande" iconeFim="seta-baixo">
              Monte o seu pacote
            </Botao>
          </div>
        </Secao>
      </Suspense>

      {/* 5. A DOR VIRA SOLUÇÃO — 1ª cena presa */}
      <Suspense fallback={null}>
        <DorSolucao />
      </Suspense>

      {/* 6. CANAIS QUE VENDEM POR VOCÊ */}
      <Suspense fallback={null}>
        <Canais />
      </Suspense>

      {/* 7. O DIA DA LOJA NUMA TELA SÓ — 2ª cena presa */}
      <Suspense fallback={null}>
        <Painel />
      </Suspense>

      {/* 8. GENTE DE VERDADE DO SEU LADO */}
      <Suspense fallback={null}>
        <Gente />
      </Suspense>

      {/* 9. VEJA FUNCIONANDO */}
      <Suspense fallback={null}>
        <Secao nome="veja-funcionando" rotuladaPor="t-veja" className="hm-veja">
          <CabecaDeSecao
            id="t-veja"
            rotulo="Vídeos"
            titulo={
              <>
                Veja <Ganho>funcionando</Ganho> antes de falar com a gente
              </>
            }
            textos={["Vídeos curtos, com as telas reais do sistema. Escolha o assunto."]}
          />
          <Galeria filtros={[...FILTROS_GALERIA]} cartoes={cartoes} />
          <div className="hm-veja__links" data-revelar>
            <a href="/videos" className="hm-link-seta">
              Ver todos os vídeos
              <Icone nome="seta" />
            </a>
            <a href={youtube} className="hm-link-seta" target="_blank" rel="noopener">
              <Icone nome="youtube" />
              Canal no YouTube
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </div>
        </Secao>
      </Suspense>

      {/* 10. MONTE O SEU PACOTE — o configurador (componente do agente de Planos) */}
      <Suspense fallback={null}>
        <Secao
          id="monte-o-seu-pacote"
          nome="monte-o-seu-pacote"
          fundo="cinema"
          opcoesCinema={{ grade: true, suave: true }}
          rotuladaPor="t-pacote"
          className="hm-pacote"
        >
          <CabecaDeSecao
            id="t-pacote"
            rotulo="Monte o seu pacote"
            pergunta="Qual é o pacote certo para o seu negócio?"
            titulo={
              <>
                Responda 4 perguntas e veja <Ganho>o seu pacote</Ganho>
              </>
            }
            textos={[
              "Leva menos de 1 minuto. No fim, a nossa equipe recebe as suas respostas e monta a proposta.",
              "Tem pacote para quem está começando e para quem já tem várias lojas. Você paga pelo que usa.",
            ]}
          />
          <Configurador origem="Home" />
          <p className="hm-pacote__linha">Comece com o que precisa hoje e ative o resto quando crescer, sem trocar de sistema.</p>
        </Secao>
      </Suspense>

      {/* 11. CLIENTES — prints reais (pendência 57: autorização; PRINTS_LIBERADOS em conteudo.ts) */}
      <Suspense fallback={null}>
        {PRINTS_LIBERADOS && (
          <Secao nome="clientes" rotuladaPor="t-clientes" className="hm-secao-clientes">
            <CabecaDeSecao
              id="t-clientes"
              rotulo="Clientes"
              titulo={
                <>
                  Gente como você, <Ganho>usando de verdade</Ganho>
                </>
              }
              textos={["Conversas reais de clientes de vários tipos de negócio."]}
            />
            <Clientes prints={PRINTS} />
          </Secao>
        )}
      </Suspense>

      {/* 12. FECHO — texto padrão dos vídeos (dois públicos) */}
      <Suspense fallback={null}>
        <Fecho publico="dois" origem="Home · Fecho" />
      </Suspense>

      <PlayerDaPagina />
    </>
  );
}
