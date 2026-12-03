import type { CSSProperties } from "react";
import { BotaoComercial } from "@/components/marca/BotaoComercial";
import { Icone } from "@/components/marca/Icone";
import { LogoParceiro, PlacaDaCasa, type IdDoParceiro } from "@/components/marca/LogoParceiro";
import { ImagemDaCapa, type CapaDoVideo } from "@/components/marca/ImagemDaCapa";
import { PreviaVideo } from "@/components/marca/PreviaVideo";
import { Secao } from "@/components/marca/Secao";
import { Ganho } from "@/components/marca/pecas";
import { videoPorId } from "@/lib/dados";
import { rotuloDeTempo } from "@/lib/tempo";
import { CabecaDeSecao } from "./CabecaDeSecao";
import { CANAIS } from "./conteudo";
import { atributosDeVideo, rotuloDeVideo } from "./LinkDeVideo";

/** logos oficiais de cada canal (o catálogo é nosso: fica o chip) */
const MARCAS: Record<string, IdDoParceiro[]> = {
  ifood: ["ifood"],
  marketplaces: ["mercado-livre", "shopee", "tiktok-shop"],
  automacao: ["whatsapp"],
};

const TAMANHOS = "(min-width: 1200px) 260px, (min-width: 900px) 22vw, (min-width: 640px) 40vw, 92vw";

/**
 * 6. CANAIS QUE VENDEM POR VOCÊ — faixa clara. Quatro cartões de vidro (sempre
 * escuros por dentro). Logo OFICIAL do parceiro numa placa branca (pedido do
 * Raul, 03/12: chama atenção e dá peso), sem animar a marca do parceiro. Só
 * integrações em produção (integracoes.json, publicar: true). A capa do vídeo
 * ganha a prévia muda no hover (mouse) e o cartão abre o capítulo certo.
 */
export function Canais() {
  return (
    <Secao nome="canais-que-vendem" tema="claro" rotuladaPor="t-canais" className="hm-canais">
      <div className="hm-canais__topo">
        <CabecaDeSecao
          id="t-canais"
          rotulo="Canais de venda"
          pergunta="Onde o seu cliente compra quando a sua loja está fechada?"
          titulo={
            <>
              Canais que vendem <Ganho>por você</Ganho>
            </>
          }
          textos={["Cada pedido entra no mesmo caixa, no mesmo estoque e no mesmo financeiro. Ninguém digita de novo."]}
        />
        <div className="hm-canais__fluxo" aria-hidden="true" data-revelar>
          <ul className="hm-canais__entradas">
            {CANAIS.map((c) =>
              MARCAS[c.id] ? (
                <li key={c.id} className="hm-canais__marcas">
                  {MARCAS[c.id].map((id) => (
                    <LogoParceiro key={id} id={id} tamanho={MARCAS[c.id].length > 1 ? "mini" : "pequena"} decorativa />
                  ))}
                </li>
              ) : (
                <li key={c.id} className="hm-canais__marcas">
                  <PlacaDaCasa icone={c.icone} texto={c.nome} />
                </li>
              ),
            )}
          </ul>
          <svg className="hm-canais__fios" viewBox="0 0 120 200" preserveAspectRatio="none">
            {[25, 75, 125, 175].map((y, i) => (
              <g key={y} style={{ ["--i" as string]: i }}>
                <path className="hm-canais__fio" d={`M0 ${y} C60 ${y} 60 100 120 100`} />
                <path className="hm-canais__viaja" d={`M0 ${y} C60 ${y} 60 100 120 100`} />
              </g>
            ))}
          </svg>
          <div className="hm-canais__destino gt-vidro" data-tema="escuro">
            <span className="gt-rotulo">Num lugar só</span>
            <span className="hm-canais__destino-itens">
              <span>
                <Icone nome="caixa" />
                Caixa
              </span>
              <span>
                <Icone nome="estoque" />
                Estoque
              </span>
              <span>
                <Icone nome="financeiro" />
                Financeiro
              </span>
            </span>
          </div>
        </div>
      </div>

      <ul className="hm-canais__grade">
        {CANAIS.map((c, i) => {
          const v = videoPorId(c.video);
          const capa = v.capa ? <ImagemDaCapa capa={v.capa as CapaDoVideo} sizes={TAMANHOS} /> : null;
          const { href, ...dados } = atributosDeVideo(c.destino);
          return (
            <li key={c.id} data-revelar data-revelar-atraso={String(i + 1)}>
              <article className="hm-canal gt-vidro" data-tema="escuro" data-previa-gatilho>
                <div className="hm-canal__midia">
                  {v.previa ? (
                    <PreviaVideo src={v.previa.src} poster={v.previa.poster} largura={v.previa.largura} altura={v.previa.altura} fundo={capa} />
                  ) : (
                    capa
                  )}
                </div>
                <div className="hm-canal__texto">
                  <h3 className="hm-canal__nome">
                    <span className="gt-chip gt-chip--pequeno">
                      <Icone nome={c.icone} />
                      {c.nome}
                    </span>
                  </h3>
                  {MARCAS[c.id] ? (
                    <p className="hm-canal__marcas">
                      {MARCAS[c.id].map((id) => (
                        <LogoParceiro key={id} id={id} tamanho={MARCAS[c.id].length > 1 ? "trio" : "pequena"} />
                      ))}
                    </p>
                  ) : (
                    // produto da casa: a "marca" do cartão é a German Tech (o nome já está no chip)
                    <p className="hm-canal__marcas">
                      <span className="gt-logo-parceiro gt-logo-parceiro--pequena" style={{ "--placa-l": "96px", "--placa-a": "34px" } as CSSProperties}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/marca/logo-germantech-clara.svg" alt="German Tech" width={96} height={20} loading="lazy" decoding="async" />
                      </span>
                    </p>
                  )}
                  <p className="hm-canal__frase">{c.texto}</p>
                  <a href={href} {...dados} className="hm-canal__link" aria-label={rotuloDeVideo(c.destino, "Ver o capítulo")}>
                    <Icone nome="play" />
                    Ver o capítulo
                    <span className="hm-canal__tempo">{rotuloDeTempo(c.destino.inicio)}</span>
                  </a>
                </div>
              </article>
            </li>
          );
        })}
      </ul>

      <div className="hm-canais__acoes" data-revelar>
        <BotaoComercial
          origem="Home · Canais que vendem por você"
          assunto="Quero vender nesses canais (iFood, marketplaces, catálogo on-line e Automação de WhatsApp)."
          tamanho="grande"
        >
          Quero vender nesses canais
        </BotaoComercial>
        <a href="/integracoes" className="hm-link-seta">
          Ver todas as integrações
          <Icone nome="seta" />
        </a>
      </div>
    </Secao>
  );
}
