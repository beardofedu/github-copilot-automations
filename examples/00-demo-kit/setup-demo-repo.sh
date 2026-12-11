#!/usr/bin/env bash
# Creates a PRIVATE demo repository from the factory-floor sample app, adds the
# factory-inspection dynamic workflow, creates the labels the demos use, and creates
# the "Bug Intake Line" automations (disabled) with create-automations.sh.
# Usage: ./setup-demo-repo.sh OWNER/REPO        (DRY_RUN=1 prints commands only)
set -euo pipefail

REPO="${1:?usage: setup-demo-repo.sh OWNER/REPO}"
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
if ! DRY_RUN="$DRY_RUN" "$HERE/create-automations.sh" "$REPO"; then
  echo "Could not create the automations. Turn on Copilot cloud agent and automations for" >&2
  echo "$REPO, then run: ./create-automations.sh $REPO" >&2
fi

echo
echo "Demo floor ready: https://github.com/$REPO"
echo "Next: set AI credit limits and enable the automations, then run ./seed-issues.sh $REPO"
