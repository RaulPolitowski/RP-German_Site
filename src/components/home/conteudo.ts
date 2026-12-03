/**
 * TEXTOS DA HOME (C:\temp\site-2027\conteudo\home.md, aprovado em 02/12/2026).
 * Vídeos, números, segmentos e integrações continuam vindo de src/dados/ (via
 * @/lib/dados): aqui ficam só as frases e os capítulos que a home usa.
 * Regras: nenhum número além dos aprovados (numeros.json); WhatsApp como produto
 * é sempre "Automação de WhatsApp"; verde só no ganho, vermelho só na dor.
 */
import type { NomeIcone } from "@/components/marca/Icone";
import { videoPorId } from "@/lib/dados";

/** Destino "video:<id>#<segundos>" do home.md, já com o título e a duração do vídeo. */
export type DestinoDeVideo = { id: string; inicio: number; titulo: string; duracao: string };

export function destinoDeVideo(id: string, inicio = 0, titulo?: string): DestinoDeVideo {
  const v = videoPorId(id); // falha no build se o vídeo não existir em videos.json
  return { id, inicio, titulo: titulo ?? v.titulo, duracao: v.duracao };
}

/* ---------------- 1. Abertura ---------------- */
export const ABERTURA = {
  rotulo: "German Tech // sistema de gestão · desde 2010",
  textos: [
    "Caixa, nota fiscal, estoque e financeiro ligados ao iFood, aos marketplaces e à Automação de WhatsApp.",
    "A nossa equipe configura, traz os seus dados, treina e atende todo dia até as 22h.",
  ],
  /** a corrente de módulos (chips que acendem); cada um leva ao módulo no mapa */
  corrente: [
    { id: "venda", nome: "Venda", icone: "venda" },
    { id: "estoque", nome: "Estoque", icone: "estoque" },
    { id: "caixa", nome: "Caixa", icone: "caixa" },
    { id: "nota", nome: "Nota fiscal", icone: "nota" },
    { id: "financeiro", nome: "Financeiro", icone: "financeiro" },
    { id: "automacao", nome: "Automação de WhatsApp", icone: "whatsapp" },
    { id: "painel", nome: "Painel", icone: "painel" },
  ] satisfies Array<{ id: string; nome: string; icone: NomeIcone }>,
};

/* ---------------- 3. Qual é o seu negócio? ---------------- */
export type Porta = {
  id: string;
  nome: string;
  variedade: string;
  ganho: string;
  href: string;
  /** vídeo de onde saem a capa e a prévia muda */
  video: string;
  /** cartão "+ O seu negócio": leva ao configurador */
  configurador?: boolean;
  gourmet?: boolean;
};

export const PORTAS: Porta[] = [
  {
    id: "loja-e-varejo",
    nome: "Loja e varejo",
    variedade: "Roupas, calçados, material de construção, pet shop, cosméticos, papelaria…",
    ganho: "Caixa rápido, estoque que bate e etiqueta pronta.",
    href: "/solucoes/loja-e-varejo",
    // capa e prévia do vídeo do Painel do Gestor novo (a demonstração geral mostra o painel antigo)
    video: "I4QLknfe_yY",
  },
  {
    id: "restaurantes-e-bares",
    nome: "Restaurantes e bares",
    variedade: "Restaurante, bar, lanchonete, hamburgueria, cafeteria, pizzaria…",
    ganho: "Da mesa ao delivery, sem bloquinho.",
    href: "/solucoes/restaurantes-e-bares",
    video: "hwVgXrbGw0g",
    gourmet: true,
  },
  {
    id: "delivery",
    nome: "Delivery",
    variedade: "iFood, telefone, WhatsApp e cardápio próprio",
    ganho: "O pedido entra sozinho e o motoboy sai com a rota.",
    href: "/solucoes/delivery",
    video: "H7x7uiM1Fq4",
  },
  {
    id: "venda-online",
    nome: "Venda pela internet",
    variedade: "Mercado Livre, Shopee, TikTok Shop e loja on-line",
    ganho: "Um estoque só e a nota em lote.",
    href: "/solucoes/venda-online",
    video: "Id2-F8ENkx0",
  },
  {
    id: "servicos-e-contratos",
    nome: "Serviços e contratos",
    variedade: "Oficina, assistência técnica, locação de equipamentos, manutenção…",
    ganho: "Ordem de serviço, contrato e cobrança todo mês.",
    href: "/solucoes/servicos-e-contratos",
    video: "oY9yrr85Mu0",
  },
  {
    id: "o-seu-negocio",
    nome: "O seu negócio",
    variedade: "Mercado, conveniência, distribuidora, autopeças…",
    ganho: "O sistema se adapta ao seu ramo.",
    href: "#monte-o-seu-pacote",
    video: "lKTUNE41Wbo",
    configurador: true,
  },
];

