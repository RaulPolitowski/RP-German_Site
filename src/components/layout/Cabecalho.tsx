"use client";

import { usePathname } from "next/navigation";
import { MenuCelular } from "./MenuCelular";
import { MenuSuspenso } from "./MenuSuspenso";
import { Botao } from "@/components/marca/Botao";
import { Icone } from "@/components/marca/Icone";
import { Logo } from "@/components/marca/Logo";
import { LINK_AREA_DO_CLIENTE, LINK_DEMONSTRACAO, MENU_PRINCIPAL } from "@/dados/navegacao";
// direto do contatos.json: o @/lib/dados levaria TODOS os dados do site (vídeos, FAQ...) para o JS do navegador
import contatos from "@/dados/contatos.json";

/**
 * YouTube e Instagram no cabeçalho: o ícone OFICIAL de cada rede (sem recolorir; Instagram no
 * mínimo de 29 px da Meta). Caminhos fixos de propósito: importar o logos-parceiros.json aqui
 * (ou o @/lib/dados) levaria a lista inteira para o JS de todas as páginas. O Instagram usa a cópia leve do glifo
 * oficial (scripts/gerar-icone-instagram-leve.mjs): o SVG oficial tem 57 KB.
 */
const REDES_DO_CABECALHO = [
  { id: "youtube", icone: "/marca/parceiros/youtube-icone.svg", largura: 36, altura: 25, rotulo: "Canal da German Tech no YouTube", dica: "Inscreva-se no nosso canal", link: (u: string) => `${u}?sub_confirmation=1` },
  { id: "instagram", icone: "/marca/parceiros/instagram-icone-96.png", largura: 29, altura: 29, rotulo: "German Tech no Instagram", dica: "Siga a gente no Instagram", link: (u: string) => u },
];
function IconesDasRedes({ className, comNome }: { className: string; comNome?: boolean }) {
  return (
    <span className={className}>
      {REDES_DO_CABECALHO.map((r) => {
        const rede = contatos.redes.find((x) => x.id === r.id);
        if (!rede) return null;
        return (
          <a key={r.id} href={r.link(rede.url)} target="_blank" rel="noopener" aria-label={comNome ? undefined : `${r.rotulo} (abre em nova aba)`} data-rede={r.id} data-origem="cabecalho">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={r.icone} alt="" width={r.largura} height={r.altura} decoding="async" />
            {/* balão ao passar o mouse (ou ao chegar pelo teclado): diz o que o clique faz */}
            {!comNome && (
              <span className="gt-cabecalho__dica" aria-hidden="true">
                <strong>{r.dica}</strong>
                <small>{rede.usuario} · abre em nova aba</small>
              </span>
            )}
            {comNome && (
              <span>
                {r.id === "youtube" ? "YouTube" : "Instagram"} <small>{rede.usuario}</small>
                <span className="sr-only"> (abre em nova aba)</span>
              </span>
            )}
          </a>
        );
      })}
    </span>
  );
}

/**
 * Cabeçalho fixo (sticky), sempre escuro: logo, menu, "Área do cliente" e o
 * botão "Solicite sua demonstração". Marca o item da página atual (aria-current).
 * Abaixo de 1180 px o menu vira o botão "Menu"; abaixo de 640 px o botão de
 * demonstração vai para dentro do menu (não cabe ao lado da logo).
 */
export function Cabecalho() {
  const atual = usePathname() ?? "/";
  return (
    <header className="gt-cabecalho" data-tema="escuro">
      <a className="gt-pular" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div className="gt-cabecalho__barra">
        <a className="gt-cabecalho__marca" href="/" aria-label="German Tech — página inicial">
          <Logo decorativa />
        </a>

        <nav className="gt-nav" aria-label="Principal">
          <ul>
            {MENU_PRINCIPAL.map((e) =>
              e.tipo === "grupo" ? (
                <li key={e.id}>
                  <MenuSuspenso rotulo={e.rotulo} itens={e.itens} atual={atual} />
                </li>
              ) : (
                <li key={e.href}>
                  <a className="gt-nav__link" href={e.href} aria-current={e.href === atual ? "page" : undefined}>
                    {e.rotulo}
                  </a>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="gt-cabecalho__acoes">
          <a className="gt-link-cliente" href={LINK_AREA_DO_CLIENTE.href} aria-current={atual === LINK_AREA_DO_CLIENTE.href ? "page" : undefined}>
            <Icone nome="usuario" />
            {LINK_AREA_DO_CLIENTE.rotulo}
          </a>
          <Botao href={LINK_DEMONSTRACAO.href} tamanho="pequeno" className="gt-cabecalho__cta">
            {LINK_DEMONSTRACAO.rotulo}
          </Botao>
          <IconesDasRedes className="gt-cabecalho__redes" />
          <MenuCelular
            cabeca={
              <a className="gt-cabecalho__marca" href="/" aria-label="German Tech — página inicial">
                <Logo decorativa />
              </a>
            }
          >
            <nav aria-label="Menu do celular">
              <div className="gt-menu-celular__grupos">
                {MENU_PRINCIPAL.filter((e) => e.tipo === "grupo").map((g) =>
                  g.tipo === "grupo" ? (
                    <div key={g.id} className="gt-menu-celular__grupo">
                      <h2 className="gt-rotulo">{g.rotulo}</h2>
                      <ul>
                        {g.itens.map((it) => (
                          <li key={it.href}>
                            <a href={it.href} aria-current={it.href === atual ? "page" : undefined}>
                              {it.rotulo}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null,
                )}
                <div className="gt-menu-celular__grupo">
                  <h2 className="gt-rotulo">Mais</h2>
                  <ul>
                    {MENU_PRINCIPAL.filter((e) => e.tipo === "link").map((l) =>
                      l.tipo === "link" ? (
                        <li key={l.href}>
                          <a href={l.href} aria-current={l.href === atual ? "page" : undefined}>
                            {l.rotulo}
                          </a>
                        </li>
                      ) : null,
                    )}
                  </ul>
                </div>
              </div>
              <div className="gt-menu-celular__grupo gt-menu-celular__grupo--redes">
                <h2 className="gt-rotulo">Siga a German Tech</h2>
                <IconesDasRedes className="gt-menu-celular__redes" comNome />
              </div>
              <div className="gt-menu-celular__acoes">
                <Botao href={LINK_DEMONSTRACAO.href} tamanho="grande" bloco>
                  {LINK_DEMONSTRACAO.rotulo}
                </Botao>
                <Botao href={LINK_AREA_DO_CLIENTE.href} variante="secundario" icone="usuario" bloco>
                  {LINK_AREA_DO_CLIENTE.rotulo}
                </Botao>
              </div>
            </nav>
          </MenuCelular>
        </div>
      </div>
    </header>
  );
}
