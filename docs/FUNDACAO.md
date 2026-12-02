# Fundação do site novo da German Tech

Branch `site-2027` (a partir de `76e422b`, o que está no ar). Next.js 15 + React 19, **export estático** (`out/`), Tailwind 4 só com as cores da marca, GSAP carregado depois do conteúdo. Esta é a base sobre a qual cada página é montada.

- Plano aprovado (02/12/2026): https://claude.ai/artifact/6NMvw4XH3EtpZZvmPDLRDg
- Guia da identidade (fonte da verdade): `src/estilos/tokens.json` é a cópia do `tokens.json` do guia "German Tech — Identidade Visual".
- Levantamentos: `C:\temp\marca-germantech\` (site-atual, conteudo-mercado, motion, youtube, produtos, instagram). Protótipos de efeito: `motion\prototipos\`.
- **Guia vivo**: abra `/_guia` (tokens e todos os componentes nos dois temas).

---

## 1. Comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | servidor de desenvolvimento em http://localhost:3100 (gera os tokens antes) |
| `npm run build` | export estático em `out/` (gera os tokens antes) |
| `npm run servir` | serve `out/` como o nginx de produção (porta 3101, 404 de verdade, gzip) |
| `npm run verificar` | **a bateria inteira**: tokens → tipos → build → peso → Playwright (navegação, menu, teclado, axe, prints) → Lighthouse |
| `npm run tokens` | `src/estilos/tokens.json` → `src/estilos/tokens.css` |
| `node scripts/gerar-logo.mjs` | sprite da logo e paths do `LogoInline` (só se a logo mudar) |
| `node scripts/gerar-imagens-da-marca.mjs` | Open Graph, logo em PNG e ícone da Apple (só se a marca mudar) |
| `node scripts/medir-peso.mjs` | peso da carga inicial de cada página (orçamento 350 KB) |

**Máquina do Raul (pouca memória):** `next build`, `next dev`, Playwright e Lighthouse só com a trava. O `verificar` já sabe esperar e soltar a trava:

```bash
TRAVA_PESADA=C:/temp/trava-pesada npm run verificar            # tudo
TRAVA_PESADA=C:/temp/trava-pesada npm run verificar -- --sem-lighthouse --sem-prints   # rápido
```

Para `next dev` manual: `until mkdir C:/temp/trava-pesada 2>/dev/null; do sleep 20; done; trap 'rmdir C:/temp/trava-pesada' EXIT` e mate o servidor antes de soltar. Portas 3100–3109.

## 2. Pastas

```
src/
  app/
    layout.tsx              raiz: <html lang="pt-BR">, fonte com preload, JSON-LD Organization, motor de movimento
    (site)/layout.tsx       cabeçalho + <main id="conteudo"> + rodapé (quase todas as páginas)
    (site)/page.tsx         home (esqueleto)
    (site)/<rota>/page.tsx  uma pasta por página (ver rotas.json)
    (site)/%5Fguia/         o guia vivo /_guia (pasta com "_" no Next é privada; %5F vira "_")
    (livre)/links/          páginas SEM menu (bio do Instagram; futuras /lp/ de campanha)
    not-found.tsx           404 de verdade (out/404.html)
    sitemap.ts robots.ts    gerados no build
    icon.svg favicon.ico    símbolo ‹/› da marca (proposta 1, aprovada em 02/12/2026); apple-icon.png 180 px
    manifest.ts             manifesto com os ícones 192/512 (public/marca/simbolo-*.png)
  components/
    marca/                  peças da marca (ver seção 5)
    blocos/                 blocos de página: CabecaDePagina, Fecho, Trilha, Lacuna, CartaoDeVideo, AvisoDeHorario
    layout/                 Cabecalho, MenuSuspenso, MenuCelular, Rodape, RastreioDeOrigem
    seo/JsonLd.tsx
  dados/                    TODO conteúdo que se repete (seção 7)
  estilos/                  tokens.json/.css, fontes.css, base.css, movimento.css, marca.css, layout.css
  lib/                      dados.ts, comercial.ts (linkComercial), seo.ts, jsonld.ts, site.ts, horario.ts, tempo.ts
  movimento/                carregar.ts (GSAP tardio), useAnimacao, useMovimentoReduzido, MotorDeMovimento, tokens.ts
