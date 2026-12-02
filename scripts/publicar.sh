#!/usr/bin/env bash
# =============================================================================
# Publica o site (export estático) com HISTÓRICO e VOLTA RÁPIDA.
#
#   servidor:/var/www/germantech/
#     versoes/2027-01-15_1030_ab12cd3/   ← cada publicação numa pasta própria
#     versoes/2027-01-20_0915_ef45ab6/
#     atual -> versoes/2027-01-20_0915_ef45ab6   ← o nginx serve "atual"
#
# Voltar = apontar "atual" para a versão anterior (./scripts/publicar.sh --voltar).
#
# NÃO FOI EXECUTADO. Antes da primeira vez: combinar com o Raul o servidor, o
# usuário SSH e o root do nginx (deploy/nginx-exemplo.conf), e fazer um ensaio
# com --ensaio.
#
# Uso:
#   DESTINO=usuario@servidor:/var/www/germantech ./scripts/publicar.sh [--ensaio]
#   DESTINO=usuario@servidor:/var/www/germantech ./scripts/publicar.sh --voltar
#
# Regras que o script garante:
#   - só publica commit LIMPO (sem alteração pendente) e da branch esperada;
#   - roda o build e o `npm run verificar` (Playwright, axe, Lighthouse ≥ 90);
#   - recusa página com <Lacuna> (data-lacuna) — esqueleto não vai ao ar;
#   - recusa contato marcado "confirmar": true sem o --aceitar-pendencias;
#   - mantém as 10 últimas versões no servidor.
# =============================================================================
set -euo pipefail

DESTINO="${DESTINO:-}"
BRANCH_ESPERADA="${BRANCH_ESPERADA:-main}"
MANTER="${MANTER:-10}"
ENSAIO=0
VOLTAR=0
ACEITAR_PENDENCIAS=0
for a in "$@"; do
  case "$a" in
    --ensaio) ENSAIO=1 ;;
    --voltar) VOLTAR=1 ;;
    --aceitar-pendencias) ACEITAR_PENDENCIAS=1 ;;
    *) echo "opção desconhecida: $a" >&2; exit 2 ;;
  esac
done

if [[ -z "$DESTINO" ]]; then
  echo "defina DESTINO=usuario@servidor:/var/www/germantech" >&2
  exit 2
fi
HOST="${DESTINO%%:*}"
BASE="${DESTINO#*:}"
executar() { if [[ $ENSAIO -eq 1 ]]; then echo "[ensaio] $*"; else "$@"; fi; }

# ---------- voltar para a versão anterior ----------
if [[ $VOLTAR -eq 1 ]]; then
  ANTERIOR=$(ssh "$HOST" "ls -1d '$BASE'/versoes/*/ | sort | tail -n 2 | head -n 1")
  echo "voltando para: $ANTERIOR"
  executar ssh "$HOST" "ln -sfn '${ANTERIOR%/}' '$BASE/atual.novo' && mv -Tf '$BASE/atual.novo' '$BASE/atual'"
  exit 0
fi

# ---------- conferências locais ----------
cd "$(dirname "$0")/.."
BRANCH=$(git rev-parse --abbrev-ref HEAD)
if [[ "$BRANCH" != "$BRANCH_ESPERADA" ]]; then
  echo "está na branch '$BRANCH'; publique da '$BRANCH_ESPERADA' (ou BRANCH_ESPERADA=...)" >&2
  exit 1
fi
if [[ -n "$(git status --porcelain)" ]]; then
  echo "há alterações não commitadas: publique só commit limpo" >&2
  exit 1
fi

if [[ $ACEITAR_PENDENCIAS -eq 0 ]] && grep -q '"confirmar": true' src/dados/contatos.json; then
  echo "src/dados/contatos.json ainda tem campos com \"confirmar\": true (decisão 8)." >&2
  echo "Confirme com o Raul ou rode com --aceitar-pendencias." >&2
  exit 1
fi

npm run verificar

if grep -rl 'data-lacuna' out --include='*.html' >/dev/null 2>&1; then
  echo "estas páginas ainda têm <Lacuna> (esqueleto):" >&2
  grep -rl 'data-lacuna' out --include='*.html' >&2
  exit 1
fi

# ---------- envio ----------
VERSAO="$(date +%Y-%m-%d_%H%M)_$(git rev-parse --short HEAD)"
PASTA="$BASE/versoes/$VERSAO"
echo "publicando $VERSAO em $HOST:$PASTA"

executar ssh "$HOST" "mkdir -p '$PASTA'"
# usa a versão atual como base do rsync (envia só o que mudou)
executar rsync -az --delete --link-dest="$BASE/atual/" out/ "$HOST:$PASTA/"
executar ssh "$HOST" "echo '$VERSAO' > '$PASTA/versao.txt'"
# troca atômica do link "atual"
executar ssh "$HOST" "ln -sfn '$PASTA' '$BASE/atual.novo' && mv -Tf '$BASE/atual.novo' '$BASE/atual'"
# limpa versões antigas
executar ssh "$HOST" "ls -1d '$BASE'/versoes/*/ | sort | head -n -$MANTER | xargs -r rm -rf"

echo "publicado: $VERSAO. Para voltar: DESTINO=$DESTINO ./scripts/publicar.sh --voltar"
