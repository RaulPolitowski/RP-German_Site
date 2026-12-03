import { Icone } from "@/components/marca/Icone";
import { tempoPorExtenso } from "./player";
import { palavrasDaTranscricao, type TrechoDaTranscricao } from "./transcricoes";

const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>';

function escapar(texto: string): string {
  return texto.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
}

/** O corpo da transcrição como HTML pronto (texto do build, escapado). */
function htmlDaTranscricao(id: string, trechos: TrechoDaTranscricao[]): string {
  return trechos
    .map((t) => {
      const idTitulo = `trecho-${id}-${t.inicio}`;
      const rotulo = `Ver este trecho: ${t.titulo}, a partir de ${tempoPorExtenso(t.inicio)}`;
      const paragrafos = t.paragrafos
        .map((p) => `<p>${p.falante ? `<strong class="gt-transcricao__falante">${escapar(p.falante)}: </strong>` : ""}${escapar(p.texto)}</p>`)
        .join("");
      return (
        `<section class="gt-transcricao__trecho" data-trecho-de="${escapar(id)}" data-inicio="${t.inicio}" aria-labelledby="${idTitulo}">` +
        `<div class="gt-transcricao__cabeca"><h3 id="${idTitulo}"><time datetime="PT${Math.floor(t.inicio / 60)}M${t.inicio % 60}S">${escapar(t.rotulo)}</time><span>${escapar(t.titulo)}</span></h3>` +
        `<button type="button" class="gt-transcricao__ir" data-trecho-ir="${t.inicio}" aria-label="${escapar(rotulo)}">${PLAY}Ver este trecho</button></div>` +
        paragrafos +
        `</section>`
      );
    })
    .join("");
}

/**
 * "Ler o que o vídeo diz": a transcrição inteira, em HTML, dividida pelos
 * capítulos (o Google lê, quem não pode ouvir lê). Recolhida num <details>.
 * O corpo é HTML estático (o React não precisa percorrer centenas de nós ao
 * hidratar): o clique em "Ver este trecho" ([data-trecho-ir]) é tratado pelo
 * PalcoDeVideo da página, que toca o vídeo naquele ponto; enquanto o vídeo
 * toca, o capítulo atual fica marcado (data-atual).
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
      <div className="gt-transcricao__corpo" data-transcricao-de={id} dangerouslySetInnerHTML={{ __html: htmlDaTranscricao(id, trechos) }} />
    </details>
  );
}
