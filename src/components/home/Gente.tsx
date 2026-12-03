import { Icone } from "@/components/marca/Icone";
import { Odometro } from "@/components/marca/Odometro";
import { Secao } from "@/components/marca/Secao";
import { Ganho } from "@/components/marca/pecas";
import { numerosPublicados } from "@/lib/dados";
import { CabecaDeSecao } from "./CabecaDeSecao";
import { GENTE, destinoDeVideo } from "./conteudo";
import { BotaoDeVideo } from "./LinkDeVideo";

function Foto({ nome, lados, largura, altura, alt, sizes, className }: { nome: string; lados: number[]; largura: number; altura: number; alt: string; sizes: string; className?: string }) {
  const lista = (ext: string) => lados.map((l) => `/midia/fotos/${nome}-${l}.${ext} ${Math.round((l * largura) / Math.max(largura, altura)) || l}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={lista("avif")} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={className}
        src={`/midia/fotos/${nome}-${lados[lados.length - 1]}.webp`}
        srcSet={lista("webp")}
        sizes={sizes}
        width={largura}
        height={altura}
        alt={alt}
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
}

/**
 * 8. GENTE DE VERDADE DO SEU LADO — faixa clara. Foto real da equipe em moldura
 * de vidro (a atual, dos 15 anos, até chegar a foto nova: pendência 49), o
 * horário do suporte num CartaoClaro, os 4 cartões do que a equipe faz e a
 * faixa da reforma tributária. Sem animação além da entrada.
 */
export function Gente() {
  const suporte = numerosPublicados.find((n) => n.id === "suporte-ate");
  const reforma = destinoDeVideo("OnidRiId4PE", 48);
  return (
    <Secao nome="gente-de-verdade" tema="claro" fundo="papel" rotuladaPor="t-gente" className="hm-gente">
      <div className="hm-gente__grade">
        <div className="hm-gente__fotos" data-revelar>
          <figure className="hm-gente__moldura">
            <Foto
              nome="equipe-geral-15-anos"
              lados={[640, 1024]}
              largura={1024}
              altura={682}
              alt="Equipe da German Tech em Toledo (PR)"
              sizes="(min-width: 1100px) 600px, (min-width: 900px) 50vw, 92vw"
              className="hm-gente__foto"
            />
          </figure>
          <figure className="hm-gente__moldura hm-gente__moldura--menor">
            <Foto
              nome="equipe-suporte-1"
              lados={[640, 1024]}
              largura={1024}
              altura={682}
              alt="Parte da equipe de suporte da German Tech, na frente da empresa"
              sizes="(min-width: 900px) 260px, 46vw"
              className="hm-gente__foto"
            />
          </figure>
          {suporte?.valor && (
            <div className="gt-cartao-claro hm-gente__horario">
              <span className="gt-cartao-claro__rotulo">
                <Icone nome="relogio" />
                Suporte até
              </span>
              <span className="gt-cartao-claro__valor">
                <Odometro valor={suporte.valor} sufixo="h" rotulo={suporte.texto ?? "Suporte até as 22h"} />
              </span>
              <p className="gt-cartao-claro__nota">Todo dia, inclusive fim de semana e feriado.</p>
            </div>
          )}
        </div>

        <div className="hm-gente__texto">
          <CabecaDeSecao
            id="t-gente"
            rotulo="Equipe própria"
            pergunta="E se der problema num sábado à noite?"
            titulo={
              <>
                Você <Ganho>não fica sozinho</Ganho>
              </>
            }
            textos={["Aqui é tudo dentro de casa: desenvolvedores, especialistas fiscais, consultores e suporte. A gente configura, migra, treina e atende."]}
          />
          <ul className="hm-gente__cartoes">
            {GENTE.map((g, i) => (
              <li key={g.titulo} className="hm-gente__cartao" data-revelar data-revelar-atraso={String(i + 1)}>
                <span className="hm-gente__icone" aria-hidden="true">
                  <Icone nome={g.icone} />
                </span>
                <h3>{g.titulo}</h3>
                <p>{g.texto}</p>
              </li>
            ))}
          </ul>
          <a href="/suporte-e-implantacao" className="hm-link-seta" data-revelar>
            Conheça o suporte e a implantação
            <Icone nome="seta" />
          </a>
        </div>
      </div>

      <div className="hm-reforma gt-vidro" data-tema="escuro" data-revelar>
        <div className="hm-reforma__texto">
          <span className="gt-rotulo">Reforma tributária</span>
          <p>
            A sua nota fiscal já está mudando com o IBS e a CBS. A NF-e do German Tech já sai com os dois calculados, e a nossa equipe
            fiscal acompanha cada mudança do calendário.
          </p>
        </div>
        <BotaoDeVideo destino={reforma} texto="Ver como fica a sua nota" variante="secundario" />
      </div>
    </Secao>
  );
}
