import type { CSSProperties } from "react";
import { Botao } from "@/components/marca/Botao";
import { ControleAmbiente } from "@/components/marca/ControleAmbiente";
import { CamadasDeCinema } from "@/components/marca/FundoCinema";
import { Icone } from "@/components/marca/Icone";
import { VideoFacade } from "@/components/marca/VideoFacade";
import { Ganho } from "@/components/marca/pecas";
import { numerosPublicados, type Video } from "@/lib/dados";
import { AberturaVivo } from "./AberturaVivo";
import { LogoEmCamadas } from "./LogoEmCamadas";
import { ABERTURA, destinoDeVideo } from "./conteudo";
import { BotaoDeVideo } from "./LinkDeVideo";

/**
 * 1. ABERTURA — hero de cinema (protótipo 01, portado).
 * A montagem (logo se montando, título subindo da máscara, corrente acendendo,
 * pulso de dados) é CSS puro e começa na primeira pintura: não espera o JS e não
 * atrasa o conteúdo principal. O título (LCP) está no lugar em ~300 ms.
 * O que depende da rolagem (logo voando para o cabeçalho, texto saindo, tela da
 * demonstração endireitando) é GSAP, no <AberturaVivo>, carregado no ocioso.
 * Com "menos movimento": logo pronta, chips acesos, nada voa nem pulsa.
 */
export function Abertura({ demo }: { demo: Video }) {
  const destino = destinoDeVideo(demo.id, 0);
  const num = (id: string) => numerosPublicados.find((n) => n.id === id);
  const empresas = num("empresas-atendidas");
  const municipios = num("municipios");

  return (
    <section className="hm-abertura" data-tema="escuro" data-secao="abertura" aria-labelledby="titulo-home">
      <div className="hm-abertura__cena gt-cinema gt-cinema--animado gt-anim-ambiente">
        <CamadasDeCinema grade colchetes />
        <div className="hm-abertura__feixe" aria-hidden="true" />

        {/* HUD de câmera (decorativo: os números estão na faixa de prova logo abaixo) */}
        <p className="hm-abertura__hud hm-abertura__hud--esq gt-rotulo" aria-hidden="true">
          Treinamento gratuito · equipe própria
        </p>
        {empresas && municipios && (
          <p className="hm-abertura__hud hm-abertura__hud--dir gt-rotulo" aria-hidden="true">
            +{empresas.valor} empresas · +{municipios.valor} municípios
          </p>
        )}

        <div className="hm-abertura__palco">
          <div className="hm-abertura__logo" aria-hidden="true">
            <LogoEmCamadas id="hl" />
          </div>

          <div className="hm-abertura__conteudo">
            <p className="gt-rotulo hm-abertura__rotulo">
              {ABERTURA.rotulo.split(" · ").map((parte, i) => (
                <span key={parte}>
                  {i > 0 && <span className="hm-abertura__sep"> · </span>}
                  {parte}
                </span>
              ))}
            </p>
            <h1 id="titulo-home" className="gt-titulo gt-titulo--display hm-abertura__titulo">
              <span className="hm-linha" style={{ "--l": 0 } as CSSProperties}>
                <span>Tudo do seu negócio</span>
              </span>{" "}
              <span className="hm-linha" style={{ "--l": 1 } as CSSProperties}>
                <span>
                  num <Ganho>sistema só</Ganho>.
                </span>
              </span>{" "}
              <span className="hm-linha hm-linha--segunda" style={{ "--l": 2 } as CSSProperties}>
                <span>E gente de verdade do seu lado.</span>
              </span>
            </h1>
            <div className="hm-abertura__texto">
              {ABERTURA.textos.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            <div className="gt-acoes gt-acoes--empilhar hm-abertura__acoes">
              <Botao href="/demonstracao" tamanho="grande">
                Solicite sua demonstração
              </Botao>
              <BotaoDeVideo destino={destino} texto="Ver o sistema funcionando" variante="secundario" tamanho="grande" />
            </div>
            <p className="hm-abertura__cliente">
              Já é cliente?{" "}
              <a href="/area-do-cliente" className="gt-link">
                Área do cliente
              </a>
            </p>
          </div>
        </div>

        {/* a corrente do sistema: cada parte leva ao módulo no mapa */}
        <nav className="hm-corrente" aria-label="Partes do sistema">
          <div className="hm-corrente__trilho">
            <span className="hm-corrente__fio" aria-hidden="true" />
            <span className="hm-corrente__pulso" aria-hidden="true" />
            <ol>
              {ABERTURA.corrente.map((m, i) => (
                <li key={m.id} style={{ "--i": i } as CSSProperties}>
                  <a href={`#mapa-${m.id}`} className="gt-chip gt-chip--pequeno hm-corrente__chip">
                    <Icone nome={m.icone} />
                    {m.nome}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <ControleAmbiente />
      </div>

      {/* a tela da demonstração sobe e endireita na rolagem; o YouTube só carrega no clique */}
      <div className="hm-abertura__tela">
        <div className="hm-abertura__quadro">
          <VideoFacade
            id={demo.id}
            titulo={demo.titulo}
            duracao={demo.duracao}
            capa={demo.capa}
            rotulo="Demonstração · German Tech"
          />
        </div>
      </div>

      <AberturaVivo />
    </section>
  );
}
