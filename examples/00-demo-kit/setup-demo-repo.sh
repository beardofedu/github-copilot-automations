#!/usr/bin/env bash
# Creates a PRIVATE demo repository from the factory-floor sample app, adds the
# factory-inspection dynamic workflow, creates the labels the demos use, and creates
# the "Bug Intake Line" automations with create-automations.sh.
#
# Usage: ./setup-demo-repo.sh OWNER/REPO [--enable] [--seed]
#   (no flags)  automations are created DISABLED and no issues are opened
#   --enable    enable the automations (spends AI credits when they run)
#   --seed      enable the automations, then open the demo issues (implies --enable)
#   DRY_RUN=1   print the commands only
set -euo pipefail

REPO="${1:?usage: setup-demo-repo.sh OWNER/REPO [--enable] [--seed]}"
shift
ENABLE=0
SEED=0
for arg in "$@"; do
  case "$arg" in
    --enable) ENABLE=1 ;;
    --seed) ENABLE=1; SEED=1 ;;
    *) echo "Unknown option: $arg" >&2; exit 2 ;;
  esac
done
DRY_RUN="${DRY_RUN:-0}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
EXTENSION="$HERE/../06-mega-factory/dynamic-workflow/extension"

run() { if [ "$DRY_RUN" = "1" ]; then echo "+ $*"; else "$@"; fi; }

WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
cp -R "$HERE/factory-floor/." "$WORK/"
mkdir -p "$WORK/.github/extensions/factory-inspection"
cp "$EXTENSION/extension.mjs" "$EXTENSION/workflow.mjs" "$WORK/.github/extensions/factory-inspection/"
find "$WORK" -name "__pycache__" -type d -prune -exec rm -rf {} +
# Point the README's commands and links at this repo.
REPO="$REPO" python3 - "$WORK/README.md" <<'PY'
import os, sys
path = sys.argv[1]
text = open(path).read().replace("your-org/copilot-factory-demo", os.environ["REPO"])
open(path, "w").write(text)
PY

git -C "$WORK" init -q -b main
git -C "$WORK" add .
git -C "$WORK" -c user.name="${GIT_AUTHOR_NAME:-Copilot Factory}" -c user.email="${GIT_AUTHOR_EMAIL:-factory@example.com}" \
  commit -q -m "Seed Copilot Factory demo"

run gh repo create "$REPO" --private --source "$WORK" --push \
  --description "Copilot Factory demo floor (sample app for GitHub Copilot app demos)"

while IFS='|' read -r name color description; do
  run gh label create "$name" --repo "$REPO" --color "$color" --description "$description" --force
done <<'LABELS'
area:conveyor|f9a03f|Belts and splitters
area:machines|a46bff|Assemblers, smelters, miners, power
area:legacy|6e7781|Old code in factory/legacy
bug|d73a4a|Something is broken
enhancement|a2eeef|New capability
needs-info|fbca04|Missing reproduction steps or acceptance criteria
reproduced|0e8a16|Copilot reproduced the bug
LABELS

echo
automations_ready=1
if ! DRY_RUN="$DRY_RUN" ENABLED="$ENABLE" "$HERE/create-automations.sh" "$REPO"; then
  automations_ready=0
  echo "Could not create the automations. Turn on Copilot cloud agent and automations for" >&2
  echo "$REPO, then run: ./create-automations.sh $REPO" >&2
fi

if [ "$ENABLE" = "1" ] && [ "$automations_ready" = "1" ]; then
  # create-automations.sh skips automations that already exist, so enable them explicitly.
  DRY_RUN="$DRY_RUN" "$HERE/enable-automations.sh" "$REPO"
fi

if [ "$SEED" = "1" ]; then
  if [ "$automations_ready" = "1" ]; then
    echo
    DRY_RUN="$DRY_RUN" "$HERE/seed-issues.sh" "$REPO"
  else
    echo "Skipped opening issues because the automations aren't ready." >&2
  fi
fi

echo
echo "Demo floor ready: https://github.com/$REPO"
if [ "$SEED" = "1" ]; then
  echo "Next: watch the automation runs, then follow the README in the demo repo."
elif [ "$ENABLE" = "1" ]; then
  echo "Next: ./seed-issues.sh $REPO"
else
  echo "Next: optionally set AI credit limits in the Automations view, then run"
  echo "  ./enable-automations.sh $REPO && ./seed-issues.sh $REPO"
fi
