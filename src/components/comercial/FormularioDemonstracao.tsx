"use client";

import "./comercial.css";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AvisoDeHorario } from "@/components/blocos/AvisoDeHorario";
import { Botao } from "@/components/marca/Botao";
import { Icone } from "@/components/marca/Icone";
import { linkComercial, WHATSAPP_COMERCIAL } from "@/lib/comercial";
import { DADOS_DO_CONFIGURADOR as D } from "./regra";

/**
 * Formulário curto da demonstração (demonstracao.md §3, opção B da pendência
 * 21): NÃO GRAVA NADA. Confere os 4 campos, monta a mensagem e abre o
 * WhatsApp do comercial com tudo escrito; a pessoa só toca em enviar. Nunca diz
 * "enviado": diz que o WhatsApp foi aberto, e deixa o botão para abrir de novo.
 * A campanha (utm guardado pela <RastreioDeOrigem>) vai junto na mensagem.
 */
type IdCampo = "nome" | "whatsapp" | "negocio" | "cidade";
type Valores = Record<IdCampo, string>;

const NEGOCIOS = [...Object.values(D.textos.negocio), "Outro"];
const ORIGEM = "Demonstração · Formulário";
const GUARDA_UTM = "gt-utm";

/** (45) 99999-9999 ou (45) 3056-9087, enquanto digita */
export function mascaraTelefone(texto: string): string {
  const d = texto.replace(/\D/g, "").slice(0, 11);
  if (d.length === 0) return "";
  if (d.length <= 2) return `(${d}`;
  const ddd = d.slice(0, 2);
  const resto = d.slice(2);
  if (resto.length <= 4) return `(${ddd}) ${resto}`;
  if (d.length <= 10) return `(${ddd}) ${resto.slice(0, 4)}-${resto.slice(4)}`;
  return `(${ddd}) ${resto.slice(0, 5)}-${resto.slice(5)}`;
}

function conferir(v: Valores): Partial<Record<IdCampo, string>> {
  const erros: Partial<Record<IdCampo, string>> = {};
  if (v.nome.trim().length < 2) erros.nome = "Escreva o seu nome.";
  const digitos = v.whatsapp.replace(/\D/g, "").length;
  if (digitos < 10 || digitos > 11) erros.whatsapp = "Confira o número: precisa do DDD e de 10 ou 11 dígitos.";
  if (!v.negocio) erros.negocio = "Escolha o tipo do seu negócio.";
  if (v.cidade.trim().length < 2) erros.cidade = "Escreva a sua cidade.";
  return erros;
}

function campanhaGuardada(): string {
  try {
    const u = JSON.parse(sessionStorage.getItem(GUARDA_UTM) || "{}") as Record<string, string>;
    return ["utm_source", "utm_medium", "utm_campaign", "utm_content"].map((k) => u[k]).filter(Boolean).join(" / ");
  } catch {
    return "";
  }
}