public/
  fontes/                   Montserrat e JetBrains Mono (woff2 reduzido ao latim) + licenças OFL
  marca/                    logos oficiais (SVG), sprite da logo, logo PNG
  og/padrao.jpg             imagem de compartilhamento
  midia/                    capas, prévias e telas (frente de mídia; ver 7.2)
acervo/                     fotos da equipe e prints de depoimentos do site antigo (NÃO publicados; otimizar antes de usar)
scripts/  tests/  deploy/   ver seções 10 e 11
```

## 3. Regras que não mudam (marca e texto)

- Para o cliente é **German Tech** (nunca "GermanTech", "Germantech" ou "ECF"). O teste de navegação reprova título com essas grafias.
- **Nunca preço nem mensalidade.** "Fale com o comercial".
- **Nenhum número sem fonte.** Só os de `src/dados/numeros.json` com `publicar: true` — hoje só **"Desde 2010"**. Nada de "17 anos", "+5.000", "4,9".
- WhatsApp como produto é **sempre "Automação de WhatsApp"**. O botão de falar com o comercial é só contato.
- Só anunciar integração **em produção** (`integracoes.json`, `publicar: true`). Amazon e Nuvemshop: não, até liberar. Anota AI não existe.
- Cor tem sentido: **verde só ganho** (`<Ganho>`, `SeloGanho`), **vermelho só dor** (`CartaoDor`), amarelo só na logo e na estrela, laranja só no Gourmet. **Nada de magenta/rosa.** Uma cor de destaque por tela.
- **Sem emoji como ícone**: `<Icone nome="…">` (SVG próprio). Ícone novo = desenho novo em `Icone.tsx`.
- Textos padronizados — não inventar outros:
  - botão de quem não é cliente: **"Solicite sua demonstração"** (leva a `/demonstracao`);
  - quem já é cliente: **"Chamar a equipe"** e **"Área do cliente"**;
  - fecho de dois públicos e fecho de segmento: use `<Fecho>` (palavra por palavra, igual aos vídeos).
- Fala com o **dono**, por "você" e "seu negócio"; dor → German Tech resolve → você ganha; frase curta; nada de "Eleve seu negócio", "o maior", "ERP", "parametrização", "módulo" sem explicar (lista completa no guia, "Voz e texto").
- Imagens: telas reais **das gravações dos vídeos** (dados fictícios). Nada de print com dado de teste ou de cliente. Nada de banco de imagem nem cena gerada por IA.
- Animações: **código próprio**. Proibido usar as animações de `Videos\_biblioteca\fabrica` e do catálogo da skill (licença pessoal).

## 4. Como criar uma página

1. **Registre a rota** em `src/dados/rotas.json`: `caminho`, `nome` (trilha), `titulo` (sem " | German Tech"; o layout acrescenta), `descricao` (≤ ~155 caracteres, sem preço/número), `indexar`, `prioridade`.
2. **Crie a pasta** `src/app/(site)/<caminho>/page.tsx` (sem menu: `src/app/(livre)/…`).
3. Monte com os blocos:

```tsx
import { CabecaDePagina } from "@/components/blocos/CabecaDePagina";
import { Fecho } from "@/components/blocos/Fecho";
import { Botao } from "@/components/marca/Botao";
import { Secao } from "@/components/marca/Secao";
import { CartaoDor, Ganho, SeloGanho, TituloCena } from "@/components/marca/pecas";
import { rota } from "@/lib/dados";
import { metadadosDaRota } from "@/lib/seo";

const CAMINHO = "/solucoes/restaurantes-e-bares";
export const metadata = metadadosDaRota(CAMINHO);          // title, description, canonical, OG, robots

