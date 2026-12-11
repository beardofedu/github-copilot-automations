# 07 · Safety regulations: humans run the plant

Use this checklist before you turn on any automation or workflow.

## ✅ Pre-flight checklist

- [ ] **Least privilege:** the automation has only the tools its prompt needs. Start read-only.
- [ ] **Write scope:** event-triggered automations use **Only the triggering issue** unless they truly need the whole repo.
- [ ] **Who can trigger it:** **Only people** unless another automation needs to chain into this one (see the [automation group](../06-mega-factory/automation-group/)).
- [ ] **Write access required to trigger** stays checked for anything that acts on outside input.
- [ ] **AI credit limits** are set on cloud automations ([how](../03-machines/ai-credit-limits/)).
- [ ] **No secrets in prompts.** Cloud automation sessions, prompts, and logs are visible to everyone with read access to the repo, even for personal automations.
- [ ] **Output is reviewable:** comments, labels, or PRs, never silent merges.
- [ ] **Branch protection** requires reviews and checks on the default branch.
- [ ] **Self-improvement uses _Propose automation update_**, not _Update automation_. A person approves every change.
- [ ] **Extensions are reviewed** before you trust a repo's `.github/extensions/`, because they run code on your machine.

## Least-privilege tool sets

| Job | Grant | Don't grant |
|---|---|---|
| Report or digest | List/Search issues, List/Search PRs | Anything with write scope |
| Triage | Read issue, List labels, Update labels, Add comment | Update issue state, Update assignees |
| Reproduce a bug | Read issue, Get file, Search code, Update labels, Add comment | Commit and push changes, Create PR |
| Draft changes | Get file, Commit and push changes, Create PR | Merge PR |
| Evaluate other automations | List/Get automation, Propose automation update | Update automation |

## Platform guardrails

- Automations run only in **private or internal** repos with **Copilot cloud agent** enabled. Creating one requires **write access**.
- Org owners can allow or disallow Copilot cloud agent and automations per repo.
- Org and enterprise policies govern agents, MCP servers and connectors, and preview features.
- Copilot Business and Enterprise respect **content exclusion** in the Copilot app.
- On Business and Enterprise plans, the app requires the **Copilot CLI** policy.

📖 [Automations: security and safety](https://docs.github.com/en/enterprise-cloud@latest/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-automations)
