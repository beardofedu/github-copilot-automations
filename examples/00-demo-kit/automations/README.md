# Automation definitions: the Bug Intake Line

These JSON files define the three shared cloud automations in the [automation group demo](../../06-mega-factory/automation-group/). Each file is a request body for [`POST /agents/repos/{owner}/{repo}/automations`](https://docs.github.com/en/rest/agent-automations/agent-automations#create-an-automation-for-a-repository). [`create-automations.sh`](../create-automations.sh) sends them and adds the automations to the **Bug Intake Line** group. `setup-demo-repo.sh` runs it for you.

| File | Automation | Trigger | Tools |
|---|---|---|---|
| [`intake-inspector.json`](intake-inspector.json) | 🔍 Intake Inspector | `issue_opened` | Read issue, list labels, update labels, add comment |
| [`bug-reproducer.json`](bug-reproducer.json) | 🧪 Bug Reproducer | `issue_labeled` with `bug`, `allow_copilot_triggers: true` | Read issue, get file contents, search code, update labels, add comment |
| [`line-supervisor.json`](line-supervisor.json) | 📋 Line Supervisor | `interval`: weekly, Monday 14:00 UTC | List, search, and read issues; list and read automations; propose automation update |

All three are `"type": "shared"` (owned by the repository, so they share group artifacts) and use `"require_actor_write_permission": true`. Event triggers use `"write_scope": "trigger"`, so each run can only change the issue that triggered it.

## Usage

```bash
cd examples/00-demo-kit
./create-automations.sh YOUR-ORG/copilot-factory-demo            # creates them disabled
ENABLED=1 ./create-automations.sh YOUR-ORG/copilot-factory-demo  # creates them enabled
DRY_RUN=1 ./create-automations.sh YOUR-ORG/copilot-factory-demo  # prints the requests only
```

The script doesn't include an `enabled` field in these files. It adds one based on `ENABLED`.

## Customizing

- **Change a prompt, tool, or trigger:** edit the JSON and create the automations in a fresh repo. The script never updates existing automations. Change those in the Automations view, or delete them and re-run the script.
- **Tool IDs:** list the IDs available in your repo with `gh api -H "X-GitHub-Api-Version: 2026-03-10" /agents/repos/OWNER/REPO/automations/available-tools --jq '.tool_groups[].tools[].id'`.
- **AI credit limits** can't be set through the API. Set them in the Automations view.