export default function Pagina() {
  const r = rota(CAMINHO);
  return (
    <>
      <CabecaDePagina                                       // trilha + h1 + linha-fina + botões, no fundo de cinema
        trilha={[{ nome: r.nome, caminho: CAMINHO }]}
        rotulo="Soluções // Restaurantes e bares"
        titulo={<>Casa cheia <Ganho>sem confusão</Ganho></>}
        linhaFina="Da mesa ao delivery…"
        acoes={<Botao href="/demonstracao" tamanho="grande">Solicite sua demonstração</Botao>}
      />
      <Secao nome="dor" tema="claro" fundo="papel" rotuladaPor="t-dor">
        <TituloCena id="t-dor" rotulo="O problema">Pedido perdido no pico?</TituloCena>
        <CartaoDor>Comanda no papel?</CartaoDor>
        <SeloGanho>Casa cheia sem confusão</SeloGanho>
      </Secao>
      <Fecho publico="novos" origem="Restaurantes e bares · Fecho" />
    </>
  );
}
```

4. **Um h1 por página** (o da `CabecaDePagina`, ou o `TituloCena nivel={1}` da abertura). Seções: h2 (o `TituloCena` padrão), cartões: h3. Seção sem título visível ganha `<h2 className="sr-only">`.
5. **JSON-LD** quando couber (seção 9). A trilha já põe o BreadcrumbList.
6. Troque cada `<Lacuna>` pela seção pronta. **O `publicar.sh` recusa página com lacuna.**
7. `npm run verificar` (com a trava). Os testes já cobrem a página nova se ela estiver no `rotas.json`.

### Como criar uma seção

- Sempre `<Secao>`: ela põe `data-tema`, o fundo, o respiro vertical e o contêiner de 1200 px.
  - `tema`: `"escuro"` (padrão) ou `"claro"` (faixa de respiro; **abertura e fecho ficam no escuro**);
  - `fundo`: `"base" | "papel" | "cartao" | "cinema"` (cinema = fundo de cinema em CSS, sempre escuro);
  - `largura`: `"normal" | "larga" | "total"`; `espaco`: `"normal" | "compacta" | "colada"`;
  - `nome` vira `data-secao` (identifica a seção nos prints e testes); `rotuladaPor` = id do título.
- Até **3 blocos de texto** por tela, listas de **até 4 itens**, **um SeloGanho** por seção.
- Layout dentro da seção: utilitários do Tailwind (`grid gap-4 md:grid-cols-3`…) — só existem as cores da marca (`bg-fundo-papel`, `text-lavanda-media`, `text-ganho-texto`…).

## 5. Componentes (`src/components/marca/`)

Servidor = sem JS no navegador. Cliente = hidrata (pequeno). Todos respeitam `prefers-reduced-motion`.

| Componente | Tipo | Props principais | Regras |
|---|---|---|---|
| `Logo` | servidor/cliente | `variante: "escura"\|"clara"`, `largura`, `decorativa`, `titulo` | SVG oficial via sprite `/marca/logo-germantech.svg#logo` (14 KB, uma vez, em cache). Mínimo 160 px em tela. Nunca recolorir/sombra/sobre a grade |
| `LogoInline` | **só servidor** | `lamina`, `variante`, `id` | paths no HTML em partes animáveis (`.lg-sinal-esq .lg-german .lg-tech .lg-sinal-dir .lg-sistemas .lg-traco-esq .lg-traco-dir .lg-lamina`). ~28 KB a mais por página: só no hero |
| `Chip` | servidor/cliente | `icone`, `numero`, `pequeno`, `apagado`, `href` | módulo/função/pacote; texto curto sem ponto; nunca verde/vermelho; `classesDoChip()` para outros elementos |
| `CartaoVidro` | servidor/cliente | `rotulo`, `como`, `className` + atributos HTML | sempre escuro por dentro; texto em `.gt-vidro__texto` |
| `CartaoClaro` | servidor/cliente | `rotulo`, `valor`, `icone`, `nota` | **um número** por cartão; nota "Exemplo do painel de demonstração" em número de tela |
| `SeloGanho` | servidor/cliente | `children` (o benefício), `rotulo` ("Você ganha") | o único verde como superfície; um por seção |
| `CartaoDor` | servidor/cliente | `children` (a pergunta), `como` | só na abertura ou no "antes" |
| `TituloCena` + `Ganho` | servidor/cliente | `nivel 1–4`, `tamanho "display"\|"pagina"\|"secao"\|"sub"`, `rotulo`, `linhaFina`, `centro`, `id` | caixa alta, 900; só a palavra do ganho em `<Ganho>`; `display` só no h1 da home |
| `Rotulo` | servidor/cliente | `como`, `id` | JetBrains Mono, caixa alta; "//" separa duas partes |
| `Botao` | servidor/cliente | `href` (vira `<a>`) ou `onClick`, `variante "primario"\|"secundario"`, `tamanho`, `icone`, `iconeFim`, `extra`, `bloco`, `externo` | um primário por bloco; foco ≥ 3:1 vem da regra global; nunca animar em loop |
| `BotaoComercial` | servidor | `origem`, `assunto`, `extraMensagem` | WhatsApp do comercial com origem (usa `linkComercial`) |
| `FundoCinema` / `CamadasDeCinema` | servidor (+ botão de pausa cliente) | `grade`, `colchetes`, `suave`, `grao`, `animado`, `como` | CSS puro, 0 KB de imagem. `animado` = grade andando + botão de pausa + pausa fora da tela |
| `Secao` | servidor | ver seção 4 | toda seção é uma `Secao` |
| `VideoFacade` | cliente | `id`, `titulo`, `duracao`, `inicio`, `capa`, `prioridade`, `ativo`/`aoAtivar` | iframe `youtube-nocookie` **só no clique**; `aria-label` com título e duração por extenso; 16:9 reservado; legenda pt ligada; sem capa própria = capa de marca em CSS |
| `ImagemDaCapa` | servidor/cliente | `capa` (videos.json), `sizes`, `prioridade` | `<picture>` AVIF + WebP em 640/1280; decorativa |
| `VideoComCapitulos` | cliente | `id`, `titulo`, `duracao`, `capitulos`, `capa` | capítulo clicável liga o player no trecho |
| `DialogoDeVideo` | cliente | `aberto`, `aoFechar`, `id`, `titulo`, `duracao`, `inicio` | `<dialog>` modal (foco preso, Esc fecha, foco volta) |
| `PreviaVideo` | cliente | `src` (mp4), `poster`, `largura`, `altura`, `children` | mudo, `preload="none"`, `src` só no 1º hover, só `(hover:hover) and (pointer:fine)`, pausa fora da tela; gatilho = ancestral `[data-previa-gatilho]` |
| `Odometro` | cliente | `valor`, `prefixo`, `sufixo`, `rotulo` | rola uma vez ao entrar; leitor de tela lê `rotulo`; só número com fonte |
| `MapaDoSistema` | cliente | `modulos` (mapa-do-sistema.json), `video`, `tituloDoVideo`, `duracaoDoVideo` | **base**: abas (`tablist`), setas/Home/End, hover escolhe, painel com SeloGanho e "Ver este trecho". O efeito completo (linhas desenhando, pulso, tour) é da home |
| `CenaPresa` + `useCena` | cliente | `atos`, `telas` (≤ 3,5), `estatico`, `rotulo` | pin/scrub. Anime com `--progresso` (0→1) e `[data-ato]` no CSS, ou `useCena().aoProgredir`. **Máx. 2 por página.** Menos movimento = `estatico` ou último ato parado |
| `Icone` | servidor/cliente | `nome`, `tamanho` | lista em `/_guia#icones` |

