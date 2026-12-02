"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cx } from "@/lib/cx";

export type PropsPreviaVideo = {
  /** mp4 mudo de 3–4 s (H.264, 480–640 px, ~22–86 KB) */
  src: string;
  /** pôster WebP/AVIF (5–15 KB): é o que aparece até a prévia tocar e no celular */
  poster: string;
  largura?: number;
  altura?: number;
  /** imagem de fundo no lugar do pôster (ex.: a capa do vídeo). Com fundo, o pôster NÃO vai no <video> (o navegador baixaria todos na carga, mesmo com preload="none"): o vídeo só aparece quando já está tocando */
  fundo?: ReactNode;
  /** conteúdo por cima (título, duração) */
  children?: ReactNode;
  className?: string;
};

const FINO = "(hover: hover) and (pointer: fine)";
const REDUZIDO = "(prefers-reduced-motion: reduce)";

/**
 * Prévia muda no HOVER, só em mouse/trackpad e sem "menos movimento".
 * - 0 byte de vídeo antes do hover (preload="none" e o src só entra no 1º hover);
 * - pausa ao sair do hover e ao sair da tela;
 * - no celular nunca toca: fica o pôster;
 * - é decorativa (aria-hidden): o cartão em volta é quem tem o nome e a duração.
 * O gatilho é o elemento mais próximo com [data-previa-gatilho] (o cartão/link
 * inteiro) ou, se não houver, a própria prévia.
 */
export function PreviaVideo({ src, poster, largura = 640, altura = 360, fundo, children, className }: PropsPreviaVideo) {
  const raiz = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [tocando, setTocando] = useState(false);

  useEffect(() => {
    const el = raiz.current;
    const v = video.current;
    if (!el || !v) return;
    if (!window.matchMedia(FINO).matches || window.matchMedia(REDUZIDO).matches) return;
    const gatilho = el.closest<HTMLElement>("[data-previa-gatilho]") ?? el;
    let visivel = true;

    const tocar = () => {
      if (!visivel) return;
      if (!v.getAttribute("src")) v.setAttribute("src", src);
      v.play()
        .then(() => setTocando(true))
        .catch(() => setTocando(false));
    };
    const parar = () => {
      v.pause();
      v.currentTime = 0;
      setTocando(false);
    };
    gatilho.addEventListener("pointerenter", tocar);
    gatilho.addEventListener("pointerleave", parar);
    gatilho.addEventListener("focusin", tocar);
    gatilho.addEventListener("focusout", parar);
    const io = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting;
      if (!visivel) parar();
    });
    io.observe(el);
    return () => {
      gatilho.removeEventListener("pointerenter", tocar);
      gatilho.removeEventListener("pointerleave", parar);
      gatilho.removeEventListener("focusin", tocar);
      gatilho.removeEventListener("focusout", parar);
      io.disconnect();
    };
  }, [src]);

  return (
    <div
      ref={raiz}
      className={cx("gt-previa", className)}
      style={{ ["--previa-proporcao" as string]: `${largura} / ${altura}` }}
      data-tocando={tocando ? "" : undefined}
    >
      {fundo ?? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={poster} alt="" width={largura} height={altura} loading="lazy" decoding="async" />
      )}
      <video ref={video} muted playsInline loop preload="none" aria-hidden="true" tabIndex={-1} width={largura} height={altura} />
      {children && <div className="gt-previa__sobre">{children}</div>}
    </div>
  );
}
