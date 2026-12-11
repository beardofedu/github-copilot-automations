#!/usr/bin/env bash
# Creates the "Bug Intake Line" automation group (Intake Inspector, Bug Reproducer,
# Line Supervisor) in a demo repository from the JSON files in ./automations.
# Automations are created DISABLED unless ENABLED=1, so nothing spends AI credits
# until you turn them on. Re-running skips automations and groups that already exist.
# Usage: ./create-automations.sh OWNER/REPO   (ENABLED=1 to enable, DRY_RUN=1 to print only)
set -euo pipefail

REPO="${1:?usage: create-automations.sh OWNER/REPO}"
ENABLED="${ENABLED:-0}"
DRY_RUN="${DRY_RUN:-0}"
GROUP_NAME="Bug Intake Line"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
API=(gh api -H "Accept: application/vnd.github+json" -H "X-GitHub-Api-Version: 2026-03-10")
BASE="/agents/repos/$REPO"

if [ "$ENABLED" = "1" ]; then enabled=true; else enabled=false; fi

if [ "$DRY_RUN" = "1" ]; then
  for f in "$HERE"/automations/*.json; do echo "+ POST $BASE/automations  ($(basename "$f"), enabled=$enabled)"; done
  echo "+ POST $BASE/automation-tags  (\"$GROUP_NAME\") and attach each automation"
  exit 0
fi

group_id="$("${API[@]}" "$BASE/automation-tags?per_page=100" \
  --jq ".tags[] | select(.name == \"$GROUP_NAME\") | .id" | head -n1)"
if [ -z "$group_id" ]; then
  group_id="$(python3 -c 'import json,sys,uuid; print(json.dumps({"name": sys.argv[1], "description": "Intake, reproduction, and weekly review of new issues.", "idempotency_key": str(uuid.uuid4())}))' "$GROUP_NAME" \
    | "${API[@]}" -X POST "$BASE/automation-tags" --input - --jq .id)"
  echo "Created group \"$GROUP_NAME\" ($group_id)"
else
  echo "Using existing group \"$GROUP_NAME\" ($group_id)"
fi

created_disabled=0
existing="$("${API[@]}" "$BASE/automations?per_page=100" --jq '.automations[] | "\(.name)\t\(.id)"')"

for f in "$HERE"/automations/*.json; do
  name="$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1]))["name"])' "$f")"
  id="$(printf '%s\n' "$existing" | awk -F'\t' -v n="$name" '$1 == n {print $2; exit}')"
  if [ -n "$id" ]; then
    echo "Skipped \"$name\": already exists ($id)"
  else
    id="$(python3 -c 'import json,sys; d=json.load(open(sys.argv[1])); d["enabled"]=sys.argv[2]=="true"; print(json.dumps(d))' "$f" "$enabled" \
      | "${API[@]}" -X POST "$BASE/automations" --input - --jq .id)"
    echo "Created \"$name\" ($id, enabled=$enabled)"
    [ "$enabled" = false ] && created_disabled=$((created_disabled + 1))
  fi

  membership="$("${API[@]}" "$BASE/automations/$id?is_tag_membership_included=true" \
    --jq '"\(.tag_membership_version)\t\((.tag_ids // []) | join(","))"')"
  version="${membership%%$'\t'*}"
  tags="${membership#*$'\t'}"
  if [[ ",$tags," == *",$group_id,"* ]]; then
    echo "  already in \"$GROUP_NAME\""
  elif [ -n "$tags" ]; then
    echo "  WARNING: in another group ($tags); not moved" >&2
  else
    "${API[@]}" -X PUT "$BASE/automations/$id/tags/$group_id" \
      -f expected_tag_membership_version="$version" --silent
    echo "  added to \"$GROUP_NAME\""
  fi
done

echo
echo "Automations: https://github.com/$REPO/agents/automations"
if [ "$created_disabled" -gt 0 ]; then
  echo "New automations are DISABLED. Optionally set AI credit limits in the Automations view,"
  echo "then run: ./enable-automations.sh $REPO"
fi
