import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { extname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const limit = 250;
const baselinePath = join(root, "config", "file-size-baseline.json");
const exceptionsPath = join(root, "config", "file-size-exceptions.json");
const writeBaseline = process.argv.includes("--write-baseline");
const sourceExtensions = new Set([
  ".py",
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".mts",
  ".cts",
  ".css",
]);
const prettierExtensions = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".mts",
  ".cts",
  ".css",
]);
const skippedDirectories = new Set([
  "node_modules",
  "dist",
  "coverage",
  ".git",
  ".venv",
  "__pycache__",
  ".pytest_cache",
  ".ruff_cache",
  ".mypy_cache",
]);
const skippedPrefixes = [
  "services/coworker/migrations/",
  "data/",
  "ml/checkpoints/",
  "ml/models/",
];

function physicalLines(text) {
  if (text.length === 0) return 0;
  const parts = text.split(/\r\n|\n|\r/);
  return /[\n\r]$/.test(text) ? parts.length - 1 : parts.length;
}

function walk(directory, files) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.name.startsWith(".") && entry.name !== ".github") continue;
    if (skippedDirectories.has(entry.name)) continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      walk(path, files);
      continue;
    }
    if (!sourceExtensions.has(extname(entry.name))) continue;
    const rel = relative(root, path).split(sep).join("/");
    if (skippedPrefixes.some((prefix) => rel.startsWith(prefix))) continue;
    if (rel.endsWith(".min.js") || rel.endsWith(".lock")) continue;
    files.push({ path, rel });
  }
}

function loadJson(path, fallback) {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return fallback;
    throw error;
  }
}

const files = [];
walk(root, files);
const prettier = await import("prettier");
const measured = [];
for (const file of files) {
  const text = readFileSync(file.path, "utf8");
  const physical = physicalLines(text);
  let formatted = physical;
  if (prettierExtensions.has(extname(file.path))) {
    try {
      const config = await prettier.resolveConfig(file.path, {
        editorconfig: true,
      });
      const output = await prettier.format(text, {
        ...config,
        filepath: file.path,
      });
      formatted = physicalLines(output);
    } catch {
      formatted = physical;
    }
  }
  measured.push({ ...file, physical, formatted });
}

const exceptions = new Map(
  (loadJson(exceptionsPath, { files: [] }).files ?? []).map((item) => [
    item.path,
    item,
  ]),
);
const baseline = loadJson(baselinePath, { files: {} });
const recorded = baseline.files ?? {};

if (writeBaseline) {
  const filesOverLimit = {};
  for (const file of measured) {
    if (file.formatted > limit) filesOverLimit[file.rel] = file.formatted;
  }
  writeFileSync(
    baselinePath,
    JSON.stringify(
      {
        limit,
        measurement:
          "prettier-formatted lines for JS/TS/CSS; physical lines for Python and other source",
        files: Object.fromEntries(
          Object.entries(filesOverLimit).sort(([a], [b]) => a.localeCompare(b)),
        ),
      },
      null,
      2,
    ) + "\n",
  );
  console.log(
    `Wrote ${Object.keys(filesOverLimit).length} inventoried files to ${relative(root, baselinePath)}`,
  );
  process.exit(0);
}

const violations = [];
for (const file of measured) {
  if (file.formatted <= limit) continue;
  const exception = exceptions.get(file.rel);
  const prior = Object.hasOwn(recorded, file.rel) ? recorded[file.rel] : null;
  let status = "new";
  if (exception?.exempt === true) status = "exempt";
  else if (prior === null) status = "new";
  else if (file.formatted > prior) status = "grown";
  else status = "pre-existing";
  violations.push({ ...file, prior, status, reason: exception?.reason ?? "" });
}

violations.sort(
  (a, b) => b.formatted - a.formatted || a.rel.localeCompare(b.rel),
);
const counts = { new: 0, grown: 0, "pre-existing": 0, exempt: 0 };
for (const violation of violations) counts[violation.status] += 1;
console.log("path\tphysical\tformatted\tlimit\texception\tstatus");
for (const violation of violations) {
  console.log(
    [
      violation.rel,
      violation.physical,
      violation.formatted,
      limit,
      violation.status === "exempt"
        ? violation.reason || "exempt"
        : violation.reason || "none",
      violation.prior === null
        ? violation.status
        : `${violation.status} (baseline ${violation.prior})`,
    ].join("\t"),
  );
}
console.log(
  `summary new=${counts.new} grown=${counts.grown} pre-existing=${counts["pre-existing"]} exempt=${counts.exempt} scanned=${measured.length}`,
);
if (!existsSync(exceptionsPath)) {
  console.error(`Missing exceptions file ${relative(root, exceptionsPath)}`);
  process.exit(1);
}
process.exit(counts.new > 0 || counts.grown > 0 ? 1 : 0);
