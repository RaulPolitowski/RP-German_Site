"use client";

import { useEffect, useRef, useState } from "react";
import { Icone } from "@/components/marca/Icone";

export type PrintDeCliente = { id: string; trecho: string; largura: number; altura: number; pequena: number };

/** Arquivos da frente de mídia: /midia/fotos/<id>-<largura>.avif|webp (o sufixo é a LARGURA). */
function srcs(p: PrintDeCliente) {
  const base = `/midia/fotos/${p.id}`;
  const lista = (ext: string) => `${base}-${p.pequena}.${ext} ${p.pequena}w, ${base}-${p.largura}.${ext} ${p.largura}w`;
  return { avif: lista("avif"), webp: lista("webp"), grande: `${base}-${p.largura}.webp`, grandeAvif: `${base}-${p.largura}.avif` };
}

/**
 * 11. CLIENTES — prints reais de conversas, inteiros (sem recorte). Carrossel que
 * NUNCA anda sozinho: setas "Anterior"/"Próximo", rolagem com o dedo, teclado
 * (Tab entra em cada print, Enter amplia). Cada print abre ampliado numa janela
 * que fecha com Esc e devolve o foco.
 */
export function Clientes({ prints }: { prints: PrintDeCliente[] }) {
  const trilho = useRef<HTMLUListElement>(null);
  const janela = useRef<HTMLDialogElement>(null);
  const quemAbriu = useRef<HTMLElement | null>(null);
  const [aberto, setAberto] = useState<number | null>(null);
  const [atual, setAtual] = useState(0);
  const [limites, setLimites] = useState({ inicio: true, fim: false });

  // qual print está mais à esquerda (para "n de total") e se dá para andar
  useEffect(() => {
    const t = trilho.current;
    if (!t) return;
    const medir = () => {
      const itens = Array.from(t.children) as HTMLElement[];
      const esq = t.getBoundingClientRect().left;
      let i = itens.findIndex((li) => li.getBoundingClientRect().right > esq + 24);
      if (i < 0) i = 0;
      setAtual(i);
      setLimites({ inicio: t.scrollLeft <= 4, fim: t.scrollLeft + t.clientWidth >= t.scrollWidth - 4 });
    };
    // a 1ª medida só quando o carrossel aparece (antes disso valem 1 de N e "Anterior" desligado)
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) medir();
    });
    io.observe(t);
    t.addEventListener("scroll", medir, { passive: true });
    window.addEventListener("resize", medir);
    return () => {
      io.disconnect();
      t.removeEventListener("scroll", medir);
      window.removeEventListener("resize", medir);
    };
  }, []);

  const andar = (dir: 1 | -1) => {
    const t = trilho.current;
    if (!t) return;
    const alvo = t.children[Math.min(prints.length - 1, Math.max(0, atual + dir))] as HTMLElement | undefined;
    if (!alvo) return;
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollTo({ left: alvo.offsetLeft - t.offsetLeft - 2, behavior: reduzido ? "auto" : "smooth" });
  };

  useEffect(() => {
    const d = janela.current;
    if (!d) return;
    if (aberto !== null && !d.open) d.showModal();
    if (aberto === null && d.open) d.close();
  }, [aberto]);

  const p = aberto !== null ? prints[aberto] : null;
  const s = p ? srcs(p) : null;

  return (
    <div className="hm-clientes" role="region" aria-roledescription="carrossel" aria-label="Depoimentos de clientes">
      <div className="hm-clientes__controles">
        <p className="hm-clientes__contagem" aria-live="polite">
          {atual + 1} de {prints.length}
        </p>
        <button type="button" className="hm-clientes__seta" onClick={() => andar(-1)} disabled={limites.inicio} aria-label="Anterior">
          <Icone nome="seta" />
        </button>
        <button type="button" className="hm-clientes__seta" onClick={() => andar(1)} disabled={limites.fim} aria-label="Próximo">
          <Icone nome="seta" />
        </button>
      </div>

      <ul ref={trilho} className="hm-clientes__trilho" data-lenis-prevent>
        {prints.map((pr, i) => {
          const f = srcs(pr);
          const alto = pr.altura > pr.largura * 1.2;
          return (
            <li key={pr.id} className={alto ? "hm-print hm-print--alto" : "hm-print"} aria-roledescription="slide" aria-label={`${i + 1} de ${prints.length}`}>
              <button
                type="button"
                className="hm-print__botao"
                onClick={(e) => {
                  quemAbriu.current = e.currentTarget;
                  setAberto(i);
                }}
                aria-label={`Ampliar: conversa de WhatsApp de um cliente: "${pr.trecho}"`}
              >
                <picture>
                  <source type="image/avif" srcSet={f.avif} sizes="(min-width: 900px) 420px, 80vw" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={f.grande}
                    srcSet={f.webp}
                    sizes="(min-width: 900px) 420px, 80vw"
                    width={pr.largura}
                    height={pr.altura}
                    alt={`Conversa de WhatsApp de um cliente: "${pr.trecho}"`}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
                <span className="hm-print__lupa" aria-hidden="true">
                  <Icone nome="busca" />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={janela}
        className="hm-clientes__janela"
        aria-label="Depoimento ampliado"
        onClose={() => {
          setAberto(null);
          quemAbriu.current?.focus();
        }}
        onClick={(e) => {
          if (e.target === janela.current) janela.current?.close();
        }}
      >
        <div className="hm-clientes__janela-barra" data-tema="escuro">
          <span>Conversa real de cliente</span>
          <button type="button" className="gt-dialogo-video__fechar" aria-label="Fechar" onClick={() => janela.current?.close()}>
            <Icone nome="fechar" />
          </button>
        </div>
        {p && s && (
          <picture>
            <source type="image/avif" srcSet={s.grandeAvif} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.grande} width={p.largura} height={p.altura} alt={`Conversa de WhatsApp de um cliente: "${p.trecho}"`} />
          </picture>
        )}
      </dialog>
    </div>
  );
}
