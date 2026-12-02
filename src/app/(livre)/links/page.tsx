/**
 * LINKS (/links) — a página da bio do Instagram (substitui o Linktree).
 * Leve: sem menu, sem rodapé completo, nenhum JavaScript próprio (só o da raiz).
 * Fora do Google (noindex). Cada botão para o site leva os utm da bio
 * (utm_source=instagram&utm_medium=bio&utm_campaign=links-202612&utm_content=<id>),
 * que a <RastreioDeOrigem> guarda na visita e acrescenta à mensagem do WhatsApp.
 * O WhatsApp do comercial sai com a origem "Instagram · Links".
 * Texto: C:\temp\site-2027\conteudo\links.md.
 */
import "./links.css";
import type { CSSProperties } from "react";
import { FundoCinema } from "@/components/marca/FundoCinema";
import { Icone, type NomeIcone } from "@/components/marca/Icone";
import { Logo } from "@/components/marca/Logo";
import { linkComercial } from "@/lib/comercial";
import { redes } from "@/lib/dados";
import { metadadosDaRota } from "@/lib/seo";
import { ANO_DO_BUILD } from "@/lib/site";

export const metadata = metadadosDaRota("/links");

const ORIGEM = "Instagram · Links";
const CAMPANHA = "links-202612";

/** "/planos#monte-o-seu-pacote" + id → "/planos?utm_…&utm_content=id#monte-o-seu-pacote" */
function comUtm(caminho: string, id: string): string {
  const [pagina, ancora] = caminho.split("#");
  const p = new URLSearchParams({ utm_source: "instagram", utm_medium: "bio", utm_campaign: CAMPANHA, utm_content: id });
  return `${pagina}?${p.toString()}${ancora ? `#${ancora}` : ""}`;
}

type BotaoDaBio = { id: string; texto: string; apoio: string; icone: NomeIcone; href: string; destaque?: boolean; whatsapp?: boolean };

const BOTOES: BotaoDaBio[] = [
  { id: "comercial", texto: "Falar com o comercial no WhatsApp", apoio: "Demonstração e proposta", icone: "whatsapp", href: linkComercial(ORIGEM, "Quero conhecer o sistema."), destaque: true, whatsapp: true },
  { id: "demo", texto: "Ver o sistema funcionando · 9:55", apoio: "A demonstração completa", icone: "play", href: comUtm("/demonstracao", "demo") },
  { id: "pacote", texto: "Monte o seu pacote", apoio: "4 perguntas, menos de 1 minuto", icone: "check", href: comUtm("/planos#monte-o-seu-pacote", "pacote") },
  { id: "cliente", texto: "Já sou cliente: suporte e treinamento", apoio: "Todo dia até as 22h", icone: "usuario", href: comUtm("/area-do-cliente", "cliente") },
  { id: "restaurantes", texto: "Restaurante, bar e delivery", apoio: "Da mesa ao iFood", icone: "venda", href: comUtm("/solucoes/restaurantes-e-bares", "restaurantes") },
  { id: "lojas", texto: "Loja e varejo", apoio: "Caixa, estoque e nota", icone: "loja", href: comUtm("/solucoes/loja-e-varejo", "lojas") },
  { id: "internet", texto: "Venda nos marketplaces", apoio: "Mercado Livre, Shopee e TikTok Shop", icone: "estoque", href: comUtm("/solucoes/venda-online", "internet") },
  { id: "videos", texto: "Todos os vídeos", apoio: "Cada função em poucos minutos", icone: "video", href: comUtm("/videos", "videos") },
  { id: "vagas", texto: "Trabalhe conosco", apoio: "Vagas e como mandar o currículo", icone: "medalha", href: comUtm("/trabalhe-conosco", "vagas") },
];

export default function Links() {
  const instagram = redes.find((r) => r.id === "instagram");
  const youtube = redes.find((r) => r.id === "youtube");
  return (
    <FundoCinema como="main" grade colchetes className="min-h-svh" id="conteudo">
      <div className="gt-links">
        <header className="gt-links__topo">
          <h1>
            <Logo titulo="German Tech" largura={220} />
          </h1>
          <p className="gt-links__linha">
            Tudo do seu negócio num <b>sistema só</b>. E gente de verdade do seu lado.
          </p>
          <p className="gt-rotulo" style={{ margin: 0 }}>
            Desde 2010 · Suporte até as 22h
          </p>
        </header>

        <nav aria-label="Links da German Tech">
          <ul className="gt-links__lista">
            {BOTOES.map((b, i) => (
              <li key={b.id} style={{ "--i": i } as CSSProperties}>
                <a
                  href={b.href}
                  className={b.destaque ? "gt-link-bio gt-link-bio--destaque" : "gt-link-bio"}
                  {...(b.whatsapp ? { target: "_blank", rel: "noopener", "data-contato": "comercial", "data-origem": ORIGEM } : {})}
                >
                  <span className="gt-link-bio__icone" aria-hidden="true">
                    <Icone nome={b.icone} />
                  </span>
                  <span className="gt-link-bio__texto">
                    <strong>{b.texto}</strong>
                    <span>{b.apoio}</span>
                  </span>
                  <Icone nome={b.whatsapp ? "externo" : "seta"} />
                  {b.whatsapp && <span className="sr-only"> (abre o WhatsApp)</span>}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <footer className="gt-links__rodape">
          <ul>
            {instagram && (
              <li>
                <a href={instagram.url} target="_blank" rel="noopener">
                  Instagram<span className="sr-only"> (abre em nova aba)</span>
                </a>
              </li>
            )}
            {youtube && (
              <li>
                <a href={youtube.url} target="_blank" rel="noopener">
                  YouTube<span className="sr-only"> (abre em nova aba)</span>
                </a>
              </li>
            )}
            <li>
              <a href={comUtm("/", "site")}>Site completo</a>
            </li>
            <li>
              <a href="/privacidade">Privacidade</a>
            </li>
          </ul>
          <p>© {ANO_DO_BUILD} German Tech · Toledo (PR)</p>
        </footer>
      </div>
    </FundoCinema>
  );
}
