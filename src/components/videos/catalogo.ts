/**
 * TEXTO DO SITE para cada vídeo (biblioteca /videos e páginas /videos/<slug>).
 *
 * O vídeo em si (id, duração, capítulos, capa, prévia, reel) vem de
 * src/dados/videos.json. Aqui fica o que é ESCRITO PARA O SITE (conteudo/videos.md,
 * tabelas A3 e B3): a linha do cartão, os filtros, a pergunta de dor, o título
 * com o ganho, "o que você vê", para quem é, as páginas ligadas e o SEO.
 *
 * Regras (FUNDACAO.md §3): sem preço, sem número fora dos aprovados, sem
 * integração fora de produção, WhatsApp como produto = "Automação de WhatsApp".
 * Não copiar título nem descrição do YouTube (estão em teste A/B e citam números
 * que o site não usa). A linha de pacote fica de fora enquanto pacotes.json
 * estiver com confirmar: true.
 *
 * Vídeo novo em videos.json com publicar: true SEM entrada aqui = o build falha
 * (de propósito: a página do vídeo não nasce sem texto).
 */
import { videosPublicados, type Capitulo, type Video } from "@/lib/dados";

export type IdFiltro = "comece" | "loja" | "restaurantes" | "delivery" | "internet" | "servicos" | "nota-fiscal" | "gestao" | "clientes";

/** Filtros da biblioteca, na ordem dos chips ("Tudo" vem antes, no componente). */
export const FILTROS: { id: IdFiltro; nome: string }[] = [
  { id: "comece", nome: "Comece aqui" },
  { id: "loja", nome: "Loja e varejo" },
  { id: "restaurantes", nome: "Restaurantes" },
  { id: "delivery", nome: "Delivery" },
  { id: "internet", nome: "Internet" },
  { id: "servicos", nome: "Serviços" },
  { id: "nota-fiscal", nome: "Nota fiscal" },
  { id: "gestao", nome: "Gestão" },
  { id: "clientes", nome: "Para clientes" },
];

export type LinkDePagina = { href: string; rotulo: string };

export type Editorial = {
  /** uma linha do cartão (A3) */
  linha: string;
  filtros: IdFiltro[];
  /** pergunta de dor (B3) */
  pergunta: string;
  /** título com a palavra do ganho: [antes, ganho, depois] */
  titulo: [string, string, string?];
  /** 2 frases: a dor de hoje e o que o vídeo mostra */
  texto: string;
  /** "O que você vê" — até 6 itens, escritos para o site */
  oQueVoceVe: string[];
  /** para quem é o vídeo */
  paraQuem: string;
  /** páginas do site ligadas ao vídeo (produto, negócio) */
  links: LinkDePagina[];
  /** 3 vídeos relacionados (slugs) */
  relacionados: string[];
  /** <title> sem " | German Tech" (até ~46 caracteres) */
  tituloSeo: string;
  /** meta description (até 155 caracteres) */
  descricaoSeo: string;
  /** onde o player começa (segundos) */
  inicio?: number;
  /** esconde os capítulos que começam antes deste segundo */
  capituloMinimo?: number;
  /** "avatar": o apresentador é o avatar digital; "voz": só a narração */
  narracao: "avatar" | "voz";
  /** quem o vídeo chama no fim: "novos" (demonstração) ou "cliente" (Chamar a equipe) */
  publico: "novos" | "cliente";
  /** termos extras para a busca da biblioteca */
  palavras?: string;
};

const PLANOS: LinkDePagina = { href: "/planos", rotulo: "Ver os planos" };
const INTEGRACOES: LinkDePagina = { href: "/integracoes", rotulo: "Ver as integrações" };
const LOJA: LinkDePagina = { href: "/solucoes/loja-e-varejo", rotulo: "Ver a página de loja e varejo" };
const RESTAURANTES: LinkDePagina = { href: "/solucoes/restaurantes-e-bares", rotulo: "Ver a página de restaurantes e bares" };
const DELIVERY: LinkDePagina = { href: "/solucoes/delivery", rotulo: "Ver a página de delivery" };
const INTERNET: LinkDePagina = { href: "/solucoes/venda-online", rotulo: "Ver a página de quem vende na internet" };
const SERVICOS: LinkDePagina = { href: "/solucoes/servicos-e-contratos", rotulo: "Ver a página de serviços e contratos" };

