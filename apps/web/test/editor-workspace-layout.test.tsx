import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToString } from "react-dom/server.browser";
import Editor from "@rukh/writing-editor";

test("Writing Assistant keeps Coworker navigation and presents recent files before the writing canvas", () => {
  const html = renderToString(<Editor />);

  assert.match(html, /href="\/coworker"/);
  assert.match(html, /AI Coworker/);
  assert.match(html, /Recent files/);
  assert.match(html, /aria-label="Writing editor"/);
  assert.match(html, /Untitled document/);
  assert.match(html, /class="[^"]*\bworkspace rukh-writing-workspace\b/);
  assert.match(html, /class="[^"]*\breview-panel rukh-writing-review\b/);
  assert.match(html, /id="writing-review-panel"/);
  assert.match(html, /aria-label="Review issue categories"/);
  assert.match(html, /Deep AI Review/);
  assert.doesNotMatch(html, /Web Editor/);

  const libraryIndex = html.search(/class="[^"]*\brukh-editor-library\b/);
  const canvasIndex = html.search(/class="[^"]*\brukh-editor-canvas\b/);
  assert.ok(
    libraryIndex >= 0,
    "the recent-files workspace should render when Coworker is enabled",
  );
  assert.ok(canvasIndex >= 0, "the writing canvas should render");
  assert.ok(
    libraryIndex < canvasIndex,
    "recent files should be the left navigation region",
  );
});
