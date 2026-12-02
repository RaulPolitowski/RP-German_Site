/**
 * MOTOR do configurador "Monte o seu pacote" (planos.md §8). Funções puras,
 * sem React: recebem as respostas e devolvem o pacote, as turbinas, o "por
 * quê", a dor → selo, o vídeo do negócio e as linhas da mensagem do WhatsApp.
 * Toda a regra vem de src/dados/configurador.json (trocar pacote = trocar o JSON).
 *
 * Funciona com respostas PARCIAIS (a prévia ao vivo usa isso): o que ainda não
 * foi respondido simplesmente não casa com nenhuma condição.
 */
import dados from "@/dados/configurador.json";

export type IdNegocio = keyof typeof dados.textos.negocio;
export type IdCanal = keyof typeof dados.textos.canais;
export type IdDor = keyof typeof dados.textos.dor;
export type IdPorte = keyof typeof dados.textos.porte;

export type Respostas = {
  negocio?: IdNegocio;
  canais: IdCanal[];
  dor?: IdDor;
  porte?: IdPorte;
};

export type VideoRef = { id: string; inicio: number; legenda?: string };

export type Turbina = { id: string; rotulo: string; icone: string; incluso: boolean; confirmar: boolean };

export type Recomendacao = {
  /** id do pacote em pacotes.json (null enquanto o negócio não foi respondido) */
  pacote: string | null;
  turbinas: Turbina[];
  /** "Você vende no balcão e no iFood." · "Você quer resolver: …" · "1 caixa ou computador." */
  porque: string[];
  dor: { cartao: string; selo: string; frase: string; video: VideoRef } | null;
  video: VideoRef | null;
  /** ids do mapa do sistema que acendem */
  modulos: string[];
  /** chips a mais do pacote (Gourmet: Mesas, Comanda eletrônica…) */
  extras: string[];
};

type Condicao = Partial<{
  negocio: string[];
  dor: string[];
  porte: string[];
  canais_tem: string[];
  canais_sem: string[];
  canais_exatamente: string[];
  pacote_diferente: string;
  pacote_igual: string;
  pacote_em: string[];
}>;

type Contexto = { r: Respostas; pacote: string | null };

/** Uma chave da condição contra as respostas (false quando a resposta ainda não existe). */
function chaveCasa(chave: keyof Condicao, valor: string | string[], { r, pacote }: Contexto): boolean {
  const lista = Array.isArray(valor) ? valor : [valor];
  switch (chave) {
    case "negocio":
      return !!r.negocio && lista.includes(r.negocio);
    case "dor":
      return !!r.dor && lista.includes(r.dor);
    case "porte":
      return !!r.porte && lista.includes(r.porte);
    case "canais_tem":
      return lista.some((c) => (r.canais as string[]).includes(c));
    case "canais_sem":
      return !lista.some((c) => (r.canais as string[]).includes(c));
    case "canais_exatamente":
      return r.canais.length === lista.length && lista.every((c) => (r.canais as string[]).includes(c));
    case "pacote_diferente":
      return pacote !== null && pacote !== valor;
    case "pacote_igual":
      return pacote === valor;
    case "pacote_em":
      return pacote !== null && lista.includes(pacote);
    default:
      return false;
  }
}

function todas(c: Condicao | undefined, ctx: Contexto): boolean {
  if (!c) return true;
  return (Object.keys(c) as Array<keyof Condicao>).every((k) => chaveCasa(k, c[k] as string | string[], ctx));
}

function alguma(c: Condicao | undefined, ctx: Contexto): boolean {
  if (!c) return true;
  return (Object.keys(c) as Array<keyof Condicao>).some((k) => chaveCasa(k, c[k] as string | string[], ctx));
}

type RegraTurbina = (typeof dados.regra.turbinas)[number] & {
  se?: Condicao;
  se_algum?: Condicao;
  e_algum?: Condicao;
  exceto_negocio?: string[];
  minimo?: string;
  incluso?: boolean;
  confirmar?: boolean;
  rotulo_no_gourmet?: string;
};

const REGRA = dados.regra;
const ORDEM = REGRA.ordem_pacotes;
const FIXO = REGRA.pacote_fixo;

function turbinaVale(t: RegraTurbina, ctx: Contexto): boolean {
  if (t.exceto_negocio && ctx.r.negocio && t.exceto_negocio.includes(ctx.r.negocio)) return false;
  if (t.se && !todas(t.se, ctx)) return false;
  if (t.se_algum && !alguma(t.se_algum, ctx)) return false;
  if (t.e_algum && !alguma(t.e_algum, ctx)) return false;
  return true;
}

/** "no balcão, no iFood e pelo WhatsApp" */
export function juntarComE(itens: string[]): string {
  if (itens.length <= 1) return itens.join("");
  return `${itens.slice(0, -1).join(", ")} e ${itens[itens.length - 1]}`;
}

function maiuscula(t: string): string {
  return t ? t[0].toUpperCase() + t.slice(1) : t;
}

export function textoDosCanais(canais: IdCanal[]): string {
  // na ordem das opções (não na ordem em que a pessoa marcou)
  const ordem = Object.keys(dados.textos.canais) as IdCanal[];
  return juntarComE(ordem.filter((c) => canais.includes(c)).map((c) => dados.textos.canais[c]));
}