Blocos (`src/components/blocos/`): `CabecaDePagina` (abertura de página interna), `Fecho` (`publico="dois"|"novos"`, `origem`), `Trilha` (breadcrumb + JSON-LD), `Lacuna` (esqueleto), `CartaoDeVideo` (biblioteca), `AvisoDeHorario` ("respondemos amanhã a partir das 8h").

## 6. Tokens e estilo

- **Cores**: variáveis com os **mesmos nomes do guia** (`--fundo-base`, `--marca-indigo-medio`, `--lavanda-suave`, `--ganho`, `--dor`…), geradas em `src/estilos/tokens.css`. Seis mudam com o tema: `--fundo-base --fundo-papel --fundo-cartao --texto --texto-tinta --texto-rotulo`.
- **Tema**: escuro é o padrão (`<html data-tema="escuro">`); uma seção clara é `data-tema="claro"` (a `Secao tema="claro"` já põe).
- **Papéis derivados** (em `base.css`, por tema — use estes no texto): `--texto-secundario`, `--texto-apoio`, `--borda-suave`, `--borda-media`, `--cor-ganho-texto` (no claro vira `ganho-escuro-fim`, porque o verde some no lavanda), `--cor-link` e `--foco` (no escuro, `lavanda-suave`; no claro, `marca-indigo`). Rótulo sobre `fundo="papel"` no claro ganha `marca-indigo` (contraste 5,1:1).
- **Tipografia de tela** (`base.css`; use `font: var(--tipo-…)` ou as classes `.gt-…`):

