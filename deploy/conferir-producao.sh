#!/usr/bin/env bash
# Confere a produção depois da troca do site (03/12/2026).
# uso: BASE=https://germantech.com.br bash conferir.sh
BASE="${BASE:-https://germantech.com.br}"
falhas=0
checar() { # origem esperado
  local origem="$1" esperado="$2" linha cod dest ok
  linha=$(curl -s -o /dev/null -m 20 -w "%{http_code} %{redirect_url}" "$BASE$origem")
  cod=${linha%% *}; dest=${linha#* }
  if [[ "$esperado" =~ ^[0-9]{3}$ ]]; then [[ "$cod" == "$esperado" ]] && ok=OK || ok=FALHA
  elif [[ "$esperado" == http* ]]; then [[ "$cod" == "301" && "$dest" == "$esperado" ]] && ok=OK || ok=FALHA
  else [[ "$cod" == "301" && "$dest" == "$BASE$esperado" ]] && ok=OK || ok=FALHA; fi
  [[ $ok == FALHA ]] && falhas=$((falhas+1))
  echo "$ok  $origem -> $cod $dest (esperado: $esperado)"
}
echo "== endereços antigos e regras"
while read -r o e; do [ -n "$o" ] && checar "$o" "$e"; done <<'MAPA'
/index.html /
/index /
/planos.html /planos
/nossa-historia.html /sobre
/nossa-historia /sobre
/faq.html /suporte-e-implantacao
/faq /suporte-e-implantacao
/trabalhe-conosco.html /trabalhe-conosco
/trabalhe-conosco.html?utm_source=instagram&utm_medium=bio /trabalhe-conosco?utm_source=instagram&utm_medium=bio
/contatos /contato
/links/ /links
/links/?utm_source=instagram /links?utm_source=instagram
/emissor /videos/emissor-de-notas
/light /planos
/manager /planos
/pro-vendas /planos
/comparativo /planos
/solucoes /
/videos/ /videos
/planos/ /planos
/sobre.html /sobre
/images/logo.png /marca/logo-germantech-clara.png
/images/favicon.png /apple-icon.png
/pedidos https://gtsistemas.com.br/pedidos
/chamados/123 https://gtsistemas.com.br/chamados/123
/_guia 404
/_guia.html /_guia
/qualquer-coisa-inexistente 404
/robots.txt 200
/sitemap.xml 200
/manifest.webmanifest 200
/favicon.ico 200
/icon.svg 200
/apple-icon.png 200
/links 200
/videos/upgrade-para-o-completo 200
MAPA
echo "== páginas do sitemap"
for u in $(curl -s -m 20 "$BASE/sitemap.xml" | grep -o "<loc>[^<]*</loc>" | sed -e 's#<loc>##' -e 's#</loc>##'); do
  caminho="${u#https://germantech.com.br}"; [ -z "$caminho" ] && caminho="/"
  checar "$caminho" 200
done
echo "== uma imagem antiga (servida da pasta anterior)"
img=$(ssh rpagent-vps "cd /var/www/germantech.com.br && ls images/team/* 2>/dev/null | head -1")
[ -n "$img" ] && checar "/$img" 200
echo "== www e http"
l=$(curl -s -o /dev/null -m 20 -w "%{http_code} %{redirect_url}" "https://www.germantech.com.br/planos"); echo "www: $l"
l=$(curl -s -o /dev/null -m 20 -w "%{http_code} %{redirect_url}" "http://germantech.com.br/planos"); echo "http: $l"
echo "== cabeçalhos da home"
curl -s -I -m 20 "$BASE/" | grep -i -E "^(cache-control|strict-transport|x-content-type|referrer-policy|content-type)"
echo "== falhas: $falhas"
