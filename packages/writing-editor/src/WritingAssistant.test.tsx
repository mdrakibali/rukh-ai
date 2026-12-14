import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import React from "react";
import { renderToString } from "react-dom/server.browser";
import { act, create, type ReactTestRenderer } from "react-test-renderer";

import App, {
  applySafeSuggestionBatch,
  deriveBackendModeAfterSuccessfulCheck,
  deriveBackendModeFromHealth,
  describeAnalyzeTextError,
  normalizeShallowHealthAfterSuccessfulCheck,
} from "./WritingAssistant";
import type { RewriteResponse, Suggestion } from "@shared/schemas/contracts";
import { SuggestionCard } from "./components/SuggestionCard";
import { analyzeText, setApiBaseUrlOverride } from "./lib/api";
import { applySuggestionBatchTransaction } from "./lib/suggestionTransaction";
import {
  InlineSuggestion,
  WritingCanvas,
} from "./features/assistant/WritingCanvas";

function readAssistantSource(...modules: string[]) {
  return modules
    .map((module) =>
      readFileSync(
        new URL(
          `../../../packages/writing-editor/src/features/assistant/${module}`,
          import.meta.url,
        ),
        "utf8",
      ),
    )
    .join("\n");
}

function suggestion(
  id: string,
  start: number,
  end: number,
  original: string,
  replacement: string,
): Suggestion {
  return {
    id,
    rule_id: id,
    category: "spelling",
    subtype: "test",
    span_start: start,
    span_end: end,
    original_text: original,
    replacement_options: [replacement],
    confidence: 0.9,
    explanation_bn: "পরীক্ষা",
    explanation_en: "test",
    source: "rule",
    severity: "low",
  };
}

test("App renders the professional writing workspace without waiting for backend data", () => {
  const html = renderToString(<App />);

  assert.match(html, /Untitled document/);
  assert.match(html, /Multilingual Writing Studio/);
  assert.match(html, /Write in Bangla with context-aware review/);
  assert.match(html, /Writing review and suggestions/);
  assert.match(html, /Apply safe suggestions/);
});

test("Suggestion cards retain punctuation and spacing categories in the Grammarly-style inspector", () => {
  const base = suggestion("category", 0, 1, "a", "b");
  const props = {
    onApply: () => undefined,
    onDismiss: () => undefined,
    onIgnoreForever: () => undefined,
    onRewrite: () => undefined,
  };
  const punctuation = renderToString(
    <SuggestionCard
      {...props}
      suggestion={{ ...base, category: "punctuation" }}
    />,
  );
  const spacing = renderToString(
    <SuggestionCard {...props} suggestion={{ ...base, category: "spacing" }} />,
  );
  assert.match(punctuation, /data-category="punctuation"/);
  assert.match(spacing, /data-category="spacing"/);
});

test("App keeps advanced settings and diagnostics outside the normal workspace", () => {
  const html = renderToString(<App />);

  assert.match(html, /Settings/);
  assert.match(html, /Writing goal/);
  assert.doesNotMatch(html, /Developer diagnostics/);
});

test("App source keeps auto AI review off by default and deep review AI-enabled", () => {
  const source = readAssistantSource(
    "useAnalysisQueue.ts",
    "analysisRequest.ts",
  );
  assert.match(
    source,
    /const \[autoAiReview, setAutoAiReview\] = useState\(false\)/,
  );
  assert.match(source, /enqueueAnalysis\(nextText, includeLLM\)/);
  assert.match(source, /enqueueAnalysis\(text, true\)/);
  assert.match(source, /includeLLM,[\s\S]*?asyncLLM: false,/);
  assert.match(source, /llmMode: includeLLM \? "review_candidates" : "none"/);
  assert.match(source, /mode: includeLLM \? "smart" : "fast"/);
});

test("App source exposes friendly AI status messages and auto AI toggle", () => {
  const source = readAssistantSource(
    "SettingsDrawer.tsx",
    "reviewStatus.ts",
    "analysisRequest.ts",
  );
  assert.match(source, /Auto AI review/);
  assert.match(source, /AI review ready/);
  assert.match(source, /friendlyLlmWarning/);
});

