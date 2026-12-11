// Offline smoke test for workflow.mjs. Fakes the workflow context (no Copilot, no AI credits)
// and checks the run: parallel inspection, verification, the pause, and resume.
// Usage: node examples/06-mega-factory/dynamic-workflow/test/mock-run.mjs
import assert from "node:assert/strict";
import { meta, run } from "../extension/workflow.mjs";

const INSPECTIONS = {
  "a.py": { findings: [
    { line: 4, severity: "medium", title: "Mutable default argument", explanation: "queue=[] is shared between calls." },
    { line: 9, severity: "low", title: "Variable name is short", explanation: "Speculative style nit." },
  ] },
  "b.py": { findings: [
    { line: 7, severity: "high", title: "Shell injection", explanation: "sensor_id is interpolated into a shell command." },
  ] },
  "c.py": { findings: [] },
};

function makeContext({ pauseThrows }) {
  const calls = [];
  const logs = [];
  const memo = new Map();
  class AbortError extends Error { name = "AbortError"; }
  return {
    calls, logs, AbortError,
    ctx: {
      runId: "mock-run",
      args: { files: ["a.py", "b.py", "c.py"] },
      phase: (t) => logs.push(`# ${t}`),
      log: (m) => logs.push(m),
      async agent(prompt, opts) {
        const key = opts.label;
        if (memo.has(key)) return memo.get(key);
        calls.push(key);
        let value;
        if (key.startsWith("inspect:")) value = INSPECTIONS[key.slice(8)];
        else value = /short/.test(prompt) ? { confirmed: false, reason: "Style only." } : { confirmed: true, reason: "Seen in code." };
        memo.set(key, value);
        return value;
      },
      async parallel(thunks) {
        return Promise.all(thunks.map((t) => t().catch(() => null)));
      },
      async pipeline(items, ...stages) {
        return Promise.all(items.map(async (item, i) => {
          let prev;
          try { for (const s of stages) prev = await s(prev, item, i); return prev; } catch { return null; }
        }));
      },
      async pause() { if (pauseThrows) throw new AbortError("paused"); },
      async step(_k, fn) { return fn(); },
    },
  };
}

assert.equal(meta.name, "factory-inspection");

// First attempt: should stop at the review checkpoint.
const first = makeContext({ pauseThrows: true });
await assert.rejects(run(first.ctx), { name: "AbortError" });
assert.ok(first.logs.includes("# Review checkpoint"), "reaches the checkpoint");
assert.equal(first.calls.filter((c) => c.startsWith("inspect:")).length, 3, "one inspector per file");
assert.equal(first.calls.filter((c) => c.startsWith("verify:")).length, 3, "one verifier per finding");

// Resumed attempt: completes and reports only confirmed findings, highest severity first.
const second = makeContext({ pauseThrows: false });
const result = await run(second.ctx);
assert.deepEqual(result.confirmed.map((f) => `${f.file}:${f.line}`), ["b.py:7", "a.py:4"]);
assert.equal(result.rejectedCount, 1);
assert.match(result.markdown, /Shell injection/);
assert.doesNotMatch(result.markdown, /Variable name is short/);

// Bad input is rejected with a helpful message.
await assert.rejects(run({ ...second.ctx, args: {} }), /non-empty array/);

console.log(result.markdown);
console.log("\n✅ mock run passed");