| Token / classe | Uso | Tamanho (celular → desktop) |
|---|---|---|
| `--tipo-display` / `.gt-titulo--display` | h1 da home | 40 → 88 px, 900, caixa alta |
| `--tipo-titulo-pagina` | h1 de página interna | 34 → 64 px, 900, caixa alta |
| `--tipo-titulo-secao` | h2 | 28 → 48 px, 900, caixa alta |
| `--tipo-subtitulo` | h3, título de cartão | 20 → 26 px, 800 |
| `--tipo-destaque` | linha-fina | 18 → 21 px, 600 |
| `--tipo-corpo` | corpo | 16 → 18 px, 500 |
| `--tipo-pequeno` | legenda, nota, rodapé | 14 px, 600 (mínimo do site) |
| `--tipo-rotulo` | rótulo mono | 12 → 13 px, 600, 0.14em, caixa alta |
| `--tipo-chip`, `--tipo-botao`, `--tipo-selo`, `--tipo-numero` | peças | 15 / 16 / 15–17 / 36–60 px |

- **Fontes**: Montserrat (55 KB) e JetBrains Mono (37 KB) em `public/fontes/`, `font-display: swap`, preload só da Montserrat, "Montserrat Fallback" com as medidas certas (sem CLS).
- **Layout**: `--margem` (16 px no celular → 80 px), `--largura-conteudo` 1200 px, `--secao-respiro`, `--altura-cabecalho`. Raios: `--raio-cartao` 24 px (cartões), `--raio-peca` 16 px (chips e botões em tela), `--raio-pilula`. Sombras: só as do guia (`--sombra-cartao`, `--sombra-chip`, `--sombra-cartao-claro`, `--brilho-ganho`).
- Quebra do menu: 1180 px (abaixo vira o botão "Menu"); botão de demonstração do cabeçalho some abaixo de 640 px (está no menu).

## 7. Dados (`src/dados/`)

Nenhuma página escreve telefone, número, vídeo ou pacote à mão: tudo vem daqui (acesso tipado em `src/lib/dados.ts`). Campo com `"confirmar": true` está com o valor atual e espera o Raul.

| Arquivo | O que tem |
|---|---|
| `rotas.json` | páginas da fase 1: título, descrição, indexar (sitemap, trilha e testes leem daqui) |
| `videos.json` | os 13 vídeos públicos novos + Novo PDV (`publicar: false`): id, slug, título curto, resumo, duração, categorias, capítulos, `paginas` (fase 1) e `paginasFuturas`, `capa`, `previa` e `reel` (mídia pronta) |
| `pacotes.json` | Emissor, Básico, Completo, Premium, Gourmet — `confirmar: true` (decisão 5), sem preço |
| `segmentos.json` | as 5 portas (loja e varejo, restaurantes e bares, delivery, vende na internet, serviços e contratos) + mercados (fase 2): dor, mensagem, ganho, vídeos, pacote sugerido |
| `integracoes.json` | só em produção com `publicar: true` (iFood, Mercado Livre, Shopee, TikTok Shop, catálogo, cardápio, TEF, boletos); Amazon, Nuvemshop e Pró-Vendas `publicar: false` |
| `contatos.json` | setores (comercial, suporte, financeiro, qualidade, RH), horários, endereço, redes. **Confirmado: WhatsApp comercial (45) 3056-9087.** O resto `confirmar: true` (decisão 8). O RH está `null`: currículo nunca vai para o celular pessoal do Raul |
| `numeros.json` | tabela única de números; só "Desde 2010" publicado |
| `mapa-do-sistema.json` | os 7 módulos do mapa (Venda, Estoque, Caixa, Nota fiscal, Financeiro, Automação de WhatsApp, Painel do Gestor) com o capítulo da demonstração |
| `faq.json` | as 13 perguntas do site antigo, com o que revisar |
| `navegacao.ts` | menu do topo e do rodapé. "Funções" aponta para os vídeos até as páginas da fase 2 existirem (`futura`) |

### 7.1 WhatsApp com origem

```ts
import { linkComercial, linkSetor, ASSUNTOS } from "@/lib/comercial";
linkComercial("Restaurantes e bares · Abertura", ASSUNTOS.demonstracao);
// → wa.me/554530569087?text=Olá! Vim pelo site da German Tech (Restaurantes e bares · Abertura).\nQuero solicitar uma demonstração.
linkComercial("Home · Configurador", ASSUNTOS.proposta, { Negócio: "restaurante", "Onde vende": ["balcão", "iFood"] });
linkSetor("suporte", "Área do cliente", "Preciso de suporte.");
```