/* ---------------- 4. Mapa do sistema ---------------- */
export type ModuloDaHome = {
  id: string;
  nome: string;
  icone: NomeIcone;
  previa: string;
  ganho: string;
  destino: DestinoDeVideo;
};

export const MODULOS: ModuloDaHome[] = [
  {
    id: "venda",
    nome: "Venda",
    icone: "venda",
    previa: "Dois modelos de caixa, várias formas de pagamento na mesma venda e a nota na hora.",
    ganho: "Fila que anda",
    destino: destinoDeVideo("mG36BchA98g", 95),
  },
  {
    id: "estoque",
    nome: "Estoque",
    icone: "estoque",
    previa: "Baixa sozinho a cada venda. A nota de compra atualiza custo, preço e estoque e já gera as etiquetas.",
    ganho: "Estoque que bate",
    destino: destinoDeVideo("mG36BchA98g", 266),
  },
  {
    id: "caixa",
    nome: "Caixa",
    icone: "caixa",
    previa: "Abertura e fechamento com cada forma de pagamento já somada.",
    ganho: "Caixa que fecha certo",
    destino: destinoDeVideo("mG36BchA98g", 71),
  },
  {
    id: "nota",
    nome: "Nota fiscal",
    icone: "nota",
    previa: "NF-e, NFC-e e NFS-e. Se a Sefaz recusar, o sistema mostra o motivo e onde corrigir.",
    ganho: "Nota sem dor de cabeça",
    destino: destinoDeVideo("OnidRiId4PE", 0),
  },
  {
    id: "financeiro",
    nome: "Financeiro",
    icone: "financeiro",
    previa: "Contas a pagar e a receber, boletos, fluxo de caixa e DRE no mesmo lugar da venda.",
    ganho: "Saber quanto sobra",
    destino: destinoDeVideo("mG36BchA98g", 392),
  },
  {
    id: "automacao",
    nome: "Automação de WhatsApp",
    icone: "whatsapp",
    previa: "Cobrança, lembrete de vencimento e aviso de pedido saem sozinhos, do número da sua loja.",
    ganho: "Dinheiro parado volta",
    destino: destinoDeVideo("mG36BchA98g", 428),
  },
  {
    id: "painel",
    nome: "Painel",
    icone: "painel",
    previa: "O dia da sua empresa numa tela só, no computador e no celular.",
    ganho: "O dia em segundos",
    destino: destinoDeVideo("I4QLknfe_yY", 72),
  },
];

/* ---------------- 5. A dor vira solução ---------------- */
export const DOR_PRINCIPAL = {
  dor: "Caixa furado?",
  dorTexto: "Fim do dia, a gaveta não bate com o caderno. E ninguém sabe onde foi parar a diferença.",
  solucao:
    "No German Tech, cada venda já cai no caixa certo: dinheiro, Pix, cartão e crediário somados. Sangria e suprimento ficam registrados.",
  ganho: "Caixa que fecha certo",
  antes: "o fim do dia somando papel e caderno.",
  agora: "o resumo já está pronto na tela; você só confere a gaveta.",
  destino: destinoDeVideo("mG36BchA98g", 71),
};

export const DORES_MENORES = [
  {
    dor: "Nota rejeitada?",
    solucao:
      "O sistema mostra o motivo e leva você ao campo que precisa corrigir. A parte fiscal já vem configurada pela nossa equipe.",
    ganho: "Nota sem dor de cabeça",
    destino: destinoDeVideo("OnidRiId4PE", 77),
  },
  {
    dor: "Estoque no olho?",
    solucao: "Vendeu, baixou. A nota de compra atualiza custo, preço e estoque e já gera as etiquetas.",
    ganho: "Estoque que bate",
    destino: destinoDeVideo("mG36BchA98g", 266),
  },
  {
    dor: "Fiado esquecido?",
    solucao:
      "O painel mostra quem te deve, quanto e desde quando. A cobrança sai pelo WhatsApp da sua loja, sem você ligar.",
    ganho: "Dinheiro parado volta",
    destino: destinoDeVideo("trX3cZBg-J0", 51),
  },
];

