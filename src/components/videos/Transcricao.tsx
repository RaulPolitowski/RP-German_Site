import { Icone } from "@/components/marca/Icone";
import { BotaoDeTrecho } from "./BotaoDeTrecho";
import { tempoPorExtenso } from "./player";
import { palavrasDaTranscricao, type TrechoDaTranscricao } from "./transcricoes";

/**
 * "Ler o que o vídeo diz": a transcrição inteira, em HTML, dividida pelos
 * capítulos (o Google lê, quem não pode ouvir lê). Recolhida num <details>.
 * Cada capítulo tem "Ver este trecho", que toca o vídeo da página naquele
 * ponto; enquanto o vídeo toca, o capítulo atual fica marcado (data-atual,
 * posto pelo PalcoDeVideo).
 */
export function Transcricao({ id, titulo, trechos, aberta }: { id: string; titulo: string; trechos: TrechoDaTranscricao[]; aberta?: boolean }) {
  if (!trechos.length) return null;
  const minutos = Math.max(1, Math.round(palavrasDaTranscricao(trechos) / 200));
  return (
    <details className="gt-transcricao" open={aberta}>
      <summary className="gt-transcricao__resumo">
        <span className="gt-transcricao__icone" aria-hidden="true">
          <Icone nome="nota" />
        </span>
        <span className="gt-transcricao__chamada">
          <strong>
            Ler o que o vídeo diz<span className="sr-only">: transcrição de {titulo}</span>
          </strong>
          <span className="gt-transcricao__sub">
            Texto completo, por capítulo · leitura de {minutos} {minutos === 1 ? "minuto" : "minutos"}
          </span>
        </span>
        <span className="gt-transcricao__seta" aria-hidden="true">
          <Icone nome="seta-baixo" />
        </span>
      </summary>
      <div className="gt-transcricao__corpo">
        {trechos.map((t) => {
          const idTitulo = `trecho-${id}-${t.inicio}`;
          return (
            <section key={t.inicio} className="gt-transcricao__trecho" data-trecho-de={id} data-inicio={t.inicio} aria-labelledby={idTitulo}>
              <div className="gt-transcricao__cabeca">
                <h3 id={idTitulo}>
                  <time dateTime={`PT${Math.floor(t.inicio / 60)}M${t.inicio % 60}S`}>{t.rotulo}</time>
                  <span>{t.titulo}</span>
                </h3>
                <BotaoDeTrecho id={id} segundos={t.inicio} className="gt-transcricao__ir" rotulo={`Ver este trecho: ${t.titulo}, a partir de ${tempoPorExtenso(t.inicio)}`}>
                  <Icone nome="play" />
                  Ver este trecho
                </BotaoDeTrecho>
              </div>
              {t.paragrafos.map((p, i) => (
                <p key={i}>
                  {p.falante && <strong className="gt-transcricao__falante">{p.falante}: </strong>}
                  {p.texto}
                </p>
              ))}
            </section>
          );
        })}
      </div>
    </details>
  );
}
