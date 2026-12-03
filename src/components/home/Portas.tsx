import { Icone } from "@/components/marca/Icone";
import { ImagemDaCapa, type CapaDoVideo } from "@/components/marca/ImagemDaCapa";
import { PreviaVideo } from "@/components/marca/PreviaVideo";
import { Secao } from "@/components/marca/Secao";
import { Ganho } from "@/components/marca/pecas";
import { videoPorId } from "@/lib/dados";
import { CabecaDeSecao } from "./CabecaDeSecao";
import { PORTAS } from "./conteudo";

const TAMANHOS = "(min-width: 1200px) 380px, (min-width: 640px) 46vw, 100vw";

/**
 * 3. QUAL É O SEU NEGÓCIO? — seis portas. O cartão inteiro é o link. Com mouse,
 * a borda acende em lavanda e a prévia muda (3–4 s) do vídeo do segmento toca
 * por cima da capa; no celular fica a capa (nada toca sozinho). Cor de segmento
 * só no laranja discreto do Gourmet.
 */
export function Portas() {
  return (
    <Secao nome="qual-e-o-seu-negocio" rotuladaPor="t-negocio" className="hm-portas">
      <CabecaDeSecao
        id="t-negocio"
        rotulo="Soluções"
        pergunta="Qual é o seu negócio?"
        titulo={
          <>
            Tem um pacote feito <Ganho>para ele</Ganho>.
          </>
        }
        textos={["O pacote do restaurante não é o da loja do vizinho. Escolha o seu e veja o que muda no seu dia."]}
      />
      <ul className="hm-portas__grade">
        {PORTAS.map((p, i) => {
          const v = videoPorId(p.video);
          const capa = v.capa ? <ImagemDaCapa capa={v.capa as CapaDoVideo} sizes={TAMANHOS} /> : null;
          const nome = p.configurador ? "+ O seu negócio" : p.nome;
          return (
            <li key={p.id} data-revelar data-revelar-atraso={String(Math.min(i + 1, 6))}>
              <a
                href={p.href}
                className="hm-porta"
                data-previa-gatilho
                data-porta={p.id}
                aria-label={p.configurador ? `${nome}: Monte o seu pacote` : `Ver solução para ${p.nome}`}
              >
                <div className="hm-porta__midia">
                  {v.previa ? (
                    <PreviaVideo src={v.previa.src} poster={v.previa.poster} largura={v.previa.largura} altura={v.previa.altura} fundo={capa} />
                  ) : (
                    capa
                  )}
                  {p.gourmet && <span className="hm-porta__gourmet">Gourmet</span>}
                </div>
                <div className="hm-porta__texto">
                  <h3 className="hm-porta__nome">{nome}</h3>
                  <span className="hm-porta__variedade">{p.variedade}</span>
                  <span className="hm-porta__ganho">{p.ganho}</span>
                  <span className="hm-porta__acao">
                    {p.configurador ? "Monte o seu pacote" : "Ver a solução"}
                    <Icone nome="seta" />
                  </span>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </Secao>
  );
}
