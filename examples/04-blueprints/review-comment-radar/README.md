# 📡 Blueprint: review-comment radar

A daily nudge about review comments you haven't answered yet.

| Setting | Value |
|---|---|
| **Trigger** | Schedule → Daily, late afternoon. For weekdays only, ask Copilot to build it (below) or use a local schedule. |
| **Type** | Personal |
| **Tools** | List PRs · Search PRs · Read PR (read-only) |

## Build it by chatting (fastest)

**Automations → Create automation**, choose the repo, then:

```text
Create an automation that every weekday at 4pm checks my open PRs in this repository
and tells me which ones have new review comments I haven't responded to.
Read-only: don't change anything.
```

## Or paste this prompt into a manual automation

```text
Find my open pull requests in this repository. For each one, list review comments or
review threads from other people that are newer than my last reply on that PR.
Output a short list: PR title, reviewer, a one-line summary of what they asked, and a link.
If there's nothing to respond to, say "All clear 🎉". Don't change anything.
```

## Try it

Open a PR in the [demo repo](../../00-demo-kit/) (for example, from the [single-session demo](../../06-mega-factory/single-session/)). Leave a review comment from another account, or ask a teammate to. Then choose **Run now**.
