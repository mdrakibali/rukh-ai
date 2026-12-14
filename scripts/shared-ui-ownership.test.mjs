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

function buttonCount(source) {
  return source.split("<button").length - 1;
}

function assertButtonCeiling(source, ceiling, label) {
  const count = buttonCount(source);
  assert.ok(
    count <= ceiling,
    `${label} has ${count} button elements; ceiling is ${ceiling}. Use @rukh/design-system Button for an ordinary control.`,
  );
}

const migratedCeilings = {
  "packages/coworker-ui/src/ConversationReply.tsx": 0,
  "packages/coworker-ui/src/CoworkerWelcome.tsx": 0,
  "packages/coworker-ui/src/WorkspaceNavigation.tsx": 0,
  "packages/coworker-ui/src/SettingsWorkspace.tsx": 0,
  "packages/coworker-ui/src/ReadAloudButton.tsx": 0,
  "packages/coworker-ui/src/FilesWorkspace.tsx": 0,
  "packages/coworker-ui/src/features/tasks/TaskResult.tsx": 0,
  "packages/coworker-ui/src/features/transactions/TransactionExecutionEvidence.tsx": 0,
  "packages/coworker-ui/src/features/fly/FlyLocalChanges.tsx": 0,
  "packages/coworker-ui/src/features/fly/FlyExecutionOutput.tsx": 0,
  "packages/coworker-ui/src/features/fly/FlyRepositoryFiles.tsx": 0,
  "packages/coworker-ui/src/features/fly/FlyExplorer.tsx": 0,
  "packages/coworker-ui/src/features/agent/AgentReadGrants.tsx": 0,
  "packages/coworker-ui/src/features/goals/GoalSuggestions.tsx": 0,
  "packages/coworker-ui/src/features/negotiations/NegotiationDraftReview.tsx": 0,
  "packages/coworker-ui/src/features/conversations/ConversationComposer.tsx": 0,
  "packages/writing-editor/src/WritingAssistant.tsx": 0,
  "packages/writing-editor/src/components/CompetitionDemoPanel.tsx": 0,
  "packages/writing-editor/src/features/assistant/WritingDiagnostics.tsx": 0,
  "packages/writing-editor/src/features/assistant/RewritePanel.tsx": 0,
  "packages/writing-editor/src/features/assistant/WritingToolbar.tsx": 0,
  "packages/writing-editor/src/features/assistant/SettingsDrawer.tsx": 0,
};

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
    buttons += buttonCount(readFileSync(file, "utf8"));
  }
  assert.ok(
    buttons <= 243,
    `found ${buttons} button elements; the Step 02 ceiling is 243. Use @rukh/design-system Button for an ordinary control.`,
  );
});

test("migrated features keep native buttons at zero", () => {
  for (const [relativePath, ceiling] of Object.entries(migratedCeilings)) {
    const source = readFileSync(join(root, relativePath), "utf8");
    assertButtonCeiling(source, ceiling, relativePath);
  }
});

test("a newly introduced ordinary button fails the ownership ceiling", () => {
  assert.throws(() =>
    assertButtonCeiling(
      '<button type="button">Extra</button>',
      0,
      "negative fixture",
    ),
  );
});
