// Offline smoke test for workflow.mjs. Fakes the workflow context (no Copilot, no AI credits)
// and checks the run: parallel inspection, verification, the pause, and resume.
// Usage: node examples/06-mega-factory/dynamic-workflow/test/mock-run.mjs
import assert from "node:assert/strict";
import { meta, run, toMarkdown } from "../extension/workflow.mjs";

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

function makeContext({ pauseThrows, inspections = INSPECTIONS, files = ["a.py", "b.py", "c.py"] }) {
  const calls = [];
  const logs = [];
  const memo = new Map();
  class AbortError extends Error { name = "AbortError"; }
  return {
    calls, logs, AbortError,
    ctx: {
      runId: "mock-run",
      args: { files },
      phase: (t) => logs.push(`# ${t}`),
      log: (m) => logs.push(m),
      async agent(prompt, opts) {
        const key = opts.label;
        if (memo.has(key)) return memo.get(key);
        calls.push(key);
        let value;
        if (key.startsWith("inspect:")) {
          value = inspections[key.slice(8)];
          if (value instanceof Error) throw value;
        }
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

// Null inspector results and pipeline failures are reported as incomplete, not clean.
const incomplete = makeContext({
  pauseThrows: false,
  files: ["a.py", "broken.py", "other.py"],
  inspections: { ...INSPECTIONS, "broken.py": null, "other.py": new Error("inspection failed") },
});
const incompleteResult = await run(incomplete.ctx);
assert.deepEqual(incompleteResult.failedFiles, ["broken.py", "other.py"]);
assert.match(incompleteResult.markdown, /Inspected 1 file\(s\)/);
assert.match(incompleteResult.markdown, /2 file\(s\) could not be inspected; this review is incomplete/);
assert.match(incompleteResult.markdown, /\| broken\.py \|/);
assert.match(incompleteResult.markdown, /\| other\.py \|/);
assert.equal(incomplete.calls.filter((c) => c.startsWith("verify:broken.py")).length, 0);

const failed = makeContext({ pauseThrows: false, files: ["broken.py"], inspections: { "broken.py": null } });
const failedResult = await run(failed.ctx);
assert.deepEqual(failedResult.failedFiles, ["broken.py"]);
assert.match(failedResult.markdown, /Inspected 0 file\(s\)/);
assert.doesNotMatch(failedResult.markdown, /No confirmed defects\. ✅/);
const clean = makeContext({ pauseThrows: false, files: ["c.py"] });
assert.match((await run(clean.ctx)).markdown, /No confirmed defects\. ✅/);

// Model-provided text and file paths cannot create extra table cells or rows.
const escaped = toMarkdown([{
  severity: "low", file: "a|b\nc.py", line: 2, title: "a | b",
  explanation: "first\r\nsecond", reason: "one|two\nthree",
}], 0, ["a|b\nc.py"]);
assert.ok(escaped.includes("| low | a\\|b c.py:2 | **a \\| b**: first second | one\\|two three |"));
const failedPath = toMarkdown([], 0, ["bad|file\nname.py"], ["bad|file\nname.py"]);
assert.ok(failedPath.includes("| bad\\|file name.py |"));
const backslash = toMarkdown([{ severity: "low", file: "x", line: 1, title: "a\\|b", explanation: "", reason: "" }], 0, ["x"]);
assert.ok(backslash.includes("a\\\\\\|b"));

// Bad input is rejected with a helpful message.
await assert.rejects(run({ ...second.ctx, args: {} }), /non-empty array/);

console.log(result.markdown);
console.log("\n✅ mock run passed");