/** A recomendação inteira (planos.md §8.2 a §8.5). */
export function recomendar(r: Respostas): Recomendacao {
  // 1. base pelo negócio
  let pacote: string | null = null;
  for (const b of REGRA.base) {
    if (todas(b.se as Condicao, { r, pacote })) {
      pacote = b.pacote;
      break;
    }
  }

  // 2. desce para o Básico
  if (pacote && todas(REGRA.desce_para_basico.se_todos as Condicao, { r, pacote })) pacote = "basico";

  // 3. sobe para o Premium
  if (pacote && REGRA.sobe_para_premium.so_se_pacote_em.includes(pacote) && alguma(REGRA.sobe_para_premium.se_algum as Condicao, { r, pacote })) {
    pacote = "premium";
  }

  // 4a. turbinas que somam (e o mínimo que elas pedem)
  const regras = REGRA.turbinas as RegraTurbina[];
  const valem = new Set<string>();
  if (pacote) {
    const antes = pacote;
    for (const t of regras) {
      if (t.incluso) continue;
      if (!turbinaVale(t, { r, pacote: antes })) continue;
      valem.add(t.id);
      if (t.minimo && pacote !== FIXO && ORDEM.indexOf(pacote) < ORDEM.indexOf(t.minimo)) pacote = t.minimo;
    }
    // 4b. as inclusas, com o pacote já final
    for (const t of regras) {
      if (t.incluso && turbinaVale(t, { r, pacote })) valem.add(t.id);
    }
  }
  const turbinas: Turbina[] = regras
    .filter((t) => valem.has(t.id))
    .map((t) => ({
      id: t.id,
      rotulo: pacote === FIXO && t.rotulo_no_gourmet ? t.rotulo_no_gourmet : t.rotulo,
      icone: t.icone,
      incluso: Boolean(t.incluso),
      confirmar: Boolean(t.confirmar),
    }));

  // por quê
  const porque: string[] = [];
  if (r.canais.length) porque.push(`Você vende ${textoDosCanais(r.canais)}.`);
  if (r.dor) porque.push(`Você quer resolver: ${dados.textos.dor[r.dor]}.`);
  if (r.porte) porque.push(`${maiuscula(dados.textos.porte[r.porte])}.`);

  // dor → selo → capítulo
  let dor: Recomendacao["dor"] = null;
  if (r.dor) {
    const d = dados.dores[r.dor];
    if (Array.isArray(d)) {
      const v = d.find((x) => !("negocio" in x) || (r.negocio && (x.negocio as string[]).includes(r.negocio))) ?? d[d.length - 1];
      dor = { cartao: v.cartao, selo: v.selo, frase: v.frase, video: v.video };
    } else {
      dor = { cartao: d.cartao, selo: d.selo, frase: d.frase, video: d.video };
    }
  }

  // vídeo do negócio
  let video: VideoRef | null = null;
  if (r.negocio) {
    const lista = dados.videosDoNegocio[r.negocio] as Array<VideoRef & { se?: Condicao }>;
    const v = lista.find((x) => !x.se || todas(x.se, { r, pacote })) ?? lista[lista.length - 1];
    video = { id: v.id, inicio: v.inicio, legenda: v.legenda };
  }

  const modulos = pacote ? ((dados.modulosDoPacote as unknown as Record<string, string[]>)[pacote] ?? []) : [];
  const extras = pacote ? ((dados.extrasDoPacote as Record<string, string[]>)[pacote] ?? []) : [];

  return { pacote, turbinas, porque, dor, video, modulos, extras };
}

/** "Completo + Marketplaces, Catálogo on-line" (planos.md §8.8) */
export function pacoteComTurbinas(nomeDoPacote: string, turbinas: Turbina[]): string {
  return turbinas.length ? `${nomeDoPacote} + ${turbinas.map((t) => t.rotulo).join(", ")}` : nomeDoPacote;
}

/** Linhas "Chave: valor" da mensagem do WhatsApp, na ordem (passadas como extra ao linkComercial). */
export function linhasDaMensagem(r: Respostas, nomeDoPacote: string, turbinas: Turbina[]): Record<string, string> {
  const m = dados.mensagem;
  return {
    [m.negocio]: r.negocio ? dados.textos.negocio[r.negocio] : "",
    [m.canais]: textoDosCanais(r.canais),
    [m.dor]: r.dor ? dados.textos.dor[r.dor] : "",
    [m.porte]: r.porte ? dados.textos.porte[r.porte] : "",
    [m.pacote]: pacoteComTurbinas(nomeDoPacote, turbinas),
  };
}

/** Texto do aria-live: "Resultado: pacote Completo, com Marketplaces." */
export function anuncioDoResultado(nomeDoPacote: string, turbinas: Turbina[]): string {
  return turbinas.length
    ? `Resultado: pacote ${nomeDoPacote}, com ${juntarComE(turbinas.map((t) => t.rotulo))}.`
    : `Resultado: pacote ${nomeDoPacote}.`;
}

/** segmentoInicial aceita o id do negócio ("alimentacao") ou o do segmento ("restaurantes-e-bares"). */
export function negocioDoSegmento(s?: string | null): IdNegocio | undefined {
  if (!s) return undefined;
  if (s in dados.textos.negocio) return s as IdNegocio;
  const mapa = dados.segmentos as Record<string, string>;
  const n = mapa[s];
  return n && n in dados.textos.negocio ? (n as IdNegocio) : undefined;
}

export const DADOS_DO_CONFIGURADOR = dados;
