# Correções urgentes do site atual — publicação e nginx

Branch `hotfix-urgencias` (a partir do commit `76e422b`, que é o que está no ar desde 20/02/2026).
Levantamento do servidor feito em 02/12/2026, **só leitura** (nada foi alterado, recarregado ou copiado).

## O que existe hoje no servidor (`rpagent-vps`, 145.223.26.103)

O servidor é compartilhado: além do site, roda o RP Agent, catálogo, cardápio e as APIs do app.
**Qualquer erro no nginx derruba todos esses sistemas juntos** — por isso o roteiro abaixo sempre testa antes de recarregar.

| Item | Valor |
|---|---|
| nginx | 1.18.0 (Ubuntu) |
| Arquivo do site | `/etc/nginx/sites-available/germantech-site` (link em `sites-enabled/`) |
| Pasta servida | `/var/www/germantech.com.br` (dono `www-data`, 90 arquivos, 11 MB, todos de 20/02/2026 12:02) |
| Certificado | `/etc/letsencrypt/live/germantech.com.br/` — cobre `germantech.com.br` e `www.germantech.com.br`, vence em 17/01/2027, renovação automática pelo `certbot.timer` com o plugin `nginx` |
| DNS | `germantech.com.br` e `www` → 145.223.26.103 (só IPv4, sem AAAA). DNS na Cloudflare (`lloyd`/`vida.ns.cloudflare.com`) |
| gzip | ligado no `http {}` para css, js, json, xml e texto. **Fora: svg** |
| Também no servidor | `/root/germantech-site` (não aberto; parece uma cópia do projeto) |

Configuração atual do site (resumo do que está no arquivo):

- `listen 80` só para **www** → 301 para `https://germantech.com.br`.
- `443` do **www** → 301 para `https://germantech.com.br`.
- `443` do **germantech.com.br** → `root /var/www/germantech.com.br`, `try_files $uri $uri/ /index.html;`
  (é por isso que **qualquer endereço devolve a home com 200**: `/faq`, `/trabalhe-conosco`, `/robots.txt`, `/qualquer-coisa`).
- Arquivos `ico|css|js|gif|jpg|png|woff|ttf|svg|map` com `expires max` (**10 anos**, inclusive `styles.css`, `main.js` e as imagens, que não têm hash no nome).
- `/pedidos…` e `/chamados…` → 301 para `https://gtsistemas.com.br/…` (**precisa continuar**).
- **Não existe** bloco da porta 80 para `germantech.com.br` (sem www): o pedido cai no `default_server` (`/var/www/html`) e mostra **"Welcome to nginx!"**.

---

## Parte 1 — Publicar os arquivos novos (não mexe no nginx)

Funciona com o nginx de hoje. Todos os links do site já apontam para os arquivos que existem
(`/faq.html`, `/trabalhe-conosco.html`), e `/links` abre porque a pasta `links/` tem `index.html`.

Na máquina do Raul (Git Bash):

```bash
# (no Git Bash use /c/...: com "C:/..." o tar e o scp acham que "C" é o nome de uma máquina)
cd /c/Users/Raul/Documents/Git/site-hotfix
tar -czf /c/temp/site-2027/urgencias/site-20261202.tar.gz -C out .   # o pacote já foi gerado; só refazer se rebuildar
scp /c/temp/site-2027/urgencias/site-20261202.tar.gz rpagent-vps:/root/
```

No servidor (`ssh rpagent-vps`):

```bash
set -e
D=20261202
# 1) backup completo do que está no ar (fica ao lado, não é servido por nenhum bloco do nginx)
cp -a /var/www/germantech.com.br /var/www/germantech.com.br.bak-$D
# 2) versão nova montada numa pasta ao lado
mkdir /var/www/germantech.com.br.novo
tar -xzf /root/site-$D.tar.gz -C /var/www/germantech.com.br.novo
chown -R www-data:www-data /var/www/germantech.com.br.novo
find /var/www/germantech.com.br.novo -type d -exec chmod 755 {} +
find /var/www/germantech.com.br.novo -type f -exec chmod 644 {} +
ls /var/www/germantech.com.br.novo   # tem que ter index.html, faq.html, links/, robots.txt, sitemap.xml, 404.html, _next/
# 3) troca (duas renomeações, fração de segundo; não precisa recarregar o nginx)
mv /var/www/germantech.com.br /var/www/germantech.com.br.antigo-$D
mv /var/www/germantech.com.br.novo /var/www/germantech.com.br
```

