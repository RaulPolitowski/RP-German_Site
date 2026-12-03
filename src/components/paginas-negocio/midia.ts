/**
 * Telas REAIS do sistema (recortadas dos vídeos publicados, dados de demonstração)
 * e fotos reais da equipe, copiadas da frente de mídia (C:\temp\site-2027\midia,
 * telas.json e fotos.json) para public/midia/. Só as que as páginas de negócio,
 * Integrações e Suporte usam. Gerado a partir dos JSON da mídia: não editar à mão
 * os tamanhos; para uma tela nova, copie os arquivos e acrescente aqui.
 */

export type Arquivo = { largura: number; altura: number; avif: string; webp: string };

export type Midia = { readonly descricao: string; readonly orientacao: "paisagem" | "retrato"; readonly arquivos: readonly Arquivo[] };

export const TELAS = {
  "painel-do-gestor-computador": {
    descricao: "Início do Painel do Gestor no computador: vendas de hoje, mês até agora e o que precisa da sua atenção",
    orientacao: "paisagem",
    arquivos: [
      {
        largura: 640,
        altura: 293,
        avif: "/midia/telas/painel-do-gestor-computador-640.avif",
        webp: "/midia/telas/painel-do-gestor-computador-640.webp",
      },
      {
        largura: 960,
        altura: 440,
        avif: "/midia/telas/painel-do-gestor-computador-960.avif",
        webp: "/midia/telas/painel-do-gestor-computador-960.webp",
      },
      {
        largura: 1440,
        altura: 660,
        avif: "/midia/telas/painel-do-gestor-computador-1440.avif",
        webp: "/midia/telas/painel-do-gestor-computador-1440.webp",
      },
    ],
  },
  "painel-do-gestor-celular": {
    descricao: "Painel do Gestor no celular: vendas de hoje, mês contra a meta e resultado do mês",
    orientacao: "retrato",
    arquivos: [
      {
        largura: 301,
        altura: 640,
        avif: "/midia/telas/painel-do-gestor-novo-celular-640.avif",
        webp: "/midia/telas/painel-do-gestor-novo-celular-640.webp",
      },
      {
        largura: 451,
        altura: 960,
        avif: "/midia/telas/painel-do-gestor-novo-celular-960.avif",
        webp: "/midia/telas/painel-do-gestor-novo-celular-960.webp",
      },
      {
        largura: 470,
        altura: 1000,
        avif: "/midia/telas/painel-do-gestor-novo-celular-1000.avif",
        webp: "/midia/telas/painel-do-gestor-novo-celular-1000.webp",
      },
    ],
  },
  "nota-fiscal-nfce-no-celular": {
    descricao: "NFC-e emitida pelo celular: visualizar, enviar o DANFE e nova venda",
    orientacao: "paisagem",
    arquivos: [
      {
        largura: 640,
        altura: 520,
        avif: "/midia/telas/nota-fiscal-nfce-no-celular-640.avif",
        webp: "/midia/telas/nota-fiscal-nfce-no-celular-640.webp",
      },
      {
        largura: 910,
        altura: 740,
        avif: "/midia/telas/nota-fiscal-nfce-no-celular-910.avif",
        webp: "/midia/telas/nota-fiscal-nfce-no-celular-910.webp",
      },
    ],
  },
  "gourmet-mapa-de-mesas": {
    descricao: "Mapa de mesas: livre, ocupada e reservada com o valor de cada mesa",
    orientacao: "paisagem",
    arquivos: [
      {
        largura: 640,
        altura: 321,
        avif: "/midia/telas/gourmet-mapa-de-mesas-640.avif",
        webp: "/midia/telas/gourmet-mapa-de-mesas-640.webp",
      },
      {
        largura: 960,
        altura: 482,
        avif: "/midia/telas/gourmet-mapa-de-mesas-960.avif",
        webp: "/midia/telas/gourmet-mapa-de-mesas-960.webp",
      },
      {
        largura: 1440,
        altura: 722,
        avif: "/midia/telas/gourmet-mapa-de-mesas-1440.avif",
        webp: "/midia/telas/gourmet-mapa-de-mesas-1440.webp",
      },
    ],
  },
  "comanda-eletronica-celular": {
    descricao: "App do garçom com o mapa de mesas no celular",
    orientacao: "retrato",
    arquivos: [
      {
        largura: 311,
        altura: 640,
        avif: "/midia/telas/comanda-eletronica-celular-640.avif",
        webp: "/midia/telas/comanda-eletronica-celular-640.webp",
      },
      {
        largura: 435,
        altura: 895,
        avif: "/midia/telas/comanda-eletronica-celular-895.avif",
        webp: "/midia/telas/comanda-eletronica-celular-895.webp",
      },
    ],
  },
  "ifood-gestao-do-delivery": {
    descricao: "Gestão do delivery com os pedidos do iFood entrando sozinhos",
    orientacao: "paisagem",
    arquivos: [
      {
        largura: 640,
        altura: 322,
        avif: "/midia/telas/ifood-gestao-do-delivery-640.avif",
        webp: "/midia/telas/ifood-gestao-do-delivery-640.webp",
      },
      {
        largura: 960,
        altura: 483,
        avif: "/midia/telas/ifood-gestao-do-delivery-960.avif",
        webp: "/midia/telas/ifood-gestao-do-delivery-960.webp",
      },
      {
        largura: 1440,
        altura: 724,
        avif: "/midia/telas/ifood-gestao-do-delivery-1440.avif",
        webp: "/midia/telas/ifood-gestao-do-delivery-1440.webp",
      },
    ],
  },
  "catalogo-online-celular": {
    descricao: "Loja on-line aberta 24 horas no celular do cliente",
    orientacao: "retrato",
    arquivos: [
      {
        largura: 304,
        altura: 640,
        avif: "/midia/telas/catalogo-online-celular-640.avif",
        webp: "/midia/telas/catalogo-online-celular-640.webp",
      },
      {
        largura: 456,
        altura: 960,
        avif: "/midia/telas/catalogo-online-celular-960.avif",
        webp: "/midia/telas/catalogo-online-celular-960.webp",
      },
      {
        largura: 475,
        altura: 1000,
        avif: "/midia/telas/catalogo-online-celular-1000.avif",
        webp: "/midia/telas/catalogo-online-celular-1000.webp",
      },
    ],
  },
  "contratos-revisar-e-assinar": {
    descricao: "Revisão do contrato de locação antes da assinatura (no balcão ou pelo celular do cliente)",
    orientacao: "paisagem",
    arquivos: [
      {
        largura: 640,
        altura: 353,
        avif: "/midia/telas/contratos-revisar-e-assinar-640.avif",
        webp: "/midia/telas/contratos-revisar-e-assinar-640.webp",
      },
      {
        largura: 960,
        altura: 530,
        avif: "/midia/telas/contratos-revisar-e-assinar-960.avif",
        webp: "/midia/telas/contratos-revisar-e-assinar-960.webp",
      },
      {
        largura: 1440,
        altura: 794,
        avif: "/midia/telas/contratos-revisar-e-assinar-1440.avif",
        webp: "/midia/telas/contratos-revisar-e-assinar-1440.webp",
      },
    ],
  },
  "automacao-de-whatsapp-resultados": {
    descricao: "Cobrança que virou dinheiro, clientes que voltaram e mensagens enviadas no mês",
    orientacao: "paisagem",
    arquivos: [
      {
        largura: 640,
        altura: 320,
        avif: "/midia/telas/automacao-de-whatsapp-resultados-640.avif",
        webp: "/midia/telas/automacao-de-whatsapp-resultados-640.webp",
      },
      {
        largura: 960,
        altura: 480,
        avif: "/midia/telas/automacao-de-whatsapp-resultados-960.avif",
        webp: "/midia/telas/automacao-de-whatsapp-resultados-960.webp",
      },
      {
        largura: 1440,
        altura: 720,
        avif: "/midia/telas/automacao-de-whatsapp-resultados-1440.avif",
        webp: "/midia/telas/automacao-de-whatsapp-resultados-1440.webp",
      },
    ],
  },
  "pdv-totem-autoatendimento": {
    descricao: "Tela inicial do totem de autoatendimento: Bipe. Pague. Pronto.",
    orientacao: "retrato",
    arquivos: [
      {
        largura: 427,
        altura: 640,
        avif: "/midia/telas/pdv-totem-autoatendimento-640.avif",
        webp: "/midia/telas/pdv-totem-autoatendimento-640.webp",
      },
      {
        largura: 640,
        altura: 960,
        avif: "/midia/telas/pdv-totem-autoatendimento-960.avif",
        webp: "/midia/telas/pdv-totem-autoatendimento-960.webp",
      },
      {
        largura: 700,
        altura: 1050,
        avif: "/midia/telas/pdv-totem-autoatendimento-1050.avif",
        webp: "/midia/telas/pdv-totem-autoatendimento-1050.webp",
      },
    ],
  },
  "financeiro-contas-e-fluxo-de-caixa": {
    descricao: "Contas a receber e a pagar do mês e o fluxo de caixa",
    orientacao: "paisagem",
    arquivos: [
      {
        largura: 640,
        altura: 293,
        avif: "/midia/telas/financeiro-contas-e-fluxo-de-caixa-640.avif",
        webp: "/midia/telas/financeiro-contas-e-fluxo-de-caixa-640.webp",
      },
      {
        largura: 960,
        altura: 440,
        avif: "/midia/telas/financeiro-contas-e-fluxo-de-caixa-960.avif",
        webp: "/midia/telas/financeiro-contas-e-fluxo-de-caixa-960.webp",
      },
      {
        largura: 1440,
        altura: 660,
        avif: "/midia/telas/financeiro-contas-e-fluxo-de-caixa-1440.avif",
        webp: "/midia/telas/financeiro-contas-e-fluxo-de-caixa-1440.webp",
      },
    ],
  },
} as const satisfies Record<string, Midia>;

