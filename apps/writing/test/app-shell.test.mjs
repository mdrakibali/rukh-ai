import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { readTestStylesheet } from "../../../scripts/read-test-stylesheet.mjs";

const appRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sourceRoot = resolve(appRoot, "src");

function assertRelativeImportsResolve(file) {
  const source = readFileSync(file, "utf8");
  const imports = [
    ...source.matchAll(/(?:from\s*|import\s*)["'](\.[^"']+)["']/g),
  ];
  for (const [, specifier] of imports) {
    const target = resolve(dirname(file), specifier);
    const candidates = [
      target,
      ...[".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".css", ".json"].map(
        (extension) => target + extension,
      ),
      ...["index.ts", "index.tsx", "index.js", "index.mjs"].map((name) =>
        resolve(target, name),
      ),
    ];
    assert.ok(
      candidates.some(existsSync),
      `Missing local import "${specifier}" from ${file}`,
    );
  }
}

test("Editor standalone app entry resolves every local module and stylesheet", () => {
  const entry = resolve(sourceRoot, "main.tsx");
  const app = resolve(sourceRoot, "App.tsx");
  assert.ok(existsSync(app), "Standalone app must provide src/App.tsx");
  assert.ok(
    existsSync(
      fileURLToPath(import.meta.resolve("@rukh/writing-editor/workspace.css")),
    ),
    "Workspace package must export its stylesheet",
  );
  assertRelativeImportsResolve(entry);
  assertRelativeImportsResolve(app);
  assertRelativeImportsResolve(
    fileURLToPath(import.meta.resolve("@rukh/writing-editor")),
  );
  assert.match(readFileSync(app, "utf8"), /export\s+default/);
});

test("Writing Assistant exposes a document-library landing page with real document actions", () => {
  const entry = fileURLToPath(import.meta.resolve("@rukh/writing-editor"));
  const app = readFileSync(entry, "utf8");
  const workspace = resolve(dirname(entry), "features/workspace");
  const dashboard = readFileSync(
    resolve(workspace, "DocumentDashboard.tsx"),
    "utf8",
  );
  const library = readFileSync(
    resolve(workspace, "useEditorLibrary.ts"),
    "utf8",
  );
  assert.match(app, /<DocumentDashboard\b/);
  assert.match(dashboard, /Documents/);
  assert.match(dashboard, /New document/);
  assert.match(dashboard, /Upload file/);
  assert.match(dashboard, /Search documents/);
  assert.match(dashboard, /Version history/);
  assert.match(dashboard, /Trash/);
  assert.match(library, /client\s*\.documents\(/);
  assert.match(app, /client\.upload\(/);
  assert.match(app, /client\.deleteDocument\(/);
  assert.match(app, /client\.readTextDocument\(/);
});

test("Writing Assistant document cards use responsive Rukh theme tokens", () => {
  const css = readTestStylesheet(
    fileURLToPath(import.meta.resolve("@rukh/writing-editor/workspace.css")),
  );
  assert.match(css, /\.rukh-document-dashboard/);
  assert.match(css, /\.rukh-document-dashboard\s*\{[^}]*grid-area:\s*canvas/s);
  assert.match(css, /\.rukh-document-card/);
  assert.match(css, /var\(--rukh-accent\)/);
  assert.match(css, /@media\s*\(max-width:\s*900px\)/);
});