/* ---------------- 6. Canais que vendem por você ---------------- */
export const CANAIS = [
  {
    id: "ifood",
    nome: "iFood",
    icone: "loja",
    texto: "O pedido chega, você aceita com um clique e ele vira delivery, com nota e estoque.",
    video: "H7x7uiM1Fq4",
    destino: destinoDeVideo("H7x7uiM1Fq4", 37),
  },
  {
    id: "marketplaces",
    nome: "Marketplaces",
    icone: "venda",
    texto: "Mercado Livre, Shopee e TikTok Shop num lugar só, com um estoque e nota em lote.",
    video: "Id2-F8ENkx0",
    destino: destinoDeVideo("Id2-F8ENkx0", 13),
  },
  {
    id: "catalogo",
    nome: "Catálogo on-line",
    icone: "externo",
    texto: "A sua loja num link para mandar no WhatsApp e no Instagram, com preço e estoque do sistema.",
    video: "GXko7xXw_ls",
    destino: destinoDeVideo("GXko7xXw_ls", 65),
  },
  {
    id: "automacao",
    nome: "Automação de WhatsApp",
    icone: "whatsapp",
    texto: "Cobrança, lembrete de vencimento, aviso de pedido e campanha, do número da sua loja.",
    video: "trX3cZBg-J0",
    destino: destinoDeVideo("trX3cZBg-J0", 0),
  },
] satisfies Array<{ id: string; nome: string; icone: NomeIcone; texto: string; video: string; destino: DestinoDeVideo }>;

/* ---------------- 7. O dia da loja numa tela só ---------------- */
/** Valores IGUAIS aos da tela real do Painel (painel-do-gestor-computador): o cartão espelha a tela. */
export const PAINEL_CARTOES = [
  { rotulo: "Vendas de hoje", valor: "R$ 4.200,00", nota: "▲ 37,1% sobre a quinta passada", icone: "venda" },
  { rotulo: "Sobrou no mês", valor: "R$ 18.500,00", nota: "Resultado do mês até agora", icone: "financeiro" },
  { rotulo: "Quem te deve", valor: "R$ 12.480,00", nota: "38 contas a receber em atraso", icone: "usuario" },
  { rotulo: "Vence hoje", valor: "4 contas", nota: "A receber e a pagar", icone: "relogio" },
] satisfies Array<{ rotulo: string; valor: string; nota: string; icone: NomeIcone }>;

/* ---------------- 8. Gente de verdade ---------------- */
export const GENTE = [
  { titulo: "Configuração fiscal", texto: "A parte fiscal fica configurada por especialistas da nossa equipe.", icone: "nota" },
  {
    titulo: "Seus dados do sistema antigo",
    texto: "A nossa equipe traz os seus produtos e clientes. Você não começa do zero.",
    icone: "estoque",
  },
  {
    titulo: "Treinamento gratuito",
    texto: "Na rotina real da sua equipe. E de novo a cada função que você ativar.",
    icone: "medalha",
  },
  {
    titulo: "Suporte até as 22h",
    texto: "Todo dia, inclusive sábado, domingo e feriado.",
    icone: "relogio",
  },
] satisfies Array<{ titulo: string; texto: string; icone: NomeIcone }>;

/* ---------------- 9. Veja funcionando (galeria) ---------------- */
export const FILTROS_GALERIA = [
  { id: "tudo", nome: "Tudo" },
  { id: "comece", nome: "Comece aqui" },
  { id: "restaurantes", nome: "Restaurantes" },
  { id: "delivery", nome: "Delivery" },
  { id: "internet", nome: "Internet" },
  { id: "nota", nome: "Nota fiscal" },
  { id: "gestao", nome: "Gestão" },
  { id: "servicos", nome: "Serviços" },
] as const;
export type FiltroGaleria = (typeof FILTROS_GALERIA)[number]["id"];

