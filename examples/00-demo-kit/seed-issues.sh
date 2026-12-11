#!/usr/bin/env bash
# Opens the demo issues in seed-issues/*.md. The first line of each file is the title.
# Run AFTER creating issue-triggered automations so the triggers fire.
# Usage: ./seed-issues.sh OWNER/REPO        (DRY_RUN=1 prints commands only)
set -euo pipefail

REPO="${1:?usage: seed-issues.sh OWNER/REPO}"
DRY_RUN="${DRY_RUN:-0}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

for file in "$HERE"/seed-issues/[0-9]*.md; do
  title="$(head -n 1 "$file" | sed 's/^# //')"
  body="$(tail -n +3 "$file")"
  if [ "$DRY_RUN" = "1" ]; then
    echo "+ gh issue create --repo $REPO --title \"$title\""
  else
    gh issue create --repo "$REPO" --title "$title" --body "$body"
  fi
done