Ponha `data-contato="<setor>"` e `data-origem` no link (o `Botao`/`BotaoComercial` já põem quando você passa): a `<RastreioDeOrigem>` acrescenta a campanha (`utm_*` da URL, guardados na sessão) à mensagem e dispara o evento `gt:contato`. O teste reprova link de WhatsApp sem origem.

### 7.2 Mídia

A frente de mídia entregou tudo em `C:	empsite-2027midia` (ver o `LEIA-ME.md` de lá). Já estão no site:

- **Vídeos**: `public/midia/videos/<slug>/` com `capa-640.avif|webp`, `capa-1280.avif|webp` (capa própria, sem título: o título vai em HTML), `previa-4s.mp4` (mudo, 640 px) + `poster.webp`, e `reel-capa-360.webp` + `reel-previa.mp4` nos 12 que têm Reel. O `videos.json` já aponta `capa`, `previa` e `reel`. Use `<ImagemDaCapa capa={video.capa}>` (AVIF/WebP, 640/1280) ou passe `capa` ao `VideoFacade`/`VideoComCapitulos`.
- **Símbolo** ‹/›: `public/marca/simbolo.svg`, `simbolo-192.png`, `simbolo-512.png`; favicon em `src/app/icon.svg` + `favicon.ico` (16/32).

Ainda NÃO copiados (para a onda 2, cada agente traz o que a página usa): `telas` (telas reais do sistema, AVIF/WebP em 2–3 tamanhos, com `telas.json`), `fotos` (equipe e prints de clientes, com `fotos.json`), `og` (12 imagens de compartilhamento por página: passe `imagem` ao `metadadosDaRota`) e as transcrições `videos<slug>	ranscricao.md` (texto da página do vídeo). Convenção ao copiar: `public/midia/telas/…`, `public/midia/fotos/…`, `public/og/…`, com os mesmos nomes de arquivo.

Regras: imagem SEMPRE no tamanho certo (o export não otimiza: `images.unoptimized`), com `width`/`height` (CLS zero) e `loading="lazy"` fora da primeira dobra; nada de vídeo longo no `public/` (vídeo longo fica no YouTube); mapa do sistema: prévias em `public/midia/mapa/<id>.mp4|webp` → `previa` no `mapa-do-sistema.json`.

## 8. Movimento

Regras (relatório de motion, seção 2): o movimento conta **dor → solução → ganho**; entradas de 600–700 ms **uma vez só**; nada quicando; **máx. 2 cenas presas** por página (≤ 3,5 telas cada, com indicador de atos); hover só com mouse; **nunca animam**: preço, texto legal, formulário enquanto digita, mensagem de erro, logo de parceiro, o botão de demonstração em loop e o **conteúdo principal (LCP)**; anima-se só `transform` e `opacity`; todo loop > 5 s tem pausa; **"menos movimento" = estado final**, sem pin, paralaxe ou loop.

| Ferramenta | Como usar |
|---|---|
| Entrada por rolagem | `data-revelar` no elemento (+ `data-revelar-atraso="1".."6"` para escalonar). CSS + IntersectionObserver do `MotorDeMovimento`, sem GSAP. Nunca no h1 da abertura |
| Tokens | CSS: `--gt-mov-micro/ui/entrada/cena`, `--gt-ease-saida/expo/entra/mola`, `--gt-dist-entrada`. JS: `DURACAO`, `CURVA`, `SCRUB` em `src/movimento/tokens.ts` |
| `useAnimacao(ref, ({ gsap, ScrollTrigger }) => {…})` | GSAP no escopo do elemento: carrega depois do conteúdo, não roda com menos movimento, desfaz tudo ao sair |
| `carregarGsap()` | import dinâmico de GSAP + ScrollTrigger (~46 KB gzip) só quando há tempo ocioso depois do `load` |
| `useMovimentoReduzido()`, `usePonteiroFino()` | decidir se anima / se há hover de verdade |
| `CenaPresa` | pin + scrub (seção 5) |
| `FundoCinema animado` | grade andando com botão de pausa |
| Rolagem suave | Lenis, só desktop com mouse e sem menos movimento, carregado no ocioso (`<MotorDeMovimento rolagemSuave={false}>` desliga). Área com rolagem própria: `data-lenis-prevent` |
| Troca de página | View Transitions entre documentos (crossfade de 280 ms, CSS puro); a logo do cabeçalho é elemento compartilhado |

