/**
 * Menu do topo (plano: Soluções ▾, Funções ▾, Integrações, Planos, Suporte,
 * Sobre ▾ + "Área do cliente" + botão "Solicite sua demonstração").
 *
 * "Funções" ainda não tem páginas próprias (fase 2): por enquanto cada item
 * leva ao VÍDEO da função (/videos/<slug>) e guarda em `futura` a rota que vai
 * substituí-lo. Quando a página da função existir, troque href por futura.
 */
export type ItemDeMenu = { rotulo: string; href: string; descricao?: string; futura?: string };
export type EntradaDeMenu =
  | { tipo: "link"; rotulo: string; href: string }
  | { tipo: "grupo"; rotulo: string; id: string; itens: ItemDeMenu[] };

export const MENU_PRINCIPAL: EntradaDeMenu[] = [
  {
    tipo: "grupo",
    rotulo: "Soluções",
    id: "solucoes",
    itens: [
      { rotulo: "Loja e varejo", href: "/solucoes/loja-e-varejo", descricao: "Caixa rápido e estoque que bate" },
      { rotulo: "Restaurantes e bares", href: "/solucoes/restaurantes-e-bares", descricao: "Da mesa ao delivery" },
      { rotulo: "Delivery", href: "/solucoes/delivery", descricao: "iFood e entrega no automático" },
      { rotulo: "Vende na internet", href: "/solucoes/venda-online", descricao: "Marketplaces e loja on-line" },
      { rotulo: "Serviços e contratos", href: "/solucoes/servicos-e-contratos", descricao: "OS, NFS-e e cobrança mensal" },
      // produtos contratados à parte do German Tech (não são segmento): o nome do produto vai na linha de apoio
      { rotulo: "Atendente de IA", href: "/solucoes/atendente-de-ia", descricao: "RP Agent: responde o seu cliente na hora" },
      { rotulo: "Atendimento em equipe", href: "/solucoes/atendimento-em-equipe", descricao: "GzapOne: a equipe toda no WhatsApp da empresa" },
    ],
  },
  {
    tipo: "grupo",
    rotulo: "Funções",
    id: "funcoes",
    itens: [
      { rotulo: "Nota fiscal", href: "/videos/emissor-de-notas", futura: "/funcoes/nota-fiscal" },
      { rotulo: "Painel do Gestor", href: "/videos/painel-do-gestor", futura: "/funcoes/painel-do-gestor" },
      { rotulo: "App German Tech Mobile", href: "/videos/german-tech-mobile", futura: "/funcoes/app-german-tech-mobile" },
      { rotulo: "Automação de WhatsApp", href: "/videos/automacao-de-whatsapp", futura: "/funcoes/automacao-de-whatsapp" },
      { rotulo: "Catálogo on-line", href: "/videos/catalogo-online-com-ia", futura: "/funcoes/catalogo-online" },
      { rotulo: "Comanda eletrônica", href: "/videos/comanda-eletronica", futura: "/funcoes/comanda-eletronica" },
      { rotulo: "PDV Totem", href: "/videos/pdv-totem", futura: "/funcoes/totem" },
      { rotulo: "Contratos e OS", href: "/videos/contratos", futura: "/funcoes/contratos-e-os" },
    ],
  },
  { tipo: "link", rotulo: "Integrações", href: "/integracoes" },
  { tipo: "link", rotulo: "Planos", href: "/planos" },
  { tipo: "link", rotulo: "Suporte", href: "/suporte-e-implantacao" },
  {
    tipo: "grupo",
    rotulo: "Sobre",
    id: "sobre",
    itens: [
      { rotulo: "Nossa história", href: "/sobre" },
      { rotulo: "Vídeos", href: "/videos" },
      { rotulo: "Trabalhe conosco", href: "/trabalhe-conosco" },
      { rotulo: "Contato", href: "/contato" },
    ],
  },
];

export const LINK_AREA_DO_CLIENTE = { rotulo: "Área do cliente", href: "/area-do-cliente" };
export const LINK_DEMONSTRACAO = { rotulo: "Solicite sua demonstração", href: "/demonstracao" };

/** Rodapé: links de navegação e legais. */
export const RODAPE_NAVEGACAO: ItemDeMenu[] = [
  { rotulo: "Planos", href: "/planos" },
  { rotulo: "Integrações", href: "/integracoes" },
  { rotulo: "Suporte e implantação", href: "/suporte-e-implantacao" },
  { rotulo: "Vídeos", href: "/videos" },
  { rotulo: "Nossa história", href: "/sobre" },
  { rotulo: "Trabalhe conosco", href: "/trabalhe-conosco" },
  { rotulo: "Contato", href: "/contato" },
];
export const RODAPE_LEGAL: ItemDeMenu[] = [{ rotulo: "Política de privacidade", href: "/privacidade" }];
