# test/

`mock-run.mjs` is an offline smoke test for [`../extension/workflow.mjs`](../extension/). It replaces the Copilot workflow context with a fake one, so it uses **no AI credits** and doesn't need the app.

```bash
node examples/06-mega-factory/dynamic-workflow/test/mock-run.mjs
```

It checks that:

- the first attempt runs one inspector per file and one verifier per finding, then stops at the **review checkpoint**,
- the resumed attempt returns only **verified** findings, highest severity first,
- failed inspections are identified as incomplete, and table cells escape pipes and normalize line breaks,
- missing `files` input is rejected with a clear error.

Expected output ends with `✅ mock run passed`. Requires Node.js 18+.

> This tests the workflow's *logic*. For the real thing, run it in the Copilot app (see the [parent README](../)).