export const FOTOS = {
  "equipe-suporte-1": {
    descricao: "Cinco colaboradoras da equipe",
    orientacao: "paisagem",
    arquivos: [
      {
        largura: 640,
        altura: 426,
        avif: "/midia/fotos/equipe-suporte-1-640.avif",
        webp: "/midia/fotos/equipe-suporte-1-640.webp",
      },
      {
        largura: 1024,
        altura: 682,
        avif: "/midia/fotos/equipe-suporte-1-1024.avif",
        webp: "/midia/fotos/equipe-suporte-1-1024.webp",
      },
    ],
  },
  "equipe-suporte-2": {
    descricao: "Equipe de suporte na escada da entrada",
    orientacao: "paisagem",
    arquivos: [
      {
        largura: 640,
        altura: 426,
        avif: "/midia/fotos/equipe-suporte-2-640.avif",
        webp: "/midia/fotos/equipe-suporte-2-640.webp",
      },
      {
        largura: 1024,
        altura: 682,
        avif: "/midia/fotos/equipe-suporte-2-1024.avif",
        webp: "/midia/fotos/equipe-suporte-2-1024.webp",
      },
    ],
  },
  "equipe-suporte-3": {
    descricao: "Quatro pessoas da equipe (vertical)",
    orientacao: "retrato",
    arquivos: [
      {
        largura: 640,
        altura: 961,
        avif: "/midia/fotos/equipe-suporte-3-640.avif",
        webp: "/midia/fotos/equipe-suporte-3-640.webp",
      },
      {
        largura: 682,
        altura: 1024,
        avif: "/midia/fotos/equipe-suporte-3-682.avif",
        webp: "/midia/fotos/equipe-suporte-3-682.webp",
      },
    ],
  },
  "equipe-suporte-4": {
    descricao: "Quatro pessoas da equipe",
    orientacao: "paisagem",
    arquivos: [
      {
        largura: 640,
        altura: 426,
        avif: "/midia/fotos/equipe-suporte-4-640.avif",
        webp: "/midia/fotos/equipe-suporte-4-640.webp",
      },
      {
        largura: 1024,
        altura: 682,
        avif: "/midia/fotos/equipe-suporte-4-1024.avif",
        webp: "/midia/fotos/equipe-suporte-4-1024.webp",
      },
    ],
  },
  "equipe-geral-15-anos": {
    descricao: "Equipe completa na comemoração dos 15 anos, em frente à empresa",
    orientacao: "paisagem",
    arquivos: [
      {
        largura: 640,
        altura: 426,
        avif: "/midia/fotos/equipe-geral-15-anos-640.avif",
        webp: "/midia/fotos/equipe-geral-15-anos-640.webp",
      },
      {
        largura: 1024,
        altura: 682,
        avif: "/midia/fotos/equipe-geral-15-anos-1024.avif",
        webp: "/midia/fotos/equipe-geral-15-anos-1024.webp",
      },
    ],
  },
} as const satisfies Record<string, Midia>;

export type NomeTela = keyof typeof TELAS;
export type NomeFoto = keyof typeof FOTOS;