export const EDITORIAL: Record<string, Editorial> = {
  "demonstracao-completa": {
    linha: "Da venda no caixa ao painel no celular, tudo num sistema só.",
    filtros: ["comece", "loja", "gestao"],
    pergunta: "Vai abrir a sua empresa ou cansou de sistema complicado?",
    titulo: ["Tudo num", "sistema só"],
    texto: "Sistema complicado e suporte que demora travam o seu dia. Em menos de 10 minutos, você vê o German Tech inteiro funcionando, do caixa ao painel no celular.",
    oQueVoceVe: [
      "Caixa aberto e fechado, com a diferença apontada na hora.",
      "Venda rápida com a nota de consumidor saindo direto do caixa.",
      "Catálogo on-line, iFood e marketplaces entrando no mesmo sistema.",
      "Nota de compra que chega sozinha e dá entrada no estoque.",
      "Financeiro, cobrança pelo WhatsApp e o Painel do Gestor.",
      "Cópia de segurança todo dia e suporte todos os dias até as 22h.",
    ],
    paraQuem: "Para o dono que vai abrir a empresa ou quer trocar de sistema: loja, mercado, restaurante, distribuidora ou prestador de serviço.",
    links: [PLANOS, { href: "/suporte-e-implantacao", rotulo: "Ver como é a implantação" }],
    relacionados: ["emissor-de-notas", "painel-do-gestor", "gourmet-restaurante-e-bar"],
    tituloSeo: "Demonstração completa: tudo num sistema só",
    descricaoSeo: "Veja o German Tech funcionando, da venda no caixa à nota fiscal e ao Painel do Gestor no celular. Vídeo de 9:55 com capítulos.",
    narracao: "voz",
    publico: "novos",
    palavras: "caixa pdv venda nfc-e tef maquininha estoque etiqueta orçamento ordem de serviço financeiro relatório backup",
  },
  "emissor-de-notas": {
    linha: "NF-e, NFC-e e NFS-e em poucos cliques, já com IBS e CBS.",
    filtros: ["comece", "nota-fiscal"],
    pergunta: "Sistema complicado, nota que demora, rejeição sem explicação?",
    titulo: ["Emitir nota", "em 3 passos"],
    texto: "Produto, cliente e nota. A parte fiscal já vem configurada pela nossa equipe.",
    oQueVoceVe: [
      "Produto cadastrado só com nome, preço, unidade e NCM.",
      "Cliente pelo CNPJ: os dados aparecem sozinhos.",
      "NFC-e direto do caixa, com o troco calculado.",
      "NF-e com os impostos calculados, inclusive IBS e CBS.",
      "Rejeição da Sefaz explicada, com o caminho para corrigir.",
      "Todo mês, os arquivos das notas vão sozinhos para o seu contador.",
    ],
    paraQuem: "Para quem precisa emitir nota de venda, de consumidor ou de serviço sem complicação, inclusive quem está abrindo a empresa agora.",
    links: [PLANOS],
    relacionados: ["demonstracao-completa", "pdv-totem", "painel-do-gestor"],
    tituloSeo: "Emissor de notas: NF-e, NFC-e e NFS-e fácil",
    descricaoSeo: "Emitir nota não precisa ser complicado: produto, cliente e nota, com IBS e CBS calculados. Vídeo de 1:41 com capítulos.",
    narracao: "avatar",
    publico: "novos",
    palavras: "nota fiscal nfe nfce nfse reforma tributária imposto sefaz contador",
  },
  "painel-do-gestor": {
    linha: "O dia da sua empresa numa tela só, e o que quase ninguém vê.",
    filtros: ["gestao", "loja"],
    pergunta: "Quanto sobrou este mês?",
    titulo: ["O dia da sua empresa", "numa tela só"],
    texto: "Informação espalhada em abas e tabelas esconde o que importa. O vídeo mostra o Painel do Gestor: o resumo do dia na primeira tela e o problema vindo até você.",
    oQueVoceVe: [
      "Vendas de hoje comparadas com a semana passada, e o mês contra a meta.",
      "“Precisa da sua atenção”: quem deve, o que vence e o estoque acabando.",
      "O horário que mais vende e os produtos parados na prateleira.",
      "A meta da loja e de cada vendedor.",
      "Cobrança pelo WhatsApp da loja, direto do painel.",
      "Os mesmos números no computador e no celular.",
    ],
    paraQuem: "Para o dono que quer saber como está o negócio sem montar planilha. Loja, oficina ou restaurante: cada um vê só o que usa.",
    links: [PLANOS],
    relacionados: ["german-tech-mobile", "automacao-de-whatsapp", "demonstracao-completa"],
    tituloSeo: "Painel do Gestor: o dia da empresa numa tela",
    descricaoSeo: "Quanto vendeu hoje, quanto sobrou no mês e quem está devendo, numa tela só, no computador e no celular. Vídeo de 3:13 com capítulos.",
    narracao: "avatar",
    publico: "novos",
    palavras: "dashboard gráfico meta vendedor lucro relatório indicadores",
  },
  "german-tech-mobile": {
    linha: "Venda, nota, ordem de serviço e painel no celular.",
    filtros: ["gestao", "servicos"],
    pergunta: "Saiu da empresa e ficou sem saber como está o dia?",
    titulo: ["A sua empresa", "no celular"],
    texto: "O sistema fica no computador e o pedido vai para o papel. Com o German Tech Mobile, a equipe vende, atende e entrega na rua, e você acompanha de onde estiver.",
    oQueVoceVe: [
      "O Painel do Gestor no celular, com as vendas do dia e do mês.",
      "Venda na frente do cliente, com o estoque na tela e o cadastro pelo CNPJ.",
      "NFC-e ou auxiliar de venda, com o comprovante em PDF pelo WhatsApp.",
      "Ordem de serviço, pedido e orçamento feitos na rua.",
      "Comprovante de entrega com foto, assinatura e localização.",
      "Cada funcionário usa só o que você liberou.",
    ],
    paraQuem: "Para quem vende, atende ou entrega fora da empresa, e para o dono que quer acompanhar o dia de onde estiver. No Android e no iPhone, com o German Tech em nuvem.",
    links: [SERVICOS],
    relacionados: ["painel-do-gestor", "contratos", "emissor-de-notas"],
    tituloSeo: "German Tech Mobile: a empresa no celular",
    descricaoSeo: "Venda, nota fiscal, pedido, orçamento, ordem de serviço e o Painel do Gestor no celular, de onde você estiver. Vídeo de 2:53 com capítulos.",
    narracao: "avatar",
    publico: "novos",
    palavras: "app aplicativo android iphone vendedor externo entrega técnico",
  },
  "gourmet-restaurante-e-bar": {
    linha: "Uma noite de casa cheia, da mesa ao delivery.",
    filtros: ["comece", "restaurantes", "delivery"],
    pergunta: "Sexta à noite, casa cheia: quantos pedidos saem errados?",
    titulo: ["Da mesa ao delivery,", "sem bloquinho"],
    texto: "Pedido anotado no papel, mesa esperando a conta e motoboy ligando para perguntar o endereço. O vídeo mostra o German Tech Gourmet numa noite de casa cheia, do salão à entrega.",
    oQueVoceVe: [
      "Mapa de mesas e reservas, de uma olhada.",
      "Comanda eletrônica no celular do garçom, até a pizza meio a meio.",
      "Tela de preparo na cozinha, com o atraso em destaque.",
      "Conta dividida, transferida ou juntada, com a nota na hora.",
      "Cardápio digital e iFood caindo no mesmo caixa.",
      "Gestão do delivery, aviso no WhatsApp e acerto do motoboy.",
    ],
    paraQuem: "Para restaurante, bar, lanchonete, pizzaria, hamburgueria e delivery: quem ainda não tem sistema ou tem um que não dá conta do pico.",
    links: [RESTAURANTES, DELIVERY],
    relacionados: ["comanda-eletronica", "ifood-no-automatico", "demonstracao-completa"],
    tituloSeo: "Gourmet: restaurante e bar, da mesa ao delivery",
    descricaoSeo: "O German Tech Gourmet numa noite de casa cheia: mesas, comanda no celular, cozinha, conta, cardápio digital, iFood e delivery. Vídeo de 3:20.",
    narracao: "avatar",
    publico: "novos",
    palavras: "gourmet restaurante bar lanchonete pizzaria mesa comanda cozinha garçom cardápio motoboy",
  },
  "comanda-eletronica": {
    linha: "O pedido lançado na mesa sai na cozinha e no bar.",
    filtros: ["restaurantes"],
    pergunta: "Quanto custa um prato que volta para a cozinha?",
    titulo: ["A comanda", "na mão do garçom"],
    texto: "Bloquinho, ida e volta e pedido digitado de novo atrasam o salão. Com a comanda eletrônica, o pedido sai certo da mesa direto para a cozinha e o bar.",
    oQueVoceVe: [
      "Mapa de mesas no celular, com a reserva que o caixa marcou.",
      "Adicionais obrigatórios e observações que o garçom não esquece.",
      "Pizza montada na tela: tamanho, sabores e borda.",
      "Pedido saindo na cozinha e no bar, cada setor com o seu.",
      "Conta fechada no caixa sem digitar nada de novo.",
      "Item cancelado riscado na conta, à vista de todos.",
    ],
    paraQuem: "Para restaurante, bar, lanchonete, pizzaria e hamburgueria que atendem na mesa e querem um salão mais rápido.",
    links: [RESTAURANTES],
    relacionados: ["gourmet-restaurante-e-bar", "ifood-no-automatico", "painel-do-gestor"],
    tituloSeo: "Comanda eletrônica: o pedido direto na cozinha",
    descricaoSeo: "O garçom lança o pedido no celular, na mesa, e ele sai na cozinha e no bar, sem bloquinho e sem digitar de novo. Vídeo de 2:51 com capítulos.",
    narracao: "avatar",
    publico: "novos",
    palavras: "app garçom comanda mesa pizza cozinha bar gourmet",
  },
  "ifood-no-automatico": {
    linha: "O pedido do iFood entra sozinho e sai com a rota do motoboy.",
    filtros: ["delivery", "restaurantes"],
    pergunta: "Ainda digita o pedido do iFood?",
    titulo: ["O iFood", "no automático"],
    texto: "Pedido copiado do tablet, cozinha lendo papel e motoboy ligando para perguntar onde é. O vídeo mostra um pedido do iFood andando sozinho, do apito até a porta do cliente.",
    oQueVoceVe: [
      "O pedido chega, apita e vira delivery com um clique.",
      "Cliente, endereço, itens, observação e troco já preenchidos.",
      "A cozinha acompanhando cada item na tela de preparo.",
      "O motoboy recebendo o pedido e a rota no WhatsApp.",
      "Nota com um clique, estoque baixando e cancelamento acertado sozinho.",
      "Repasses: quanto vendeu, quanto o iFood cobrou e quando o dinheiro cai.",
    ],
    paraQuem: "Para restaurante, lanchonete, pizzaria e delivery que vendem pelo iFood e querem o pedido no mesmo caixa, estoque e financeiro.",
    links: [DELIVERY, INTEGRACOES],
    relacionados: ["gourmet-restaurante-e-bar", "comanda-eletronica", "marketplaces"],
    tituloSeo: "iFood no automático: do pedido à entrega",
    descricaoSeo: "O pedido do iFood entra sozinho no sistema, sai na cozinha e vai com a rota para o motoboy, no mesmo caixa e estoque. Vídeo de 2:28 com capítulos.",
    narracao: "avatar",
    publico: "novos",
    palavras: "ifood delivery motoboy entrega rota pedido integração",
  },
  marketplaces: {
    linha: "Mercado Livre, Shopee e TikTok Shop com um estoque só.",
    filtros: ["internet"],
    pergunta: "Três painéis abertos e estoque que não bate?",
    titulo: ["Um estoque só,", "nota em lote"],
    texto: "Cada marketplace no seu painel, pedido que escapa e nota feita uma por uma. No German Tech, Mercado Livre, Shopee e TikTok Shop ficam numa tela só.",
    oQueVoceVe: [
      "Conta conectada com um clique e anúncio ligado ao produto, até por cor e tamanho.",
      "Pedido chegando pronto, com cliente, frete e tarifa preenchidos.",
      "Venda de anúncio sem vínculo separada, sem entrar pela metade.",
      "Notas de todos os marketplaces de uma vez e a etiqueta de envio direto do sistema.",
      "Pedido cancelado bloqueado na emissão em lote.",
      "Estoque único: vendeu em qualquer canal, baixa no German Tech.",
    ],
    paraQuem: "Para quem vende no Mercado Livre, na Shopee ou no TikTok Shop e quer parar de controlar cada canal num painel diferente.",
    links: [INTERNET, INTEGRACOES],
    relacionados: ["catalogo-online-com-ia", "ifood-no-automatico", "painel-do-gestor"],
    tituloSeo: "Marketplaces: um estoque só e nota em lote",
    descricaoSeo: "Mercado Livre, Shopee e TikTok Shop dentro do sistema: uma tela, um estoque só e as notas saindo do mesmo lugar. Vídeo de 2:13 com capítulos.",
    // o trecho 0:00–0:13 cita uma integração que ainda não está liberada (pendência 46)
    inicio: 13,
    capituloMinimo: 13,
    narracao: "avatar",
    publico: "novos",
    palavras: "mercado livre shopee tiktok shop marketplace anúncio etiqueta envio internet",
  },
  "catalogo-online-com-ia": {
    linha: "A sua loja num link, com o preço e o estoque do sistema.",
    filtros: ["internet", "loja"],
    pergunta: "O seu concorrente vende até de madrugada. E você?",
    titulo: ["A sua loja", "num link"],
    texto: "Cliente perguntando preço no WhatsApp, foto atrás de foto, e a venda que some à noite. O vídeo mostra o catálogo on-line ligado ao German Tech e o atendente de IA que responde a qualquer hora.",
    oQueVoceVe: [
      "Um link da sua loja para mandar no WhatsApp, no Instagram e no status.",
      "A vitrine com as cores e os destaques da sua loja, editada pelo celular.",
      "Produtos, fotos, preços, promoções e estoque vindos do German Tech.",
      "O pedido chegando pronto: um clique para aceitar.",
      "Produto sob encomenda e carrinho enviado pelo WhatsApp.",
      "O atendente de IA que consulta o seu German Tech e manda o link do catálogo.",
    ],
    paraQuem: "Para loja, perfumaria, confeitaria, brindes e quem vende pelo WhatsApp e pelo Instagram e quer vender também com a loja fechada.",
    links: [INTERNET],
    relacionados: ["marketplaces", "automacao-de-whatsapp", "demonstracao-completa"],
    tituloSeo: "Catálogo on-line: a sua loja num link",
    descricaoSeo: "A sua loja ganha um link próprio, ligado ao estoque e aos preços do German Tech, com atendimento por IA a qualquer hora. Vídeo de 6:47 com capítulos.",
    narracao: "avatar",
    publico: "novos",
    palavras: "catálogo loja on-line online vitrine link inteligência artificial ia atendente whatsapp instagram encomenda",
  },
  "automacao-de-whatsapp": {
    linha: "Cobrança, lembrete e campanha do número da sua loja.",
    filtros: ["gestao", "loja"],
    pergunta: "Ainda manda mensagem de cobrança uma por uma?",
    titulo: ["A loja", "fala sozinha"],
    texto: "Cobrar por telefone constrange, e lembrete que depende de alguém se perde. Com a Automação de WhatsApp, a loja cobra, lembra e divulga do próprio número, com o nome de cada cliente.",
    oQueVoceVe: [
      "O WhatsApp da loja conectado apontando o celular para a tela.",
      "Campanha com o nome de cada cliente, escrita uma vez só.",
      "Cobrança de quem está devendo, sem o constrangimento de ligar.",
      "Lembrete do horário marcado e agradecimento depois da compra.",
      "Parabéns para os aniversariantes com um clique.",
      "Envio aos poucos e, no painel, quanto a cobrança trouxe de volta.",
    ],
    paraQuem: "Para loja, salão, clínica, oficina e todo negócio que cobra, agenda horário ou quer trazer o cliente de volta.",
    links: [PLANOS],
    relacionados: ["painel-do-gestor", "catalogo-online-com-ia", "contratos"],
    tituloSeo: "Automação de WhatsApp: cobrança e campanha",
    descricaoSeo: "Cobrança, lembrete, parabéns e campanha saem sozinhos pelo WhatsApp da sua loja, com o nome de cada cliente. Vídeo de 1:52 com capítulos.",
    narracao: "avatar",
    publico: "novos",
    palavras: "whatsapp automação cobrança lembrete campanha mensagem aniversário pós-venda",
  },
  "pdv-totem": {
    linha: "A loja vende sem ninguém no caixa.",
    filtros: ["loja"],
    pergunta: "A sua loja para quando o caixa para?",
    titulo: ["Bipe, pague,", "pronto"],
    texto: "Sem ninguém no caixa, a porta fecha e a venda vai embora. Com o PDV Totem, o cliente passa os produtos, paga e leva a nota sozinho.",
    oQueVoceVe: [
      "O cliente passa os produtos no leitor, e a promoção entra sozinha.",
      "Pães, frios e frutas pela etiqueta da balança.",
      "Pix na tela ou cartão na maquininha integrada.",
      "A nota fiscal saindo na hora.",
      "Item só sai passando o produto de novo, e o totem só fecha com a sua senha.",
      "O totem ao lado do caixa acabando com a fila no pico.",
    ],
    paraQuem: "Para conveniência, padaria, loja de condomínio, mercado autônomo e toda loja com fila no horário de pico.",
    links: [LOJA],
    relacionados: ["emissor-de-notas", "demonstracao-completa", "automacao-de-whatsapp"],
    tituloSeo: "PDV Totem: a loja vende sem ninguém no caixa",
    descricaoSeo: "Autoatendimento: o cliente passa os produtos, paga no Pix ou no cartão e leva a nota, sem ninguém no caixa. Vídeo de 1:31 com capítulos.",
    narracao: "avatar",
    publico: "novos",
    palavras: "totem autoatendimento self checkout mercado autônomo conveniência padaria pix",
  },
  contratos: {
    linha: "Assinatura pelo celular, devolução conferida e cobrança todo mês.",
    filtros: ["servicos"],
    pergunta: "Contrato no papel e cobrança que ninguém lançou?",
    titulo: ["Cobrança", "todo mês, sozinha"],
    texto: "Contrato que se perde, equipamento que volta com defeito e cobrança esquecida: é dinheiro saindo do caixa. O vídeo mostra os contratos no German Tech, da assinatura pelo celular à cobrança mensal.",
    oQueVoceVe: [
      "Modelo pronto ou o seu contrato do Word, com cláusulas que você liga e desliga.",
      "Contrato preenchido sozinho: nome, CPF, endereço, itens e valores.",
      "Assinatura com o dedo, pelo celular, com comprovante em PDF.",
      "Retirada e devolução conferidas item por item, com o atraso calculado.",
      "Cobranças mensais entrando sozinhas no Contas a receber, com boleto.",
      "Lembrete de vencimento pelo WhatsApp em um clique.",
    ],
    paraQuem: "Para locação de equipamentos, contrato de manutenção, mensalidade e prestação de serviço.",
    links: [SERVICOS],
    relacionados: ["german-tech-mobile", "automacao-de-whatsapp", "emissor-de-notas"],
    tituloSeo: "Contratos: assinatura pelo celular e cobrança",
    descricaoSeo: "Contrato com assinatura pelo celular, devolução conferida e cobrança todo mês, direto no sistema. Vídeo de 2:23 com capítulos.",
    // 0:00–0:10 ("Vocês pediram") fala com quem já é cliente: a página começa em 0:10
    inicio: 10,
    narracao: "avatar",
    publico: "novos",
    palavras: "contrato locação aluguel equipamento manutenção assinatura digital mensalidade cobrança recorrente boleto",
  },
  "upgrade-para-o-completo": {
    linha: "Para quem já é cliente do Básico: vale a pena?",
    filtros: ["clientes"],
    pergunta: "O seu painel mostra quanto você vendeu. E quanto sobrou?",
    titulo: ["Vale a pena", "o upgrade", "?"],
    texto: "No Básico, o Painel do Gestor mostra quanto você vendeu. No Completo, mostra também quanto sobrou, quem te deve e o que vence.",
    oQueVoceVe: [
      "Quanto sobrou para você, além de quanto vendeu.",
      "Quem te deve, quanto e desde quando: o fiado sai do caderno.",
      "O que vence: o painel avisa antes.",
      "O que vai entrar e sair no mês.",
    ],
    paraQuem: "Para quem já é cliente German Tech no pacote Básico e quer saber o que o Completo acrescenta.",
    links: [{ href: "/area-do-cliente", rotulo: "Ir para a área do cliente" }],
    relacionados: ["painel-do-gestor", "automacao-de-whatsapp", "marketplaces"],
    tituloSeo: "Upgrade para o Completo: vale a pena?",
    descricaoSeo: "Para quem já é cliente do Básico: o que o pacote Completo mostra a mais no Painel do Gestor, como quanto sobrou e quem te deve. Vídeo de 2:00.",
    narracao: "avatar",
    publico: "cliente",
    palavras: "upgrade completo básico cliente fiado boleto financeiro",
  },
};