export function FormularioDemonstracao() {
  const base = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [v, setV] = useState<Valores>({ nome: "", whatsapp: "", negocio: "", cidade: "" });
  const [erros, setErros] = useState<Partial<Record<IdCampo, string>>>({});
  const [tentou, setTentou] = useState(false);
  const [aberto, setAberto] = useState<{ nome: string; href: string } | null>(null);
  const resumo = useRef<HTMLParagraphElement>(null);
  const tituloPronto = useRef<HTMLHeadingElement>(null);
  const campos = useRef<Partial<Record<IdCampo, HTMLInputElement | HTMLSelectElement | null>>>({});

  useEffect(() => {
    if (aberto) tituloPronto.current?.focus();
  }, [aberto]);

  const mudar = (id: IdCampo, valor: string) => {
    const novo = { ...v, [id]: id === "whatsapp" ? mascaraTelefone(valor) : valor };
    setV(novo);
    if (tentou) setErros(conferir(novo));
  };

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    setTentou(true);
    const achados = conferir(v);
    setErros(achados);
    const ids = Object.keys(achados) as IdCampo[];
    if (ids.length) {
      campos.current[ids[0]]?.focus();
      return;
    }
    const campanha = campanhaGuardada();
    const extra: Record<string, string> = {
      Nome: v.nome.trim(),
      WhatsApp: v.whatsapp,
      Negócio: v.negocio,
      Cidade: v.cidade.trim(),
    };
    if (campanha) extra.Campanha = campanha;
    const href = linkComercial(ORIGEM, "Quero uma demonstração.", extra);
    window.dispatchEvent(new CustomEvent("gt:contato", { detail: { setor: "comercial", origem: ORIGEM } }));
    const janela = window.open(href, "_blank");
    if (janela) janela.opener = null;
    setAberto({ nome: v.nome.trim().split(/\s+/)[0], href });
  };

  if (aberto) {
    return (
      <div className="gt-demo-form gt-demo-form--pronto gt-vidro" data-tema="escuro" data-formulario-pronto>
        <span className="gt-demo-form__selo" aria-hidden="true">
          <Icone nome="whatsapp" />
        </span>
        <h3 ref={tituloPronto} tabIndex={-1} className="gt-demo-form__titulo-pronto">
          Pronto, {aberto.nome}! Abrimos o WhatsApp com o seu pedido.
        </h3>
        <p className="gt-vidro__texto">É só tocar em enviar. A mensagem já vai com o seu nome, o seu negócio e a sua cidade.</p>
        <AvisoDeHorario setor="comercial" />
        <p className="gt-demo-form__depois">O WhatsApp não abriu? Toque no botão abaixo.</p>
        <div className="gt-acoes">
          <Botao href={aberto.href} externo icone="whatsapp" tamanho="grande" data-contato="comercial" data-origem={ORIGEM} data-utm="ok">
            Abrir o WhatsApp de novo
          </Botao>
          <button type="button" className="gt-demo-form__corrigir" onClick={() => setAberto(null)}>
            Corrigir os meus dados
          </button>
        </div>
      </div>
    );
  }

  const nErros = Object.keys(erros).length;
  const campo = (id: IdCampo, rotulo: string, entrada: ReactNode) => (
    <div className="gt-campo" data-invalido={erros[id] ? "" : undefined}>
      <label className="gt-campo__rotulo" htmlFor={`${base}-${id}`}>
        {rotulo}
      </label>
      {entrada}
      {erros[id] && (
        <p id={`${base}-${id}-erro`} className="gt-campo__erro">
          <Icone nome="alerta" />
          {erros[id]}
        </p>
      )}
    </div>
  );
  const comuns = (id: IdCampo) => ({
    id: `${base}-${id}`,
    name: id,
    "aria-invalid": erros[id] ? true : undefined,
    "aria-describedby": erros[id] ? `${base}-${id}-erro` : undefined,
    required: true,
  });

  return (
    <form className="gt-demo-form gt-vidro" data-tema="escuro" onSubmit={enviar} noValidate aria-label="Pedido de demonstração" data-formulario-demonstracao>
      <noscript>
        <p className="gt-campo__dica">
          Sem JavaScript, o formulário não monta a mensagem. Chame o comercial direto no WhatsApp: (45) 3056-9087 (wa.me/{WHATSAPP_COMERCIAL}).
        </p>
      </noscript>
      {tentou && nErros > 0 && (
        <p ref={resumo} className="gt-demo-form__resumo" role="alert">
          <Icone nome="alerta" />
          {nErros === 1 ? "Falta 1 informação. Confira o campo marcado." : `Faltam ${nErros} informações. Confira os campos marcados.`}
        </p>
      )}
      <div className="gt-demo-form__grade">
        {campo(
          "nome",
          "Seu nome",
          <div className="gt-campo__caixa">
            <input
              {...comuns("nome")}
              ref={(el) => {
                campos.current.nome = el;
              }}
              className="gt-campo__entrada"
              type="text"
              autoComplete="name"
              placeholder="Como podemos te chamar?"
              value={v.nome}
              onChange={(e) => mudar("nome", e.target.value)}
            />
          </div>,
        )}
        {campo(
          "whatsapp",
          "WhatsApp com DDD",
          <div className="gt-campo__caixa">
            <input
              {...comuns("whatsapp")}
              ref={(el) => {
                campos.current.whatsapp = el;
              }}
              className="gt-campo__entrada"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="(45) 99999-9999"
              value={v.whatsapp}
              onChange={(e) => mudar("whatsapp", e.target.value)}
            />
          </div>,
        )}
        {campo(
          "negocio",
          "Tipo de negócio",
          <div className="gt-campo__caixa">
            <select
              {...comuns("negocio")}
              ref={(el) => {
                campos.current.negocio = el;
              }}
              className="gt-campo__entrada"
              data-vazio={v.negocio ? undefined : ""}
              value={v.negocio}
              onChange={(e) => mudar("negocio", e.target.value)}
            >
              <option value="">Escolha uma opção</option>
              {NEGOCIOS.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
            <Icone nome="seta-baixo" className="gt-campo__seta" />
          </div>,
        )}
        {campo(
          "cidade",
          "Cidade",
          <div className="gt-campo__caixa">
            <input
              {...comuns("cidade")}
              ref={(el) => {
                campos.current.cidade = el;
              }}
              className="gt-campo__entrada"
              type="text"
              autoComplete="address-level2"
              placeholder="Cidade e estado"
              value={v.cidade}
              onChange={(e) => mudar("cidade", e.target.value)}
            />
          </div>,
        )}
      </div>
      <p className="gt-demo-form__privacidade">
        Usamos os seus dados só para falar com você sobre a demonstração. Não vendemos nem passamos para ninguém. Nada fica guardado no site: os dados vão só
        na mensagem que você envia pelo WhatsApp.{" "}
        <a className="gt-link" href="/privacidade">
          Política de privacidade
        </a>
      </p>
      <Botao type="submit" tamanho="grande" icone="whatsapp" className="gt-demo-form__enviar">
        Solicitar minha demonstração
      </Botao>
      <p className="gt-demo-form__depois">Abrimos o WhatsApp do comercial com o seu pedido escrito. É só tocar em enviar.</p>
    </form>
  );
}
