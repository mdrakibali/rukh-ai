import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const baselinePath = new URL(
  "../config/prettier-baseline.txt",
  import.meta.url,
);
const writeBaseline = process.argv.includes("--write-baseline");
const result = spawnSync("npx", ["prettier", "--check", "."], {
  cwd: root,
  encoding: "utf8",
  maxBuffer: 64 * 1024 * 1024,
});
if (result.error) throw result.error;
if (result.status !== 0 && result.status !== 1) {
  process.stderr.write(result.stderr || "");
  process.stderr.write(result.stdout || "");
  process.exit(result.status ?? 1);
}
const files = `${result.stdout}\n${result.stderr}`
  .split(/\r?\n/)
  .map((line) => line.match(/^\[warn\]\s+(.+)$/)?.[1]?.trim())
  .filter((file) => file && !file.startsWith("Code style"))
  .sort();
if (writeBaseline) {
  writeFileSync(baselinePath, files.join("\n") + (files.length ? "\n" : ""));
  console.log(`Wrote prettier baseline files=${files.length}`);
  process.exit(0);
}
const allowed = new Set(
  readFileSync(baselinePath, "utf8").split(/\r?\n/).filter(Boolean),
);
const added = files.filter((file) => !allowed.has(file));
console.log(
  `prettier unformatted=${files.length} baseline=${allowed.size} new=${added.length}`,
);
for (const file of added) console.log(`NEW\t${file}`);
process.exit(added.length > 0 ? 1 : 0);