**Orçamento por página**: ≤ 350 KB comprimidos na carga inicial (hoje 162–230 KB, ver `npm run verificar`), **0 byte de vídeo antes do clique/hover**, LCP ≤ 2,5 s no 4G, Lighthouse desempenho ≥ 90 no celular. WebGL, partículas, cursor customizado e vídeo de fundo em autoplay ficam de fora.

## 9. SEO

- `metadadosDaRota(caminho)` / `metadadosDaPagina({...})` (`src/lib/seo.ts`): title (template "%s | German Tech"), description, **canonical na forma oficial**, Open Graph (imagem `/og/padrao.jpg` ou própria 1200×630), Twitter, robots (`indexar: false` → noindex).
- **Forma oficial do domínio**: `NEXT_PUBLIC_SITE_URL` no build (padrão `https://germantech.com.br`, sem www, que é o que o servidor faz hoje). Mudou a decisão? Mude a variável e o nginx juntos.
- JSON-LD (`src/lib/jsonld.ts` + `<JsonLd dados={…}>`):
  - `organizacao()` — todas as páginas (o layout já põe);
  - `siteWeb()` — home; `negocioLocal()` — Sobre e Contato (sede em Toledo/PR);
  - `aplicativo({ descricao, caminho })` — home, soluções e (fase 2) funções; **sem preço e sem nota**;
  - `videoObjeto(video, caminho)` — toda página que mostra um vídeo (capítulos viram `Clip`);
  - `perguntasFrequentes(lista)` — **só** onde as perguntas estão visíveis;
  - `trilha(itens)` — o `<Trilha>` já põe; `vaga(v)` — uma por vaga **aberta**.
- `sitemap.xml` e `robots.txt` saem no build (só páginas com `indexar: true` + vídeos publicados). `/_guia` e `/links` são noindex.
- 404 de verdade: `out/404.html` (o nginx precisa de `error_page 404 /404.html`).

## 10. Verificação (`npm run verificar`)

1. tokens e tipos (`tsc`);
2. build (export estático);
3. **peso da carga inicial** por página (`scripts/medir-peso.mjs`, falha acima de 350 KB);
4. **Playwright** contra o `out/` servido como o nginx (`scripts/servidor-estatico.mjs`), desktop 1440 e celular (Pixel 7):
   - `navegacao.spec.ts`: toda rota abre (200), um h1, título único ≤ 72 caracteres e sem "GermanTech/ECF", descrição, canonical, noindex onde deve, JSON-LD válido, cabeçalho e rodapé, **sem rolagem horizontal**, **sem erro no console**; 404 com status 404; sitemap/robots; **nenhum link interno quebrado** (nem âncora); **todo WhatsApp com origem** e nunca o celular pessoal;
   - `menu-celular.spec.ts`: botão "Menu" em todas as páginas, foco preso, Esc fecha e devolve o foco, link navega;
   - `teclado.spec.ts`: "Pular para o conteúdo", foco visível, menu suspenso (Enter/Tab/Esc), abas do mapa (setas/Home/End), vídeo sem nenhum pedido ao YouTube antes do clique e liga no Enter, capítulo com `start=`;
   - `acessibilidade.spec.ts`: **axe WCAG 2.1 A/AA em todas as rotas**, desktop e celular; falha em violação séria/crítica;
   - `prints.spec.ts`: prints de página inteira em **1440, 1024, 768 e 390 px** em `prints/` (ou `PASTA_PRINTS`), com checagem de sobra horizontal;
5. **Lighthouse CI** (`lighthouserc.json`): celular com **estrangulamento real** (`throttlingMethod: devtools`: 4G lento + CPU 4×), `/`, `/_guia`, `/demonstracao` e uma solução; desempenho ≥ 0,9, acessibilidade ≥ 0,95, boas práticas ≥ 0,9, SEO ≥ 0,9 e LCP ≤ 2,5 s (no guia, que é noindex e interno, SEO e LCP não travam), CLS ≤ 0,1.
   Por que não o `simulate` (padrão do PageSpeed): servido da própria máquina, o JS inteiro roda antes da primeira pintura e a simulação passa a contar o JS como dependência do LCP (dava 2,6 s com LCP real de ~0,13 s sem estrangulamento). O `devtools` mede o carregamento de verdade no 4G lento. Depois de publicado, confira também no PageSpeed Insights.

