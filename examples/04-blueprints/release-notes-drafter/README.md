# 📝 Blueprint: release notes drafter

Turn the week's merged PRs into readable release notes, delivered as a pull request for a human to review.

| Setting | Value |
|---|---|
| **Run in the cloud** | On |
| **Trigger** | Schedule → Weekly (or **PR merged** for a running changelog) |
| **Type** | Shared |
| **Tools** | List PRs · Read PR · Get file · Commit and push changes · Create PR |
| **Do not grant** | Merge PR |

## Prompt

```text
Draft release notes from pull requests merged into main in this repository in the
last 7 days. Exclude PRs that only add or update release notes, including earlier
"Release notes: <date>" PRs, so this automation doesn't report on its own output.
Group the remaining PRs as New, Improved, and Fixed, and write them for a non-technical
reader (one line each, no internal jargon). Include each source PR number in its entry.
Check CHANGELOG.md and open release-note PRs for those numbers and omit PRs already
included there. If there are no new entries, do not open a PR. Otherwise add the entries
at the top of CHANGELOG.md under a heading with today's date (create the file if needed),
and open a pull request titled "Release notes: <date>" for review. Never merge the pull request.
```

## Try it

1. Merge a PR or two in your [demo repo](../../00-demo-kit/). The [single-session](../../06-mega-factory/single-session/) and [fleet](../../06-mega-factory/parallel-fleet/) demos produce good ones.
2. Choose **Run now** on the automation.
3. Review the PR it opens. Edit the wording if you like, then merge it yourself.

## Why a PR?

The notes go through the same review and checks as code, and there's a clear record of who approved them.
Check for duplicate entries during review, especially if automation runs overlap: concurrent runs may not see each other's PRs.
