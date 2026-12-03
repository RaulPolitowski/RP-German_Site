/**
 * CONVITE ÀS REDES (pedido do Raul, 03/12/2026: "o convite para nosso canal no
 * YouTube e para nos seguir no Instagram; algo que tenha também seu destaque").
 *
 * Dois cartões grandes, cada um com o ícone OFICIAL da rede (placa branca, sem
 * recolorir; o YouTube pede ícone + @canal para divulgar o canal, não a logo completa), o @ da German Tech, três capas reais (vídeos do canal e Reels com o
 * Raul) e um botão. O botão do YouTube já abre o pedido de inscrição
 * (?sub_confirmation=1). Os links vêm do contatos.json (redes).
 */
import { ImagemDaCapa, type CapaDoVideo } from "@/components/marca/ImagemDaCapa";
import { Icone } from "@/components/marca/Icone";
import { LogoParceiro } from "@/components/marca/LogoParceiro";
import { Secao } from "@/components/marca/Secao";
import { Ganho, Rotulo } from "@/components/marca/pecas";
import { redes, videoPorId } from "@/lib/dados";

/** vídeos do canal (capa 16:9) e Reels (capa 9:16) mostrados no convite */
const DO_CANAL = ["mG36BchA98g", "I4QLknfe_yY", "GXko7xXw_ls"];
const DOS_REELS = ["mG36BchA98g", "I4QLknfe_yY", "trX3cZBg-J0"];

export function ConviteRedes({ origem = "home" }: { origem?: string }) {
  const youtube = redes.find((r) => r.id === "youtube");
  const instagram = redes.find((r) => r.id === "instagram");
  if (!youtube || !instagram) return null;
  const idTitulo = `t-redes-${origem}`;
  return (
    <Secao nome="acompanhe-a-german-tech" fundo="cinema" opcoesCinema={{ suave: true }} rotuladaPor={idTitulo} className="gt-redes-convite">
      <div className="gt-redes-convite__cabeca" data-revelar>
        <Rotulo>Acompanhe a German Tech</Rotulo>
        <h2 id={idTitulo} className="gt-titulo gt-titulo--secao">
          Novidade, dica e sistema na prática: <Ganho>siga a gente</Ganho>
        </h2>
        <p className="gt-redes-convite__apoio">
          Toda função nova sai primeiro no canal e nos Reels. Em poucos minutos, você vê como fica no seu negócio.
        </p>
      </div>

      <div className="gt-redes-convite__cartoes">
        {/* ---------- YouTube ---------- */}
        <article className="gt-vidro gt-redes-cartao gt-redes-cartao--youtube" data-tema="escuro" data-revelar>
          <div className="gt-redes-cartao__topo">
            <LogoParceiro id="youtube-icone" tamanho="quadrada" decorativa />
            <div>
              <h3 className="gt-redes-cartao__nome">Canal no YouTube</h3>
              <p className="gt-redes-cartao__usuario">{youtube.usuario}</p>
            </div>
          </div>
          <p className="gt-redes-cartao__texto">Demonstrações completas, cada função funcionando e as novidades do sistema, com as telas reais.</p>
          <ul className="gt-redes-cartao__capas gt-redes-cartao__capas--video" aria-hidden="true">
            {DO_CANAL.map((id) => {
              const v = videoPorId(id);
              return v.capa ? (
                <li key={id}>
                  <ImagemDaCapa capa={v.capa as CapaDoVideo} sizes="(min-width: 1100px) 170px, 30vw" />
                </li>
              ) : null;
            })}
          </ul>
          <a
            className="gt-botao gt-botao--primario gt-botao--grande gt-redes-cartao__botao"
            href={`${youtube.url}?sub_confirmation=1`}
            target="_blank"
            rel="noopener"
            data-rede="youtube"
            data-origem={origem}
          >
            <Icone nome="youtube" />
            Inscrever-se no canal
            <span className="sr-only"> (abre o YouTube em nova aba)</span>
          </a>
        </article>

        {/* ---------- Instagram ---------- */}
        <article className="gt-vidro gt-redes-cartao gt-redes-cartao--instagram" data-tema="escuro" data-revelar data-revelar-atraso="1">
          <div className="gt-redes-cartao__topo">
            <LogoParceiro id="instagram" tamanho="quadrada" decorativa />
            <div>
              <h3 className="gt-redes-cartao__nome">Instagram</h3>
              <p className="gt-redes-cartao__usuario">{instagram.usuario}</p>
            </div>
          </div>
          <p className="gt-redes-cartao__texto">Reels de um minuto com o sistema na prática, dicas para o dono e os bastidores da equipe.</p>
          <ul className="gt-redes-cartao__capas gt-redes-cartao__capas--reel" aria-hidden="true">
            {DOS_REELS.map((id) => {
              const v = videoPorId(id);
              const r = "reel" in v ? v.reel : undefined;
              return r?.capa ? (
                <li key={id}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.capa} alt="" width={r.largura ?? 360} height={r.altura ?? 640} loading="lazy" decoding="async" />
                </li>
              ) : null;
            })}
          </ul>
          <a
            className="gt-botao gt-botao--primario gt-botao--grande gt-redes-cartao__botao"
            href={instagram.url}
            target="_blank"
            rel="noopener"
            data-rede="instagram"
            data-origem={origem}
          >
            <Icone nome="instagram" />
            Seguir no Instagram
            <span className="sr-only"> (abre o Instagram em nova aba)</span>
          </a>
        </article>
      </div>
    </Secao>
  );
}
