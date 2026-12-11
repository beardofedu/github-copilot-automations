#!/usr/bin/env bash
# Enables (or disables) the three "Bug Intake Line" automations in a demo repository.
# Run it after setting any AI credit limits, and before ./seed-issues.sh.
# Usage: ./enable-automations.sh OWNER/REPO [--disable]   (DRY_RUN=1 prints only)
set -euo pipefail

REPO="${1:?usage: enable-automations.sh OWNER/REPO [--disable]}"
DRY_RUN="${DRY_RUN:-0}"
GROUP_NAME="Bug Intake Line"
API=(gh api -H "Accept: application/vnd.github+json" -H "X-GitHub-Api-Version: 2026-03-10")
BASE="/agents/repos/$REPO"

if [ "$#" -gt 2 ]; then
  echo "usage: enable-automations.sh OWNER/REPO [--disable]" >&2
  exit 2
fi
case "${2:-}" in
  "") enabled=true ;;
  --disable) enabled=false ;;
  *) echo "Unknown option: $2" >&2; exit 2 ;;
esac

if [ "$DRY_RUN" = "1" ]; then
  echo "+ PATCH $BASE/automations/{id}  {\"enabled\": $enabled}  (each automation in \"$GROUP_NAME\")"
  exit 0
fi

group_id="$("${API[@]}" "$BASE/automation-tags?per_page=100" \
  --jq ".tags[] | select(.name == \"$GROUP_NAME\") | .id" | head -n1)"
if [ -z "$group_id" ]; then
  echo "No \"$GROUP_NAME\" group in $REPO. Run ./create-automations.sh $REPO first." >&2
  exit 1
fi

count=0
while IFS=$'\t' read -r id name; do
  [ -z "$id" ] && continue
  "${API[@]}" -X PATCH "$BASE/automations/$id" -F enabled="$enabled" --silent
  echo "$([ "$enabled" = true ] && echo Enabled || echo Disabled) \"$name\""
  count=$((count + 1))
done < <("${API[@]}" "$BASE/automations?per_page=100&tag_id=$group_id" --jq '.automations[] | "\(.id)\t\(.name)"')

if [ "$count" -eq 0 ]; then
  echo "The \"$GROUP_NAME\" group has no automations. Run ./create-automations.sh $REPO first." >&2
  exit 1
fi
