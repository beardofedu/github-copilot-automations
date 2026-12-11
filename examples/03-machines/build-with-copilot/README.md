# 🪄 Build an automation with Copilot

You don't need to learn the form. Describe the outcome, and Copilot proposes the trigger, tools, and prompt, then asks clarifying questions.

## Steps

1. Click **Automations → Create automation**.
2. Choose the repository from the dropdown under the prompt box.
3. Choose **Type**: **Personal** or **Shared**.
4. Describe what you want, then click **Start session**:

   ```text
   Every weekday at 4pm, check my open pull requests in this repository and tell me
   which ones have new review comments I haven't responded to. Don't change anything.
   ```

5. Answer Copilot's questions (time zone, notification style, and so on).
6. **Review what it built before saving.** Check the trigger, the tool list (is it read-only?), and the prompt.

## You can also do this from a chat or session

```text
Create an automation that runs when a pull request is merged into main and adds a
one-line entry for it to a draft "Unreleased" section of CHANGELOG.md via a pull request.
If the merged PR only adds or updates release notes, do not create an entry or a PR.
```

## Prompts that build good automations

- Say **when** ("every Monday 8am", "when an issue is labeled bug").
- Say **what it may and may not change** ("read-only", "only the triggering issue", "never close").
- Say **what done looks like** ("under 200 words", "one comment", "a PR for review").

> Copilot can also design **self-improving automation groups** this way. See [`06-mega-factory/automation-group`](../../06-mega-factory/automation-group/).