test("App source gates diagnostics and retests backend without user text", () => {
  const source = readAssistantSource(
    "useBackendHealth.ts",
    "WritingReview.tsx",
    "WritingDiagnostics.tsx",
  );
  assert.match(source, /getLlmDebug/);
  assert.match(source, /Retry backend/);
  assert.match(source, /Developer diagnostics/);
  assert.match(source, /debugMode \|\|/);
  assert.match(source, /await refreshBackendHealth\(\)/);
});

test("safe suggestion application skips stale and overlapping edits", () => {
  const result = applySafeSuggestionBatch("কিন্ত বাংলা বাংলা", [
    suggestion("one", 0, 5, "কিন্ত", "কিন্তু"),
    suggestion("overlap", 0, 8, "কিন্ত বা", "x"),
    suggestion("stale", 6, 11, "বংলা", "বাংলা"),
    suggestion("two", 12, 17, "বাংলা", "ভাষা"),
  ]);

  assert.equal(result.text, "কিন্তু বাংলা ভাষা");
  assert.equal(result.applied, 2);
  assert.equal(result.skipped, 2);
  assert.deepEqual(result.appliedIds.sort(), ["one", "two"]);
});

test("safe application distinguishes explicit deletion from absent, stale and malformed edits", () => {
  const deleteMark = suggestion("delete", 3, 4, "!", "");
  const absentReplacement = {
    ...suggestion("none", 0, 2, "🙂", ""),
    replacement_options: [],
  };
  const stale = suggestion("stale", 2, 3, "z", "");
  const malformed = suggestion("malformed", 2.3, 3, "a", "");
  const partialCluster = suggestion("partial", 4, 5, "ব", "");
  const suggestions = [
    absentReplacement,
    stale,
    malformed,
    deleteMark,
    partialCluster,
  ];

  for (const apply of [
    applySafeSuggestionBatch,
    applySuggestionBatchTransaction,
  ]) {
    const result = apply("🙂a!বাংলা", suggestions);
    assert.equal(result.text, "🙂aবাংলা");
    assert.deepEqual(result.appliedIds, ["delete"]);
  }
});

test("backend mode treats /health as reachability source of truth", () => {
  assert.equal(deriveBackendModeFromHealth(null, null), "unavailable");
  assert.equal(deriveBackendModeFromHealth({ ok: false }, null), "unavailable");
  assert.equal(
    deriveBackendModeFromHealth(
      { ok: true },
      { ok: true, corrector_loaded: false },
    ),
    "degraded",
  );
  assert.equal(
    deriveBackendModeFromHealth(
      { ok: true },
      { ok: true, corrector_loaded: true, detector_loaded: true },
    ),
    "ready",
  );
});

test("successful /api/check upgrades stale unavailable health to connected", () => {
  assert.deepEqual(normalizeShallowHealthAfterSuccessfulCheck(null), {
    ok: true,
    status: "ok",
  });
  assert.equal(deriveBackendModeAfterSuccessfulCheck(null, null), "connected");
  assert.equal(
    deriveBackendModeAfterSuccessfulCheck({ ok: false }, null),
    "connected",
  );
});

test("successful /api/check still respects available deep health readiness", () => {
  assert.equal(
    deriveBackendModeAfterSuccessfulCheck(null, {
      ok: true,
      corrector_loaded: true,
      detector_loaded: true,
    }),
    "ready",
  );
  assert.equal(
    deriveBackendModeAfterSuccessfulCheck(null, {
      ok: true,
      corrector_loaded: false,
      detector_loaded: true,
    }),
    "degraded",
  );
});

