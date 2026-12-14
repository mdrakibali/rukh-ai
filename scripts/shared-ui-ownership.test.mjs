import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));

function walk(directory, files) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === "dist") continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "test") continue;
      walk(path, files);
      continue;
    }
    if (entry.name.endsWith(".tsx")) files.push(path);
  }
}

test("shared UI stays in the design system and does not enter the extension", () => {
  assert.equal(existsSync(join(root, "packages/ui")), false);
  const manifest = JSON.parse(
    readFileSync(join(root, "packages/design-system/components.json"), "utf8"),
  );
  assert.equal(manifest.style, "base-nova");
  assert.equal(manifest.rsc, false);
  const extension = readFileSync(
    join(root, "apps/chrome-extension/package.json"),
    "utf8",
  );
  assert.equal(extension.includes("@rukh/design-system"), false);
  const classes = readFileSync(
    join(root, "packages/coworker-ui/src/uiClasses.ts"),
    "utf8",
  );
  assert.match(classes, /buttonVariants\(/);
  assert.match(classes, /inputClassName/);
  assert.match(classes, /statusBadgeClass\(/);
});

test("ordinary button elements do not grow beyond the Step 02 ceiling", () => {
  const files = [];
  for (const directory of [
    "packages/coworker-ui/src",
    "packages/writing-editor/src",
    "apps/web/src",
  ]) {
    walk(join(root, directory), files);
  }
  let buttons = 0;
  for (const file of files) {
    buttons += readFileSync(file, "utf8").split("<button").length - 1;
  }
  assert.ok(
    buttons <= 306,
    `found ${buttons} button elements; the Step 02 ceiling is 306. Use @rukh/design-system Button for an ordinary control.`,
  );
});
