# 💬 Chat without code

**Who:** PMs, POs, managers, directors. **Needs:** the Copilot app and read access to a repo. No checkout or code changes.

Chats are conversations with no branch or workspace. Copilot can still read GitHub issues and pull requests to answer your questions.

## Try it

1. Click **Chats** in the sidebar and start a new chat.
2. Paste a prompt below, replacing `my-org/my-repo` with a real repo (your [demo repo](../../00-demo-kit/) works well).

### Monday status in about 60 seconds

```text
Look at the open issues in my-org/my-repo. Group them into themes, flag anything that
looks blocked or hasn't changed in 2+ weeks, and draft a 5-bullet status update I can
paste into a Teams chat for my leadership.
```

### PR review queue

```text
Which open pull requests in my-org/my-repo have waited more than 2 days for a review?
List them with author, age, and a one-line summary of each.
```

### Explain a change for non-engineers

```text
Summarize what pull request #42 in my-org/my-repo changes, in plain language for a
product manager. Include any user-facing impact and risks.
```

## Tips

- Name the **output format** ("5 bullets", "a table", "Teams-ready").
- Name the **audience** ("for leadership", "for a new hire").
- Ask a follow-up to refine. The chat keeps the context.
- When the chat turns into real work, start a **session** instead ([`session-from-issue`](../session-from-issue/)).
