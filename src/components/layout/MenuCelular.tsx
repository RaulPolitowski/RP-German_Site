"use client";

import { useRef, type ReactNode } from "react";
import { Icone } from "@/components/marca/Icone";

/**
 * Menu de celular e tablet (abaixo de 1180 px): botão "Menu" que abre um
 * <dialog> modal em tela cheia. O dialog nativo prende o foco, fecha no Esc e
 * deixa o resto da página inerte. Ao fechar, o foco volta ao botão.
 * Existe em TODAS as páginas (vem do layout) — o site atual perdia o menu em
 * Planos e Nossa História.
 */
export function MenuCelular({ cabeca, children }: { cabeca: ReactNode; children: ReactNode }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const botao = useRef<HTMLButtonElement>(null);

  const abrir = () => dialogo.current?.showModal();
  const fechar = () => dialogo.current?.close();

  return (
    <>
      <button
        ref={botao}
        type="button"
        className="gt-menu-botao"
        aria-haspopup="dialog"
        aria-controls="menu-celular"
        onClick={abrir}
      >
        <Icone nome="menu" />
        <span>Menu</span>
      </button>
      <dialog
        ref={dialogo}
        id="menu-celular"
        className="gt-menu-celular"
        aria-label="Menu"
        data-tema="escuro"
        onClose={() => botao.current?.focus()}
        onClick={(e) => {
          // clicar num link fecha o menu (a página nova carrega em seguida)
          if ((e.target as HTMLElement).closest("a")) fechar();
        }}
      >
        <div className="gt-menu-celular__topo">
          {cabeca}
          <button type="button" className="gt-menu-botao" onClick={fechar} aria-label="Fechar o menu" autoFocus>
            <Icone nome="fechar" />
          </button>
        </div>
        <div className="gt-menu-celular__corpo">{children}</div>
      </dialog>
    </>
  );
}