## 11. Publicação

- `scripts/publicar.sh` (**preparado, nunca executado**): só commit limpo da `main`, roda o `verificar`, **recusa página com `<Lacuna>`** e contato com `confirmar: true` (a menos de `--aceitar-pendencias`), envia `out/` para `versoes/<data>_<commit>/` no servidor e troca o link `atual` de forma atômica; `--voltar` aponta `atual` para a versão anterior; `--ensaio` só mostra os comandos.
- `deploy/nginx-exemplo.conf`: `root …/atual`, `try_files $uri $uri.html $uri/ =404`, `error_page 404 /404.html`, http e www → forma oficial, cache longo em `/_next/static/`, HTML sem cache, 301 das URLs antigas (`/planos.html`, `/nossa-historia.html`, `/faq.html`, `/trabalhe-conosco.html`, `/contatos`).

## 12. Decisões técnicas (e por quê)

- **Export estático** (`output: "export"`, `trailingSlash: false`): o servidor é nginx de arquivos; sem Node em produção. Nada de API route, middleware, `headers()`/`rewrites()`, ISR. Rota dinâmica exige `generateStaticParams`.
- **Navegação com `<a>` comum** (não `next/link`): cada página nasce limpa (sem ScrollTrigger vazando entre páginas), sem prefetch de dezenas de payloads; a troca fica suave pelas View Transitions do CSS.
- **Fontes próprias com nome versionado** em vez de `next/font`: no export o `next/font` não gerou o preload da fonte (manifesto vazio). As métricas de fallback que ele calculava foram copiadas para `fontes.css`.
- **Logo por sprite** (`<use href>`) em vez de 33 KB de path em cada página (que o React ainda repetiria no payload): o desenho oficial é baixado uma vez. A versão em partes (`LogoInline`) existe só para o hero.
- **Um motor de cena (GSAP)** + CSS para o micro. Saíram `framer-motion`, `react-countup`, `react-intersection-observer` e `@fortawesome/*` (só o visual antigo usava). Rive, Lottie, Remotion Player e Embla nunca entraram nesta branch (estavam só no `package.json` não commitado da `redesign`, sem uso; as 4 composições órfãs de `src/remotion` também ficaram lá). Lenis ficou (plano), carregado no ocioso e só no desktop.
- **Tailwind 4 com a paleta padrão desligada**: só existem utilitários com as cores da marca; impossível escrever `bg-pink-500`.
- **CSS em arquivo, não embutido**: testei `experimental.inlineCss`; não mudou o LCP e custaria ~10 KB a mais em cada HTML (sem cache entre páginas).
- **Cabeçalho é componente cliente** (usa `usePathname` para marcar a página atual no HTML gerado).
- **Removido do `public/`**: `planos.html`, `nossa-historia.html`, `styles.css` (72 KB), `main.js` (EmailJS com chaves de exemplo), imagens duplicadas e sem uso, favicon de 355 KB. Fotos da equipe e prints de depoimentos foram para `acervo/` (fora do site; otimizar antes de usar).

## 13. O que fica para os agentes de página

- **Home**: cada seção do plano (hero de cinema com `LogoInline` e voo da logo, faixa de prova, portas com efeito, mapa completo, dor → solução com `CenaPresa`, canais, o dia da loja, gente de verdade, galeria, configurador, clientes). Manchete = decisão 1.
- **Páginas de solução, demonstração, planos, integrações, suporte, área do cliente, sobre, trabalhe conosco, privacidade**: trocar as `<Lacuna>` (cada uma diz o que vai nela).
- **Formulário de demonstração**: o site é estático; a recomendação é montar a mensagem e abrir o WhatsApp do comercial (`linkComercial` com as respostas). Nunca mostrar "enviado" sem enviar.
- **Mídia**: capas AVIF, prévias e telas (seção 7.2); transcrições dos vídeos a partir dos roteiros.
- **Pendências do Raul** que travam texto: decisões 1 a 9 do plano; contatos com `confirmar: true`; razão social e CNPJ (política de privacidade); e-mail do RH.