/** Os 12 cartões (o Upgrade fica só na Área do cliente). Título do site, filtros e o trecho de início. */
export const GALERIA: Array<{ id: string; titulo: string; filtros: FiltroGaleria[]; inicio: number }> = [
  { id: "mG36BchA98g", titulo: "Demonstração completa", filtros: ["comece"], inicio: 0 },
  { id: "OnidRiId4PE", titulo: "Emissor de notas", filtros: ["nota", "comece"], inicio: 0 },
  { id: "I4QLknfe_yY", titulo: "Painel do Gestor", filtros: ["gestao"], inicio: 0 },
  { id: "zQG1wOX-zOc", titulo: "German Tech Mobile", filtros: ["gestao", "servicos"], inicio: 0 },
  { id: "hwVgXrbGw0g", titulo: "Restaurante e bar", filtros: ["restaurantes"], inicio: 0 },
  { id: "nkt1XXq5AYM", titulo: "Comanda eletrônica", filtros: ["restaurantes"], inicio: 0 },
  { id: "H7x7uiM1Fq4", titulo: "iFood no automático", filtros: ["delivery", "restaurantes"], inicio: 0 },
  { id: "Id2-F8ENkx0", titulo: "Marketplaces", filtros: ["internet"], inicio: 13 },
  { id: "GXko7xXw_ls", titulo: "Catálogo on-line", filtros: ["internet"], inicio: 0 },
  { id: "trX3cZBg-J0", titulo: "Automação de WhatsApp", filtros: ["gestao"], inicio: 0 },
  { id: "lKTUNE41Wbo", titulo: "PDV Totem", filtros: ["comece"], inicio: 0 },
  { id: "oY9yrr85Mu0", titulo: "Contratos", filtros: ["servicos"], inicio: 10 },
];

/* ---------------- 11. Clientes ---------------- */
/**
 * Prints reais de conversas de WhatsApp (os mesmos do site atual, sem nome, foto
 * nem logo do cliente). Pendência 57 (autorização de uso e segmento/cidade de
 * cada print) segue com o Raul: por isso a legenda não diz segmento nem cidade.
 * Para tirar a seção do ar: PRINTS_LIBERADOS = false.
 */
export const PRINTS_LIBERADOS = true;

export const PRINTS: Array<{ id: string; trecho: string; largura: number; altura: number; pequena: number }> = [
  { id: "depoimento-01", trecho: "Gosto muito do sistema german, nos atende bem. Até muito completo pra o que precisamos e usamos na loja", largura: 1080, altura: 427, pequena: 540 },
  { id: "depoimento-17", trecho: "O suporte de vocês nunca deixou a desejar. O atendimento é ótimo", largura: 1080, altura: 403, pequena: 540 },
  { id: "depoimento-04", trecho: "Gostei muito do sistema, achei ele bem mais tranquilo de trabalhar", largura: 1080, altura: 401, pequena: 540 },
  { id: "depoimento-03", trecho: "Obrigada pelo suporte dado, eu estou adorando usar o sistema", largura: 1080, altura: 398, pequena: 540 },
  { id: "depoimento-11", trecho: "Foi muito proveitoso, tirei várias dúvidas e aprendi muita coisa nova", largura: 511, altura: 580, pequena: 256 },
  { id: "depoimento-12", trecho: "Gostei da nova versão do app para celular", largura: 548, altura: 556, pequena: 274 },
  { id: "depoimento-02", trecho: "Tô satisfeito, só tenho de agradecer pela ajuda", largura: 1080, altura: 423, pequena: 540 },
  { id: "depoimento-13", trecho: "Ótimo o sistema de vocês", largura: 546, altura: 268, pequena: 273 },
  { id: "depoimento-16", trecho: "O atendimento da Camila foi ótimo também", largura: 541, altura: 330, pequena: 271 },
  { id: "depoimento-06", trecho: "Nossa, muito obrigada, você me ajudou muito. Parabéns pelo atendimento", largura: 720, altura: 1450, pequena: 360 },
  { id: "depoimento-07", trecho: "Você foi muito atenciosa e resolveu meus problemas hoje", largura: 720, altura: 1450, pequena: 360 },
  { id: "depoimento-09", trecho: "Vocês são top mesmo", largura: 720, altura: 1450, pequena: 360 },
  { id: "depoimento-05", trecho: "Parabéns pela competência", largura: 720, altura: 1450, pequena: 360 },
  { id: "depoimento-08", trecho: "Top demais o atendimento", largura: 720, altura: 1450, pequena: 360 },
];