/** Ordem da grade (a demonstração abre; o vídeo para clientes fecha). */
export const ORDEM_DA_BIBLIOTECA = [
  "demonstracao-completa",
  "gourmet-restaurante-e-bar",
  "emissor-de-notas",
  "painel-do-gestor",
  "ifood-no-automatico",
  "comanda-eletronica",
  "marketplaces",
  "catalogo-online-com-ia",
  "automacao-de-whatsapp",
  "german-tech-mobile",
  "pdv-totem",
  "contratos",
  "upgrade-para-o-completo",
];

export type VideoDoSite = Video & { ed: Editorial };

function comEditorial(v: Video): VideoDoSite {
  const ed = EDITORIAL[v.slug];
  if (!ed) throw new Error(`o vídeo ${v.slug} (publicar: true) não tem texto em src/components/videos/catalogo.ts`);
  return { ...v, ed };
}

/** Os vídeos publicados, com o texto do site, na ordem da biblioteca. */
export const videosDoSite: VideoDoSite[] = videosPublicados
  .map(comEditorial)
  .sort((a, b) => {
    const ia = ORDEM_DA_BIBLIOTECA.indexOf(a.slug);
    const ib = ORDEM_DA_BIBLIOTECA.indexOf(b.slug);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });

export function videoDoSite(slug: string): VideoDoSite | undefined {
  return videosDoSite.find((v) => v.slug === slug);
}

