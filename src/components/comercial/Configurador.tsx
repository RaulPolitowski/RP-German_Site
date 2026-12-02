/**
 * CONFIGURADOR "Monte o seu pacote" — o mesmo na home, em /planos e em cada
 * página de negócio (planos.md §8). Componente de SERVIDOR: separa só os dados
 * que o navegador precisa (pacotes, módulos do mapa, os vídeos citados na
 * regra) e entrega ao <ConfiguradorInterativo>. Toda a regra está em
 * src/dados/configurador.json.
 *
 *   <Configurador origem="Home" />
 *   <Configurador origem="Restaurantes e bares" segmentoInicial="restaurantes-e-bares" />
 *
 * Prefira o <SecaoConfigurador> (seção pronta, com âncora #monte-o-seu-pacote
 * e o título padrão).
 *
 * Sem JavaScript: aparece a lista dos pacotes e o botão do WhatsApp do comercial.
 */
import "./comercial.css";
import { BotaoComercial } from "@/components/marca/BotaoComercial";
import type { CapaDoVideo } from "@/components/marca/ImagemDaCapa";
import { ASSUNTOS } from "@/lib/comercial";
import { mapaDoSistema, pacotes, segmentos, todosOsVideos } from "@/lib/dados";
import { ConfiguradorInterativo, type VideoDoConfigurador } from "./ConfiguradorInterativo";
import { DADOS_DO_CONFIGURADOR as D, negocioDoSegmento } from "./regra";

export type PropsConfigurador = {
  /**
   * A página, como o comercial lê na mensagem: "Home", "Planos",
   * "Restaurantes e bares"… (também aceita "home", "planos" ou o id do
   * segmento). A mensagem sai com "Onde eu estava: {origem} · Monte o seu pacote".
   */
  origem: string;
  /**
   * Negócio já marcado (pula a pergunta 1; dá para voltar e trocar). Aceita o
   * id do negócio ("loja", "mercado", "alimentacao", "delivery", "internet",
   * "servicos", "so_nota") ou o id do segmento ("restaurantes-e-bares"…).
   */
  segmentoInicial?: string;
};

const NOMES_FIXOS: Record<string, string> = { home: "Home", inicio: "Home", planos: "Planos", demonstracao: "Demonstração" };

/** "home" → "Home"; "restaurantes-e-bares" → "Restaurantes e bares"; o resto fica como veio. */
export function nomeDaOrigem(origem: string): string {
  const chave = origem.trim().toLowerCase();
  if (NOMES_FIXOS[chave]) return NOMES_FIXOS[chave];
  const s = segmentos.find((x) => x.id === chave);
  return s ? s.nome : origem.trim();
}

/** Os vídeos que a regra pode mostrar (negócio e capítulo da dor), só com o que a tela usa. */
function videosDaRegra(): Record<string, VideoDoConfigurador> {
  const ids = new Set<string>(["mG36BchA98g"]);
  for (const lista of Object.values(D.videosDoNegocio)) for (const v of lista) ids.add(v.id);
  for (const d of Object.values(D.dores)) for (const v of Array.isArray(d) ? d : [d]) ids.add(v.video.id);
  const saida: Record<string, VideoDoConfigurador> = {};
  for (const id of ids) {
    const v = todosOsVideos.find((x) => x.id === id);
    if (!v) throw new Error(`configurador.json cita o vídeo ${id}, que não está em videos.json`);
    saida[id] = { titulo: v.titulo, duracao: v.duracao, capa: (v.capa as CapaDoVideo) ?? null };
  }
  return saida;
}

export function Configurador({ origem, segmentoInicial }: PropsConfigurador) {
  const pagina = nomeDaOrigem(origem);
  const origemCompleta = `${pagina} · ${D.mensagem.sufixoDaOrigem}`;
  const listaDePacotes = pacotes.map((p) => ({ id: p.id, nome: p.nome, paraQuem: p.paraQuem }));
  const modulos = mapaDoSistema.modulos.map((m) => ({ id: m.id, nome: m.nome, icone: m.icone }));

  return (
    <div className="gt-config" data-configurador={pagina}>
      <noscript>
        <style>{".gt-config__app{display:none!important}"}</style>
        <div className="gt-config__sem-js gt-vidro" data-tema="escuro">
          <p className="gt-vidro__texto">Tem pacote para quem está começando e para quem já tem várias lojas:</p>
          <ul>
            {pacotes.map((p) => (
              <li key={p.id}>
                <strong>{p.nome}</strong>: {p.paraQuem.charAt(0).toLowerCase() + p.paraQuem.slice(1)}.
              </li>
            ))}
          </ul>
          <p>Conte para a nossa equipe como é o seu negócio e receba a proposta do pacote certo no seu WhatsApp.</p>
          <BotaoComercial origem={origemCompleta} assunto={ASSUNTOS.proposta} tamanho="grande">
            {D.resultado.botao}
          </BotaoComercial>
        </div>
      </noscript>
      <div className="gt-config__app">
        <ConfiguradorInterativo
          origem={pagina}
          negocioInicial={negocioDoSegmento(segmentoInicial)}
          pacotes={listaDePacotes}
          modulos={modulos}
          videos={videosDaRegra()}
        />
      </div>
    </div>
  );
}
