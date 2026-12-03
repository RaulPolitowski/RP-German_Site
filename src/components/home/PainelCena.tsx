"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { useCena } from "@/components/marca/CenaPresa";
import { Icone, type NomeIcone } from "@/components/marca/Icone";
import { carregarGsap } from "@/movimento/carregar";
import { TELAS, Tela } from "./Tela";

export type CartaoDoPainel = { rotulo: string; valor: string; nota: string; icone: NomeIcone };

/** onde cada cartão "salta" (em % da tela) e o ponto da tela de onde ele sai */
const LUGARES: Array<{ cartao: CSSProperties; ponto: [number, number] }> = [
  { cartao: { left: "-2%", top: "-12%" }, ponto: [34, 10] },
  { cartao: { right: "-2%", top: "-10%" }, ponto: [70, 10] },
  { cartao: { left: "-3%", top: "50%" }, ponto: [40, 58] },
  { cartao: { right: "-2%", top: "72%" }, ponto: [34, 92] },
];

/**
 * A pilha de telas REAIS do Painel (protótipo 04): deitada em perspectiva, ela
 * se abre, a tela da frente endireita, os números saltam em profundidade e o
 * celular entra. Uma timeline GSAP pausada segue o progresso da <CenaPresa>.
 * Sem GSAP (ou antes de ele carregar) fica o estado final: tela reta, cartões e celular.
 */
export function PainelCena({ cartoes }: { cartoes: CartaoDoPainel[] }) {
  const raiz = useRef<HTMLDivElement>(null);
  const { aoProgredir, estatica } = useCena();

  useEffect(() => {
    if (estatica || window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 899px)").matches) return;
    let cancelado = false;
    let desfazer: (() => void) | undefined;
    carregarGsap().then(({ gsap }) => {
      const el = raiz.current;
      if (cancelado || !el) return;
      const q = gsap.utils.selector(el);
      const ctx = gsap.context(() => {
        const pilha = q(".hm-pilha")[0];
        gsap.set(pilha, { rotationX: 50, rotationZ: -26, y: 30, scale: 0.84 });
        gsap.set(q(".hm-pilha__j1"), { z: 0 });
        gsap.set(q(".hm-pilha__j2"), { z: -90, opacity: 1 });
        gsap.set(q(".hm-pilha__j3"), { z: -180, opacity: 1 });
        gsap.set(q(".hm-pilha__cartao"), { opacity: 0, z: 0, y: 20, scale: 0.9 });
        gsap.set(q(".hm-pilha__ponto, .hm-pilha__legenda"), { opacity: 0 });
        gsap.set(q(".hm-pilha__celular"), { opacity: 0, x: 140, rotationY: -35, z: 200 });

        const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
        tl.to(q(".hm-pilha__j2"), { z: -230, duration: 2, ease: "power2.inOut" }, 0)
          .to(q(".hm-pilha__j3"), { z: -460, duration: 2, ease: "power2.inOut" }, 0)
          .to(pilha, { rotationZ: -18, y: 0, duration: 2, ease: "power2.inOut" }, 0)
          .to(pilha, { rotationX: 0, rotationZ: 0, scale: 1, duration: 2.6, ease: "expo.inOut" }, 2.2)
          .to(q(".hm-pilha__j2, .hm-pilha__j3"), { opacity: 0, z: -900, duration: 2, ease: "power2.in" }, 2.4)
          .to(q(".hm-pilha__ponto"), { opacity: 1, duration: 0.6, stagger: 0.4 }, 4.9);
        q(".hm-pilha__cartao").forEach((c, i) => {
          tl.to(c, { opacity: 1, z: 90, y: 0, scale: 1, duration: 1.2, ease: "back.out(1.6)" }, 5.0 + i * 0.45);
        });
        tl.to(q(".hm-pilha__legenda"), { opacity: 1, duration: 0.6 }, 5.6)
          .to(q('.hm-pilha__cartao[data-c="1"], .hm-pilha__cartao[data-c="3"], .hm-pilha__ponto'), { opacity: 0, duration: 0.8, ease: "power1.in" }, 8.1)
          .to(pilha, { rotationY: -12, rotationX: 6, x: -24, duration: 2, ease: "power2.inOut" }, 8.2)
          .to(q(".hm-pilha__celular"), { opacity: 1, x: 0, rotationY: -8, z: 60, duration: 2.2, ease: "expo.out" }, 8.4)
          .to({}, { duration: 1.4 });

        const parar = aoProgredir((p) => tl.progress(p));
        return () => parar();
      }, el);
      desfazer = () => ctx.revert();
    });
    return () => {
      cancelado = true;
      desfazer?.();
    };
  }, [aoProgredir, estatica]);

  return (
    <div ref={raiz} className="hm-pilha-cena">
      <div className="hm-pilha">
        <figure className="hm-pilha__janela hm-pilha__j3">
          <span className="hm-pilha__barra" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>German Tech · Automação de WhatsApp</span>
          </span>
          <Tela tela={TELAS.automacao} alt="" sizes="(min-width: 1100px) 640px, 56vw" className="hm-pilha__img" />
        </figure>
        <figure className="hm-pilha__janela hm-pilha__j2">
          <span className="hm-pilha__barra" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>German Tech · Financeiro</span>
          </span>
          <Tela tela={TELAS.financeiro} alt="" sizes="(min-width: 1100px) 640px, 56vw" className="hm-pilha__img" />
        </figure>
        <figure className="hm-pilha__janela hm-pilha__j1">
          <span className="hm-pilha__barra" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>German Tech · Painel do Gestor</span>
          </span>
          <div className="hm-pilha__area">
            <Tela
              tela={TELAS.painel}
              alt="Tela do Painel do Gestor do German Tech mostrando as vendas de hoje, o mês até agora e o que precisa da sua atenção, com dados de demonstração"
              sizes="(min-width: 1100px) 640px, 56vw"
              className="hm-pilha__img"
            />
            {LUGARES.slice(0, cartoes.length).map((l, i) => (
              <span key={i} className="hm-pilha__ponto" aria-hidden="true" style={{ left: `${l.ponto[0]}%`, top: `${l.ponto[1]}%` }} />
            ))}
          </div>
          <span className="gt-chip gt-chip--pequeno hm-pilha__marcador" aria-hidden="true">
            <Icone nome="painel" />
            Painel do Gestor
          </span>
          {cartoes.map((c, i) => (
            <div key={c.rotulo} className="hm-pilha__cartao" data-c={i} style={LUGARES[i % LUGARES.length].cartao}>
              <div className="gt-cartao-claro hm-pilha__cartao-claro">
                <span className="gt-cartao-claro__rotulo">
                  <Icone nome={c.icone} />
                  {c.rotulo}
                </span>
                <strong className="hm-pilha__valor">{c.valor}</strong>
                <span className="hm-pilha__nota">{c.nota}</span>
              </div>
            </div>
          ))}
          <span className="hm-pilha__legenda">Exemplo com dados de demonstração.</span>
        </figure>
      </div>
      <div className="hm-pilha__celular">
        <Tela
          tela={TELAS.painelCelular}
          alt="O Painel do Gestor no celular, com as vendas de hoje, o mês contra a meta e o resultado do mês, com dados de demonstração"
          sizes="190px"
          className="hm-pilha__celular-img"
        />
        <span className="gt-chip gt-chip--pequeno hm-pilha__celular-chip" aria-hidden="true">
          <Icone nome="painel" />
          No celular também
        </span>
      </div>
    </div>
  );
}
