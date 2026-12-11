#!/usr/bin/env bash
# Opens the demo issues in seed-issues/*.md. The first line of each file is the title.
# The Bug Intake Line automations must exist and be enabled first, or the issue
# triggers won't fire. This script checks that and stops if they aren't ready.
# Usage: ./seed-issues.sh OWNER/REPO   (DRY_RUN=1 prints only, SKIP_CHECK=1 skips the check)
set -euo pipefail

REPO="${1:?usage: seed-issues.sh OWNER/REPO}"
DRY_RUN="${DRY_RUN:-0}"
SKIP_CHECK="${SKIP_CHECK:-0}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
API=(gh api -H "Accept: application/vnd.github+json" -H "X-GitHub-Api-Version: 2026-03-10")

if [ "$DRY_RUN" != "1" ] && [ "$SKIP_CHECK" != "1" ]; then
  expected=$(ls "$HERE"/automations/*.json | wc -l | tr -d ' ')
  ready="$("${API[@]}" "/agents/repos/$REPO/automations?per_page=100" \
    --jq '[.automations[] | select(.name == "Intake Inspector" or .name == "Bug Reproducer" or .name == "Line Supervisor") | select(.enabled)] | length')"
  if [ "$ready" -lt "$expected" ]; then
    echo "Only $ready of $expected Bug Intake Line automations are enabled in $REPO." >&2
    echo "Run ./create-automations.sh $REPO and ./enable-automations.sh $REPO first" >&2
    echo "(or SKIP_CHECK=1 to open the issues anyway)." >&2
    exit 1
  fi
  echo "All $expected automations are enabled. Opening issues..."
fi

for file in "$HERE"/seed-issues/[0-9]*.md; do
  title="$(head -n 1 "$file" | sed 's/^# //')"
  body="$(tail -n +3 "$file")"
  if [ "$DRY_RUN" = "1" ]; then
    echo "+ gh issue create --repo $REPO --title \"$title\""
  else
    gh issue create --repo "$REPO" --title "$title" --body "$body"
  fi
done

[ "$DRY_RUN" = "1" ] || echo "Watch the runs: https://github.com/$REPO/agents/automations"