Conferir (de qualquer máquina):

```bash
curl -s https://germantech.com.br/ | grep -o '<title>[^<]*'          # German Tech Sistemas | Gestão completa…
curl -s https://germantech.com.br/links | grep -o '<title>[^<]*'     # German Tech Sistemas | Links
curl -s https://germantech.com.br/robots.txt                          # User-agent: * …
curl -s https://germantech.com.br/faq.html | grep -o '<title>[^<]*'  # Perguntas Frequentes | …
```

**Voltar** (se algo der errado):

```bash
mv /var/www/germantech.com.br /var/www/germantech.com.br.falhou-20261202
mv /var/www/germantech.com.br.antigo-20261202 /var/www/germantech.com.br
```

`.bak-20261202` é a cópia de segurança feita antes de tudo; `.antigo-20261202` é a própria pasta que estava no ar
(as duas são iguais). Depois de alguns dias com o site novo funcionando, as duas podem ser apagadas.

Observação sobre cache: hoje `styles.css`, `main.js` e as imagens vão com cache de 10 anos. Quem já visitou o site
continua com a cópia antiga desses arquivos. Isso não quebra nada nesta publicação: o `styles.css` e as imagens não mudaram,
e o `main.js` antigo funciona com o HTML novo (ele só procura o formulário, que não existe mais, e ignora).

---

## Parte 2 — Configuração proposta do nginx (só para `germantech.com.br` e `www`)

O que muda:

1. `http://germantech.com.br` e `http://www…` → **301 para `https://germantech.com.br`** (acaba o "Welcome to nginx!").
2. Forma oficial única: **`https://germantech.com.br`** (sem www), que é a que o servidor já usa e o certificado cobre. O `www` continua redirecionando.
3. **404 de verdade** para endereço que não existe (página `404.html` em português, que já vem no export),
   sem quebrar as páginas: `/faq` abre `faq.html`, `/trabalhe-conosco` abre `trabalhe-conosco.html`,
   `/planos` e `/nossa-historia` também; `/links` abre `links/index.html`. Os endereços com `.html` continuam valendo.
4. **Cache curto no HTML** (`no-cache`: o navegador guarda, mas pergunta ao servidor a cada visita e recebe 304 se nada mudou)
   e também nos `.txt` do Next, no `robots.txt` e no `sitemap.xml`.
   **Cache longo (1 ano, imutável) só em `/_next/static/`**, que tem hash no nome.
   Imagens, `styles.css`, `main.js` e fontes (sem hash) passam de 10 anos para **1 hora** e depois revalidam.
5. **gzip** também para **svg**, manifest e ícones (js, css, json e xml já tinham). Obs.: `gzip_types` dentro do `server` substitui
   a lista do `http {}`, por isso a lista abaixo repete as de lá.
6. `/pedidos` e `/chamados` continuam indo para `gtsistemas.com.br` (agora antes da regra de arquivos, então valem para qualquer caminho).
7. `/contatos` (endereço que ainda aparece no Google e hoje abre a home) → 301 para o bloco de contato da home.

Conteúdo **completo** proposto para `/etc/nginx/sites-available/germantech-site`:

