import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const baselinePath = new URL("../config/eslint-baseline.json", import.meta.url);
const writeBaseline = process.argv.includes("--write-baseline");
const result = spawnSync("npx", ["eslint", ".", "-f", "json"], {
  cwd: root,
  encoding: "utf8",
  maxBuffer: 128 * 1024 * 1024,
});
if (result.error) throw result.error;
if (result.status !== 0 && result.status !== 1) {
  process.stderr.write(result.stderr || "");
  process.stderr.write(result.stdout || "");
  process.exit(result.status ?? 1);
}
const reports = JSON.parse(result.stdout || "[]");
const counts = {};
let total = 0;
for (const report of reports) {
  const file = relative(root, report.filePath).split(sep).join("/");
  for (const message of report.messages) {
    const rule = message.ruleId || "parse-error";
    counts[file] ??= {};
    counts[file][rule] = (counts[file][rule] || 0) + 1;
    total += 1;
  }
}
const normalized = Object.fromEntries(
  Object.entries(counts)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([file, rules]) => [
      file,
      Object.fromEntries(
        Object.entries(rules).sort(([a], [b]) => a.localeCompare(b)),
      ),
    ]),
);
if (writeBaseline) {
  writeFileSync(
    baselinePath,
    JSON.stringify(
      {
        description:
          "Per-file rule counts allowed until removed. An increase or a new file/rule fails lint:baseline. npm run lint remains the strict command.",
        total,
        files: normalized,
      },
      null,
      2,
    ) + "\n",
  );
  console.log(
    `Wrote eslint baseline total=${total} files=${Object.keys(normalized).length}`,
  );
  process.exit(0);
}
const baseline = JSON.parse(readFileSync(baselinePath, "utf8"));
const allowed = baseline.files ?? {};
const increases = [];
for (const [file, rules] of Object.entries(normalized)) {
  for (const [rule, count] of Object.entries(rules)) {
    const previous = allowed[file]?.[rule] ?? 0;
    if (count > previous) increases.push({ file, rule, previous, count });
  }
}
console.log(
  `eslint messages=${total} baseline=${baseline.total ?? "unrecorded"} new-or-increased=${increases.length}`,
);
for (const increase of increases) {
  console.log(
    `${increase.file}\t${increase.rule}\t${increase.previous} -> ${increase.count}`,
  );
}
process.exit(increases.length > 0 ? 1 : 0);
