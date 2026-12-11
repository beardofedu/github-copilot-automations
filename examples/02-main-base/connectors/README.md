# 🔌 Connectors: supply lines from your other tools

> **Public preview.** Connectors are GitHub-verified MCP servers. GitHub handles their setup and authentication.

Connect a service once, and Copilot can use its tools and context in supported surfaces. That includes the Copilot app, Copilot CLI, VS Code, and Copilot on GitHub.com. Available services include Slack, Work IQ (Microsoft 365), Atlassian Rovo, Azure DevOps, Sentry, and more.

## Connect one

1. In the Copilot app, click **Customize**.
2. Select **MCP** from the dropdown next to the search field, then choose the **GitHub verified** filter.
3. Pick a service, sign in, and approve access.

## Try it

```text
Find the Slack thread where we agreed on the splitter API design and summarize the decision.
```

```text
Find the requirements for the train station feature in our Teams and SharePoint docs,
then suggest the code changes and tests needed in my-org/copilot-factory-demo.
```

Copilot uses a connected service's tools when they're relevant, even if you don't name the service.

## Admin checklist (Business / Enterprise)

- **Editor preview features** policy: enabled (connectors are in preview)
- **MCP servers in Copilot** policy: enabled
- **Restrict MCP access to registry servers**: set to **Allow all** on clients that enforce it
- MCP allowlist: if one is configured, it includes the connector URLs

> Connectors work locally and in cloud sandbox sessions. They aren't yet supported in sessions that run on GitHub Actions, such as assigning an issue to Copilot.

📖 [Copilot connectors](https://docs.github.com/en/enterprise-cloud@latest/copilot/concepts/customizations/copilot-connectors)