```nginx
# Site institucional germantech.com.br (export estático do Next em /var/www/germantech.com.br)
# Forma oficial: https://germantech.com.br (sem www). O certificado cobre os dois nomes.

# 1) http:// com ou sem www -> https://germantech.com.br
#    O return fica DENTRO do location: o desafio do certbot (location exata que ele insere
#    na renovação) continua passando na porta 80.
server {
    listen 80;
    listen [::]:80;
    server_name germantech.com.br www.germantech.com.br;

    location / {
        return 301 https://germantech.com.br$request_uri;
    }
}

# 2) https://www -> https://germantech.com.br (igual ao de hoje)
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name www.germantech.com.br;

    ssl_certificate /etc/letsencrypt/live/germantech.com.br/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/germantech.com.br/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;

    return 301 https://germantech.com.br$request_uri;
}

# 3) O site
server {
    listen 443 ssl http2; # managed by Certbot
    listen [::]:443 ssl http2;
    server_name germantech.com.br;

    ssl_certificate /etc/letsencrypt/live/germantech.com.br/fullchain.pem; # managed by Certbot
    ssl_certificate_key /etc/letsencrypt/live/germantech.com.br/privkey.pem; # managed by Certbot
    include /etc/letsencrypt/options-ssl-nginx.conf; # managed by Certbot
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem; # managed by Certbot

    root /var/www/germantech.com.br;
    index index.html;

    # gzip já está ligado no http {}; aqui a lista completa (substitui a de lá) + svg, manifest e ícone
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/json
               application/xml application/xml+rss application/manifest+json image/svg+xml image/x-icon;

    # endereço inexistente -> 404 de verdade, com a página 404.html do export
    error_page 404 /404.html;

    # redirecionamentos que já existem hoje (mantidos)
    location ~ ^/pedidos(/.*)?$ {
        return 301 https://gtsistemas.com.br/pedidos$1;
    }
    location ~ ^/chamados(/.*)?$ {
        return 301 https://gtsistemas.com.br/chamados$1;
    }

    # endereço antigo que ainda aparece no Google -> bloco de contato da home
    location = /contatos {
        return 301 https://germantech.com.br/#contact;
    }

    # arquivos do Next com hash no nome: cache longo e imutável
    location ^~ /_next/static/ {
        add_header Cache-Control "public, max-age=31536000, immutable";
        try_files $uri =404;
    }

    # imagens, styles.css, main.js, fontes (nome SEM hash): cache curto, depois revalida (304)
    location ~* \.(?:ico|css|js|gif|jpe?g|png|webp|avif|woff2?|eot|ttf|otf|svg|map)$ {
        add_header Cache-Control "public, max-age=3600";
        try_files $uri =404;
        log_not_found off;
    }

    # páginas, .txt do Next, robots.txt e sitemap.xml: sempre revalida
    #   /faq -> faq.html · /trabalhe-conosco -> trabalhe-conosco.html · /links -> links/index.html
    location / {
        add_header Cache-Control "no-cache" always;
        try_files $uri $uri.html $uri/ =404;
    }

    location = /404.html {
        internal;
        add_header Cache-Control "no-cache" always;
    }
}
```

Fica de fora de propósito (pode ser um segundo passo): HSTS e demais cabeçalhos de segurança, e `server_tokens off`.
Se ligar HSTS, **não** usar `includeSubDomains` enquanto `old.germantech.com.br` e as APIs `api-*-mobile` não estiverem conferidas.
Uma pasta sem `index.html` (ex.: `/images`) responde 403, como já acontece hoje.

### Roteiro (no servidor, como root)

