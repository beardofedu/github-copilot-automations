// factory-inspection: inspect files in parallel, cross-check every finding with a
// second agent, pause for a human, then report only the confirmed findings.
// Kept free of SDK imports so it can be tested offline (see ../test/mock-run.mjs).

export const meta = {
  name: "factory-inspection",
  description:
    "Inspect source files in parallel, have a second agent verify each finding, " +
    "pause for human review, then report only confirmed findings. " +
    "args: { files: string[] } — repository-relative paths to inspect.",
  phases: [
    { title: "Inspect and verify", detail: "One inspector per file; one verifier per finding" },
    { title: "Review checkpoint", detail: "Pauses so a human can review before the report" },
    { title: "Report", detail: "Returns confirmed findings as Markdown and JSON" },
  ],
  argsSchema: {
    type: "object",
    required: ["files"],
    properties: { files: { type: "array", items: { type: "string" } } },
  },
};

const FINDINGS_SCHEMA = {
  type: "object",
  required: ["findings"],
  properties: {
    findings: {
      type: "array",
      items: {
        type: "object",
        required: ["line", "severity", "title", "explanation"],
        properties: {
          line: { type: "integer" },
          severity: { type: "string", enum: ["high", "medium", "low"] },
          title: { type: "string" },
          explanation: { type: "string" },
        },
      },
    },
  },
};

const VERDICT_SCHEMA = {
  type: "object",
  required: ["confirmed", "reason"],
  properties: {
    confirmed: { type: "boolean" },
    reason: { type: "string" },
  },
};

const SEVERITY_ORDER = { high: 0, medium: 1, low: 2 };

export function inspectorPrompt(file) {
  return [
    `You are a factory inspector. Read the file \`${file}\` in the current repository.`,
    "Report real defects only: bugs, crashes on valid input, security problems, and error handling that hides failures.",
    "Do not report style, naming, or missing documentation. Do not edit any files.",
    "Return every defect with its 1-based line number, a severity, a short title, and a one-sentence explanation.",
    "Return an empty findings array if the file has no real defects.",
  ].join("\n");
}

export function verifierPrompt(file, finding) {
  return [
    `You are a second, independent inspector. Another agent claims this defect in \`${file}\`:`,
    `Line ${finding.line} [${finding.severity}] ${finding.title}: ${finding.explanation}`,
    "Read the file yourself. Confirm the claim only if the code at or near that line actually has this defect.",
    "Reject it if it is speculative, a style preference, or not supported by the code. Do not edit any files.",
  ].join("\n");
}

function tableCell(value) {
  return String(value).replace(/\\/g, "\\\\").replace(/\|/g, "\\|").replace(/[\r\n\u2028\u2029]+/g, " ").replace(/`/g, "\\`");
}

export function toMarkdown(confirmed, rejectedCount, files, failedFiles = [], failedVerifications = []) {
  const lines = [
    "# Factory inspection report",
    "",
    `Inspected ${files.length - failedFiles.length} file(s). ${confirmed.length} confirmed finding(s); ${rejectedCount} rejected by the verifier.`,
    "",
  ];
  if (failedFiles.length > 0) {
    lines.push(`⚠ ${failedFiles.length} file(s) could not be inspected; this review is incomplete.`, "", "| Failed file |", "|---|");
    for (const file of failedFiles) lines.push(`| ${tableCell(file)} |`);
    lines.push("");
  }
  if (failedVerifications.length > 0) {
    lines.push(`⚠ ${failedVerifications.length} finding(s) could not be verified; this review is incomplete.`, "", "| Location | Unverified finding |", "|---|---|");
    for (const f of failedVerifications) lines.push(`| ${tableCell(`${f.file}:${f.line}`)} | ${tableCell(f.title)} |`);
    lines.push("");
  }
  if (confirmed.length === 0) {
    lines.push(failedFiles.length || failedVerifications.length ? "No confirmed defects among completed inspections and verifications." : "No confirmed defects. ✅");
  } else {
    lines.push("| Severity | Location | Finding | Verifier note |", "|---|---|---|---|");
    for (const f of confirmed) {
      lines.push(`| ${tableCell(f.severity)} | ${tableCell(`${f.file}:${f.line}`)} | **${tableCell(f.title)}**: ${tableCell(f.explanation)} | ${tableCell(f.reason)} |`);
    }
  }
  return lines.join("\n");
}

export async function run(ctx) {
  const files = Array.isArray(ctx.args?.files)
    ? [...new Set(ctx.args.files.filter((f) => typeof f === "string" && f.trim()))]
    : [];
  if (files.length === 0) {
    throw new Error("factory-inspection needs args.files: a non-empty array of file paths.");
  }

  ctx.phase("Inspect and verify");
  ctx.log(`Inspecting ${files.length} file(s) in parallel`);

  const perFile = await ctx.pipeline(
    files,
    (_previous, file) => ctx.agent(inspectorPrompt(file), { label: `inspect:${file}`, schema: FINDINGS_SCHEMA }),
    async (report, file) => {
      if (report === null) throw new Error(`Inspection failed for ${file}`);
      const findings = report.findings;
      const verdicts = await ctx.parallel(
        findings.map((finding, i) => () =>
          ctx.agent(verifierPrompt(file, finding), { label: `verify:${file}:${i}`, schema: VERDICT_SCHEMA })
        )
      );
      return findings.map((finding, i) => ({
        ...finding,
        file,
        confirmed: verdicts[i]?.confirmed ?? null,
        reason: verdicts[i]?.reason ?? "verifier did not respond",
      }));
    }
  );

  const all = perFile.filter((r) => r !== null).flat();
  const failedFiles = files.filter((_, i) => perFile[i] === null);
  for (const f of failedFiles) ctx.log(`⚠ Could not inspect ${f}`);

  const confirmed = all
    .filter((f) => f.confirmed === true)
    .sort((a, b) => SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity] || a.file.localeCompare(b.file) || a.line - b.line);
  const rejectedCount = all.filter((f) => f.confirmed === false).length;
  const failedVerifications = all
    .filter((f) => f.confirmed === null)
    .map(({ confirmed: _c, ...rest }) => rest);

  ctx.phase("Review checkpoint");
  for (const f of confirmed) ctx.log(`✔ [${f.severity}] ${f.file}:${f.line} ${f.title}`);
  for (const f of failedVerifications) ctx.log(`⚠ Could not verify ${f.file}:${f.line} ${f.title}`);
  ctx.log(`${confirmed.length} confirmed, ${rejectedCount} rejected, ${failedVerifications.length} verification(s) failed. Paused for human review; resume this run to publish the report.`);
  await ctx.pause("human-review-v1");

  ctx.phase("Report");
  const markdown = toMarkdown(confirmed, rejectedCount, files, failedFiles, failedVerifications);
  return {
    files,
    failedFiles,
    failedVerifications,
    rejectedCount,
    confirmed: confirmed.map(({ confirmed: _c, ...rest }) => rest),
    markdown,
  };
}
