# Publicação em produção

## 03/12/2026: troca do site anterior pelo site novo
- **Versão:** `2026-12-03_1546_7ae6b18`, commit `7ae6b18` da branch `site-2027`. O nome da pasta usa a hora UTC.
- **Servidor:** `rpagent-vps` (145.223.26.103). É o mesmo servidor do RP Agent, do catálogo, do cardápio e das APIs mobile.
- **Arquivos:**
  - cada versão fica em `/var/www/germantech/versoes/<data_hora_commit>/`;
  - o nginx serve o link `/var/www/germantech/atual`.
- **nginx:**
  - `/etc/nginx/sites-available/germantech-site`, que é igual a `deploy/nginx-producao.conf`;
  - `/etc/nginx/snippets/gt-seguranca.conf`, que é igual a `deploy/gt-seguranca.conf`.
- **Site anterior:** continua intacto em `/var/www/germantech.com.br`. As `/images` e `/assets` antigas ainda são servidas de lá.
- **Backup da configuração anterior:** `/root/backup-site-20261203/germantech-site.nginx`.
- **Conferência:** `BASE=https://germantech.com.br bash deploy/conferir-producao.sh` (precisa de `MSYS_NO_PATHCONV=1` no Git Bash). O resultado foi:
  - as 30 páginas do sitemap responderam 200;
  - os 301 antigos foram certos, todos num salto só e mantendo o `?utm`;
  - `/_guia` e um endereço inexistente deram 404;
  - www e http foram para `https://germantech.com.br`;
  - os cabeçalhos de segurança estão presentes;
  - os outros 14 sites do servidor responderam sem 5xx.

## Como voltar
- **Para o site ANTERIOR:**
  ```
  ssh rpagent-vps 'cp /root/backup-site-20261203/germantech-site.nginx /etc/nginx/sites-available/germantech-site && rm -f /etc/nginx/snippets/gt-seguranca.conf && nginx -t && systemctl reload nginx'
  ```
- **Para a VERSÃO anterior do site novo:**
  ```
  ssh rpagent-vps 'ln -sfn <pasta da versão> /var/www/germantech/atual.novo && mv -Tf /var/www/germantech/atual.novo /var/www/germantech/atual'
  ```

## Próximas publicações
O `scripts/publicar.sh` usa `rsync`, que não existe nesta máquina (o servidor tem). Por isso a versão de 03/12 foi enviada com `tar` pelo SSH, seguindo os mesmos passos do script:
1. backup;
2. pasta nova da versão;
3. `versao.txt`;
4. troca do link `atual`.

O `_guia` fica de fora do envio.