```bash
# 0) backup do arquivo atual (fora do sites-enabled, para o nginx nunca carregar a cópia)
mkdir -p /root/backup-site-20261202
cp -a /etc/nginx/sites-available/germantech-site /root/backup-site-20261202/germantech-site.nginx

# 1) gravar o arquivo novo (colar o bloco acima entre as duas linhas EOF)
cat > /etc/nginx/sites-available/germantech-site <<'EOF'
...bloco acima...
EOF

# 2) testar ANTES de recarregar
nginx -t
#    -> se der erro: NÃO recarregar. Voltar o backup na hora (passo "Voltar"), senão o próximo reload
#       de qualquer pessoa ou da renovação do certbot derruba TODOS os sites do servidor (RP Agent junto).

# 3) só com "syntax is ok" e "test is successful": recarregar (graceful, não derruba conexões)
systemctl reload nginx

# 4) conferir (de qualquer máquina)
curl -sI http://germantech.com.br/          | grep -iE '^HTTP|^location'   # 301 -> https://germantech.com.br/
curl -sI http://www.germantech.com.br/faq   | grep -iE '^HTTP|^location'   # 301 -> https://germantech.com.br/faq
curl -sI https://www.germantech.com.br/     | grep -iE '^HTTP|^location'   # 301 -> https://germantech.com.br/
curl -sI https://germantech.com.br/faq      | grep -iE '^HTTP|^cache'      # 200, no-cache
curl -sI https://germantech.com.br/links    | grep -iE '^HTTP'             # 200
curl -sI https://germantech.com.br/nao-existe | grep -iE '^HTTP'           # 404
curl -sI https://germantech.com.br/pedidos/1 | grep -iE '^HTTP|^location'  # 301 -> gtsistemas.com.br/pedidos/1
curl -sI https://germantech.com.br/contatos | grep -iE '^HTTP|^location'   # 301 -> https://germantech.com.br/#contact
curl -sI https://germantech.com.br/images/logo.png | grep -iE '^cache'     # max-age=3600
curl -s https://germantech.com.br/ | grep -o '/_next/static/[^"]*\.js' | head -1 \
  | xargs -I{} curl -sI https://germantech.com.br{} | grep -iE '^cache'    # max-age=31536000, immutable
curl -sI -H 'Accept-Encoding: gzip' https://germantech.com.br/links | grep -i '^content-encoding'  # gzip

# 5) conferir que a renovação do certificado continua passando (a próxima automática é por volta de 18/12)
certbot renew --dry-run --cert-name germantech.com.br
#    (o dry-run recarrega o nginx duas vezes, de forma graceful; fazer fora do horário de pico)
```

**Voltar** (a qualquer momento):

```bash
cp -a /root/backup-site-20261202/germantech-site.nginx /etc/nginx/sites-available/germantech-site
nginx -t && systemctl reload nginx
```

A ordem entre a Parte 1 e a Parte 2 não importa; recomendo publicar os arquivos primeiro (Parte 1), conferir, e só depois o nginx.
Depois das duas, vale enviar o `https://germantech.com.br/sitemap.xml` no Google Search Console, se a German Tech tiver a conta.

---

## Nota — `old.germantech.com.br` (outro provedor)

- Aponta para **82.180.153.86** e **2a02:4780:13:915:0:2310:d1e6:1180** — é **Hostinger** (o servidor responde
  `platform: hostinger`, `panel: hpanel`, LiteSpeed). Não está no `rpagent-vps`.
- O site antigo (2023) continua no ar e **aparece no Google** (`/emissor`), com o telefone antigo (45) 3056-9029
  e um formulário "Solicite o contato de um consultor" que ninguém sabe se ainda chega a alguém.
- **O que precisa ser feito:** redirecionar tudo com **301** para o site atual, para o Google trocar os resultados antigos pelos novos
  (apagar o site sem redirecionar faz os links do Google darem erro). Duas formas, qualquer uma resolve:
  1. **Pela Hostinger (hPanel)** — no `public_html` do subdomínio `old`, um `.htaccess` assim
     (o LiteSpeed entende as regras do Apache):
     ```apache
     RewriteEngine On
     RewriteRule ^nossa-historia/?$ https://germantech.com.br/nossa-historia.html [R=301,L]
     RewriteRule ^contatos/?$ https://germantech.com.br/#contact [R=301,NE,L]
     RewriteRule ^ https://germantech.com.br/ [R=301,L]
     ```
  2. **Pela Cloudflare** (onde está o DNS de `germantech.com.br`) — ligar o proxy (nuvem laranja) no registro `old`
     e criar uma regra de redirecionamento (Rules → Redirect Rules): `old.germantech.com.br/*` → `https://germantech.com.br/`, 301.
     Vantagem: continua valendo mesmo se o plano da Hostinger for cancelado.
- **Perguntas para o Raul:** quem tem acesso à conta da **Hostinger** onde está o `old.germantech.com.br` (e se o plano ainda é pago)?
  E à **Cloudflare** do domínio `germantech.com.br`?