/** Capítulos que a página mostra (sem o trecho escondido por capituloMinimo). */
export function capitulosVisiveis(v: VideoDoSite): Capitulo[] {
  const min = v.ed.capituloMinimo ?? 0;
  return v.capitulos.filter((c) => c.inicio >= min);
}

export function relacionados(v: VideoDoSite): VideoDoSite[] {
  return v.ed.relacionados.map((s) => videoDoSite(s)).filter((x): x is VideoDoSite => Boolean(x));
}

export function nomeDoFiltro(id: IdFiltro): string {
  return FILTROS.find((f) => f.id === id)?.nome ?? id;
}

/** Vídeos fora do Google (videos.json → "indexar": false): a página existe, com noindex, e o sitemap não a lista. */
export function indexavel(slug: string): boolean {
  const v = videosPublicados.find((x) => x.slug === slug);
  return !(v && "indexar" in v && v.indexar === false);
}

/** Nota de rodapé de cada vídeo (conteudo/videos.md, B1). */
export function notaDoVideo(v: VideoDoSite): string {
  const telas = "As telas são do sistema German Tech com dados de demonstração.";
  return v.ed.narracao === "voz"
    ? `${telas} A narração usa a voz digital do Raul, criada a partir da voz dele.`
    : `${telas} O apresentador é um avatar digital do Raul, criado com a imagem e a voz dele.`;
}
