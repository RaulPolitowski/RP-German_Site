/**
 * VÍDEOS (/videos) — biblioteca a partir de src/dados/videos.json (só
 * publicar: true). Cada vídeo tem página própria em /videos/<slug>.
 * A galeria rica (filtro com FLIP, prévias no hover, faixa de Reels — protótipo
 * 05) é do agente desta página; a grade abaixo já é a lista real.
 */
import { CabecaDePagina } from "@/components/blocos/CabecaDePagina";
import { CartaoDeVideo } from "@/components/blocos/CartaoDeVideo";
import { Fecho } from "@/components/blocos/Fecho";
import { Lacuna } from "@/components/blocos/Lacuna";
import { Secao } from "@/components/marca/Secao";
import { rota, videosPublicados } from "@/lib/dados";
import { metadadosDaRota } from "@/lib/seo";

const CAMINHO = "/videos";
export const metadata = metadadosDaRota(CAMINHO);

export default function Videos() {
  const r = rota(CAMINHO);
  return (
    <>
      <CabecaDePagina trilha={[{ nome: r.nome, caminho: CAMINHO }]} rotulo="Veja funcionando" titulo="Vídeos do sistema" linhaFina="O sistema da German Tech funcionando de verdade, do caixa ao painel no celular." />

      <Secao nome="biblioteca" rotuladaPor="t-biblioteca">
        <h2 id="t-biblioteca" className="sr-only">
          Todos os vídeos
        </h2>
        <div className="gt-grade-videos">
          {videosPublicados.map((v) => (
            <CartaoDeVideo key={v.id} video={v} />
          ))}
        </div>
        <div style={{ marginTop: 24 }}>
          <Lacuna
            nome="biblioteca (galeria)"
            altura={90}
            oQue="Filtro por categoria (videos.json → categorias) com animação FLIP, prévias mudas no hover (a frente de mídia preenche 'previa' e 'capa'), destaque com capítulos e a faixa de Reels."
          />
        </div>
      </Secao>

      <Fecho publico="dois" origem="Vídeos · Fecho" />
    </>
  );
}