test("App source clears stale unavailable banner after successful /api/check", () => {
  const source = readAssistantSource("useBackendHealth.ts");
  assert.match(source, /apiCheckReachableRef\.current = true/);
  assert.match(
    source,
    /normalizeShallowHealthAfterSuccessfulCheck\(\s*current\.shallowHealth/,
  );
  assert.match(source, /backendHealthDiagnostic: null/);
  assert.match(
    source,
    /deriveBackendModeAfterSuccessfulCheck\(\s*checkReachableHealth,\s*current\.backendHealth/,
  );
});

test("App source checks /health before /health/deep and keeps deep failure degraded", () => {
  const source = readAssistantSource("useBackendHealth.ts");
  assert.match(source, /shallow = await getHealth\(\)/);
  assert.match(source, /const deepHealth = await getHealthDeep\(\)/);
  assert.doesNotMatch(
    source,
    /Promise\.allSettled\(\[\s*getHealth\(\),\s*getHealthDeep\(\)/,
  );
  assert.match(source, /backendMode: "degraded"/);
  assert.match(
    source,
    /Backend connected, but deep health check is degraded or still warming up\./,
  );
});

test("App source exposes production backend debug strip outside debug mode without raw secrets", () => {
  const source = readAssistantSource("WritingDiagnostics.tsx");
  assert.match(source, /production-debug-line/);
  assert.match(source, /API base URL:/);
  assert.match(source, /API config source:/);
  assert.match(source, /backendMode:/);
});

test("timeout errors map to friendly user-facing messages", () => {
  assert.equal(
    describeAnalyzeTextError(
      "Backend timeout for https://api.example.test/api/check after 30000ms",
      false,
    ),
    "Request timed out. Please try again or check backend deployment.",
  );
  assert.equal(
    describeAnalyzeTextError(
      "Backend timeout for https://api.example.test/api/check after 60000ms",
      true,
    ),
    "AI review timed out. Showing local suggestions.",
  );
});

test("App source exposes precise /api/check error messages and reset override button", () => {
  const source = readAssistantSource(
    "analysisRequest.ts",
    "WritingDiagnostics.tsx",
  );
  assert.match(
    source,
    /Browser could not reach backend\. Check CORS and VITE_API_BASE_URL\./,
  );
  assert.match(source, /Backend route \/api\/check was not found\./);
  assert.match(
    source,
    /Backend validation failed\. Request payload does not match \/api\/check schema\./,
  );
  assert.match(source, /Backend crashed during analysis\. Check Render logs\./);
  assert.match(source, /AI review timed out\. Showing local suggestions\./);
  assert.match(source, /Reset API URL override/);
});

test("latest analysis coordinator runs queued final edit after active request", async () => {
  const { createLatestAnalysisCoordinator } =
    await import("./WritingAssistant");
  const completed: number[] = [];
  let releaseA!: () => void;
  const coordinator = createLatestAnalysisCoordinator<{ requestId: number }>(
    async (snapshot) => {
      if (snapshot.requestId === 1) {
        await new Promise<void>((resolve) => {
          releaseA = resolve;
        });
      }
      completed.push(snapshot.requestId);
    },
  );

  coordinator.enqueue({ requestId: 1 });
  coordinator.enqueue({ requestId: 2 });
  coordinator.enqueue({ requestId: 3 });
  releaseA();
  await new Promise((resolve) => setTimeout(resolve, 20));

  assert.deepEqual(completed, [1, 3]);
});

test("analyzeText accepts HTTP 200 suggestions and preserves empty result count", async () => {
  const originalFetch = globalThis.fetch;
  setApiBaseUrlOverride("https://api.example.test");
  globalThis.fetch = (async () =>
    new Response(
      JSON.stringify({
        suggestions: [
          {
            id: "s1",
            category: "grammar",
            span_start: 0,
            span_end: 3,
            original_text: "আমি",
            suggested_text: "আমরা",
            confidence: 0.8,
            explanation_bn: "ব্যাকরণ",
          },
        ],
      }),
      { status: 200, headers: { "content-type": "application/json" } },
    )) as typeof fetch;

  try {
    const response = await analyzeText({ text: "আমি", mode: "standard" });
    assert.equal(response.suggestions.length, 1);
    assert.equal(response.suggestions[0]?.replacement_options[0], "আমরা");
    assert.equal(response.diagnostics?.http_status, 200);
  } finally {
    globalThis.fetch = originalFetch;
    setApiBaseUrlOverride("");
  }
});

test("analyzeText accepts HTTP 200 empty suggestions as valid empty analysis", async () => {
  const originalFetch = globalThis.fetch;
  setApiBaseUrlOverride("https://api.example.test");
  globalThis.fetch = (async () =>
    new Response(JSON.stringify({ suggestions: [] }), {
      status: 200,
      headers: { "content-type": "application/json" },
    })) as typeof fetch;

  try {
    const response = await analyzeText({ text: "আমি", mode: "standard" });
    assert.equal(response.suggestions.length, 0);
    assert.equal(response.diagnostics?.http_status, 200);
  } finally {
    globalThis.fetch = originalFetch;
    setApiBaseUrlOverride("");
  }
});

test("App source sends manual Deep AI Review as a direct backend request", () => {
  const source = readAssistantSource(
    "useAnalysisQueue.ts",
    "analysisRequest.ts",
  );
  assert.match(source, /asyncLLM: false/);
  assert.match(source, /In-memory async job polling is unsafe on Render/);
  assert.doesNotMatch(source, /pollLlmJob\(/);
  assert.doesNotMatch(source, /getLlmReviewJob/);
  assert.doesNotMatch(source, /Gemini review is running/);
});

test("inline popup and suggestion card both expose explicit deletion", async () => {
  const deletion = suggestion("delete", 3, 4, "!", "");
  const props = {
    suggestion: deletion,
    close() {},
    apply() {},
    dismiss() {},
    rewrite() {},
  };
  const html = renderToString(<InlineSuggestion {...props} />);
  assert.match(html, /<strong>Delete<\/strong>/);
  assert.match(html, /aria-label="Delete !"/);
  const absent = renderToString(
    <InlineSuggestion
      {...props}
      suggestion={{ ...deletion, replacement_options: [] }}
    />,
  );
  assert.doesNotMatch(absent, /Delete|>Apply<\/button>/);

  const applied: string[] = [];
  let tree!: ReactTestRenderer;
  await act(async () => {
    tree = create(
      <SuggestionCard
        suggestion={deletion}
        onApply={(_, value) => applied.push(value)}
        onDismiss={() => {}}
        onIgnoreForever={() => {}}
        onRewrite={() => {}}
      />,
    );
  });
  const apply = tree.root
    .findAllByType("button")
    .find((button) => button.props.children === "Apply");
  assert.ok(apply);
  await act(async () => {
    apply.props.onClick();
  });
  assert.deepEqual(applied, [""]);
  await act(async () => tree.unmount());
});

test("editor excludes mirrored text from assistive technology and supports keyboard focus and deletion", async () => {
  const deletion = suggestion("delete", 3, 4, "!", "");
  const focus: string[] = [];
  const applied: string[] = [];
  let tree!: ReactTestRenderer;
  const props = {
    text: "🙂a! বাংলা",
    suggestions: [deletion],
    isChecking: false,
    wordCount: 2,
    sourceSummary: "local" as const,
    textareaRef: React.createRef<HTMLTextAreaElement>(),
    activeId: deletion.id,
    onTextChange() {},
    onHighlight: () => focus.push("reopened"),
    onClose: () => focus.push("closed"),
    onSelectionChange() {},
    onApply: (_: Suggestion, value: string) => applied.push(value),
    onDismiss() {},
    async onRewrite() {},
  };
  await act(async () => {
    tree = create(<WritingCanvas {...props} />, {
      createNodeMock: (element) => {
        if (element.type === "textarea")
          return {
            selectionStart: 3,
            selectionEnd: 3,
            focus: () => focus.push("editor"),
          };
        if (element.props.role === "dialog") {
          return {
            querySelector: () => ({ focus: () => focus.push("suggestion") }),
          };
        }
        return null;
      },
    });
  });
  const textarea = tree.root.findByType("textarea");
  const dialog = tree.root.findByProps({ role: "dialog" });
  const mirroredText = tree.root
    .findAllByType("span")
    .find((node) => node.props.children === "🙂a");
  assert.equal(mirroredText?.props["aria-hidden"], "true");
  assert.equal(dialog.props["aria-hidden"], undefined);
  assert.equal(textarea.props["aria-keyshortcuts"], "F2");
  await act(async () => {
    textarea.props.onKeyDown({ nativeEvent: { isComposing: true }, key: "F2" });
    textarea.props.onKeyDown({
      nativeEvent: { isComposing: false },
      key: "F2",
      preventDefault() {},
    });
    dialog.props.onKeyDown({ key: "Escape", stopPropagation() {} });
    textarea.props.onSelect();
    dialog.findByProps({ "aria-label": "Delete !" }).props.onClick();
  });
  assert.deepEqual(focus, ["suggestion", "closed", "editor"]);
  assert.deepEqual(applied, [""]);
  await act(async () => tree.unmount());
});

const DRAFT = "🙂 বাংলা!";
const rewriteFixture: RewriteResponse = {
  original_text: "বাংলা!",
  target_text: "বাংলা।",
  selection_start: 2,
  selection_end: 8,
  intent: "clarity",
  options: [
    {
      id: "rewrite-option",
      label: "Fresh rewrite",
      rewritten_text: "বাংলা।",
      confidence: 0.9,
      explanation_bn: "",
      explanation_en: "Synthetic response",
      source: "fixture",
    },
  ],
  warnings: [],
};

interface PendingRequest {
  path: string;
  signal: AbortSignal | null | undefined;
  body: Record<string, unknown>;
  respond: (value: unknown) => void;
}

async function withWritingAssistant(
  assertions: (fixture: {
    tree: ReactTestRenderer;
    requests: PendingRequest[];
    runDebounce: () => void;
    unmount: () => void;
  }) => Promise<void>,
) {
  const descriptors = Object.getOwnPropertyDescriptor(globalThis, "window");
  const originalFetch = globalThis.fetch;
  const storage = new Map<string, string>();
  const timers = new Map<number, () => void>();
  let timeoutId = 0;
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: {
      location: { hostname: "localhost" },
      localStorage: {
        getItem: (key: string) => storage.get(key) ?? null,
        setItem: (key: string, value: string) => storage.set(key, value),
        removeItem: (key: string) => storage.delete(key),
      },
      setTimeout(callback: () => void) {
        timers.set(++timeoutId, callback);
        return timeoutId;
      },
      clearTimeout: (id: number) => timers.delete(id),
    },
  });
  const requests: PendingRequest[] = [];
  const json = (value: unknown) =>
    new Response(JSON.stringify(value), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  setApiBaseUrlOverride("https://api.example.test");
  globalThis.fetch = (async (url, init) => {
    const path = new URL(String(url)).pathname;
    if (path === "/health" || path === "/health/deep")
      return json({ ok: true });
    if (path === "/api/llm/debug") return json({});
    if (path === "/api/preferences") return json({ enable_rewrites: true });
    if (path === "/api/feedback") return json({});
    assert.ok(
      path === "/api/check" || path === "/api/rewrite",
      `Unexpected mock request to ${path}`,
    );
    // This transport intentionally resolves even after abort.
    return new Promise<Response>((resolve) =>
      requests.push({
        path,
        signal: init?.signal,
        body: JSON.parse(String(init?.body)),
        respond: (value) => resolve(json(value)),
      }),
    );
  }) as typeof fetch;
  let tree!: ReactTestRenderer;
  let mounted = false;
  const unmount = () => {
    if (mounted) tree.unmount();
    mounted = false;
  };
  try {
    await act(async () => {
      tree = create(<App initialText={DRAFT} documentTitle="Draft A" />);
      mounted = true;
    });
    await assertions({
      tree,
      requests,
      unmount,
      runDebounce() {
        for (const [id, run] of timers) {
          timers.delete(id);
          run();
        }
      },
    });
  } finally {
    await act(async () => {
      unmount();
      for (const request of requests) request.respond({});
    });
    globalThis.fetch = originalFetch;
    setApiBaseUrlOverride("");
    if (descriptors) Object.defineProperty(globalThis, "window", descriptors);
    else Reflect.deleteProperty(globalThis, "window");
  }
}

test("production analysis queue debounces edits, aborts superseded work and submits the newest snapshot", async () => {
  await withWritingAssistant(async ({ tree, requests, runDebounce }) => {
    const edit = (text: string) =>
      tree.root
        .findByType("textarea")
        .props.onChange({ target: { value: text } });
    await act(async () => {
      runDebounce();
    });
    const first = requests[0];
    assert.equal(first.path, "/api/check");
    assert.equal(first.body.text, DRAFT);
    await act(async () => {
      edit("নতুন একটি খসড়া।");
    });
    await act(async () => {
      edit("সর্বশেষ খসড়া।");
    });
    assert.equal(first.signal?.aborted, true);
    assert.equal(requests.length, 1);
    await act(async () => {
      runDebounce();
    });
    assert.equal(requests.length, 1);
    await act(async () => {
      first.respond({
        suggestions: [suggestion("obsolete", 3, 9, "বাংলা!", "বাংলা।")],
      });
    });
    assert.equal(requests.length, 2);
    assert.equal(requests[1].body.text, "সর্বশেষ খসড়া।");
    assert.equal(
      tree.root.findAll(
        (node) =>
          typeof node.props.className === "string" &&
          node.props.className.split(/\s+/).includes("suggestion-card"),
      ).length,
      0,
    );
    await act(async () => {
      requests[1].respond({ suggestions: [] });
    });
    const review = tree.root
      .findAllByType("button")
      .find((button) => button.props.children === "Deep AI Review");
    assert.ok(review);
    await act(async () => {
      review.props.onClick();
    });
    assert.deepEqual(requests[2].body.options, {
      includeLLM: true,
      asyncLLM: false,
      mode: "smart",
      llmMode: "review_candidates",
    });
  });
});

test("rewrite supersession survives late responses and applies Python offsets to the same UTF-16 draft", async () => {
  await withWritingAssistant(async ({ tree, requests }) => {
    const rewrite = (intent: string) =>
      void tree.root
        .findByType(WritingCanvas)
        .props.onRewrite(
          intent,
          suggestion("rewrite", 3, 9, "বাংলা!", "বাংলা।"),
        );
    await act(async () => {
      rewrite("clarity");
    });
    await act(async () => {
      rewrite("formal");
    });
    assert.equal(requests.length, 2);
    assert.equal(requests[0].signal?.aborted, true);
    assert.equal(requests[1].body.intent, "formal");
    assert.equal(requests[1].body.selection_start, 2);
    assert.equal(requests[1].body.selection_end, 8);
    await act(async () => {
      requests[1].respond(rewriteFixture);
    });
    await act(async () => {
      requests[0].respond({ ...rewriteFixture, options: [] });
    });
    const apply = tree.root
      .findAllByType("button")
      .find((button) => button.props.children === "Apply rewrite");
    assert.ok(apply);
    await act(async () => {
      apply.props.onClick();
    });
    assert.equal(tree.root.findByType("textarea").props.value, "🙂 বাংলা।");
  });
});

test("rewrite aborts on text A–B–A, same-text document switch and unmount", async () => {
  await withWritingAssistant(async ({ tree, requests, unmount }) => {
    const rewrite = () =>
      void tree.root.findByType(WritingCanvas).props.onRewrite("clarity");
    const edit = (text: string) =>
      tree.root
        .findByType("textarea")
        .props.onChange({ target: { value: text } });
    const noRewritePanel = () =>
      assert.equal(
        tree.root.findAllByProps({ "aria-label": "Rewrite options" }).length,
        0,
      );
    await act(async () => {
      rewrite();
    });
    await act(async () => {
      edit("পরিবর্তিত খসড়া");
      edit(DRAFT);
    });
    assert.equal(requests[0].signal?.aborted, true);
    await act(async () => {
      requests[0].respond(rewriteFixture);
    });
    noRewritePanel();

    await act(async () => {
      rewrite();
    });
    await act(async () =>
      tree.update(<App initialText={DRAFT} documentTitle="Draft B" />),
    );
    assert.equal(requests[1].signal?.aborted, true);
    await act(async () => {
      requests[1].respond(rewriteFixture);
    });
    noRewritePanel();

    await act(async () => {
      rewrite();
    });
    await act(async () => unmount());
    assert.equal(requests[2].signal?.aborted, true);
  });
});

test("a rewrite response cannot change a different occurrence with the same text", async () => {
  await withWritingAssistant(async ({ tree, requests }) => {
    const repeated = "🙂 বাংলা! বাংলা!";
    await act(async () =>
      tree.root
        .findByType("textarea")
        .props.onChange({ target: { value: repeated } }),
    );
    await act(async () => {
      void tree.root
        .findByType(WritingCanvas)
        .props.onRewrite(
          "clarity",
          suggestion("first", 3, 9, "বাংলা!", "বাংলা।"),
        );
    });
    await act(async () =>
      requests[0].respond({
        ...rewriteFixture,
        selection_start: 9,
        selection_end: 15,
      }),
    );
    assert.equal(
      tree.root.findAllByProps({ "aria-label": "Rewrite options" }).length,
      0,
    );
    assert.equal(tree.root.findByType("textarea").props.value, repeated);
  });
});
