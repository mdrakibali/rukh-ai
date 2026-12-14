import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { act, create, type ReactTestRenderer } from "react-test-renderer";
import CoworkerWorkspace from "./CoworkerWorkspace";
import BrowserWorkspace from "./BrowserWorkspace";
import {
  WorkspaceError,
  type BrowserSession,
  type CoworkerClient,
  type WorkspaceManifest,
} from "@rukh/coworker-client";

test("a delayed browser session read cannot replace the selected session", async () => {
  const previousWindow = globalThis.window;
  globalThis.window = { setInterval, clearInterval } as unknown as Window &
    typeof globalThis;
  const timestamp = "2026-12-01T00:00:00.000Z";
  const first: BrowserSession = {
    id: "first",
    purpose: "research",
    start_url: "https://example.test/first",
    allowed_origins: ["https://example.test"],
    state: "prepared",
    takeover_required: false,
    takeover_reason: null,
    cancel_requested: false,
    last_url: null,
    last_title: "First title",
    error_code: null,
    created_at: timestamp,
    updated_at: timestamp,
    expires_at: timestamp,
    execution: {
      worker_attached: false,
      network_revalidation_required: true,
      arbitrary_script_execution: false,
      downloads_enabled: false,
      page_content_trust: "untrusted",
      page_content_exposed_to_planner: false,
      takeover_frame_exposed_to_planner: false,
      authenticated_state_available: false,
      storage_state_version: 0,
      takeover_frame_available: false,
      takeover_frame_version: 0,
      takeover_frame_updated_at: null,
      takeover_live_context_available: false,
      takeover_live_context_expires_at: null,
    },
  };
  const second = {
    ...first,
    id: "second",
    start_url: "https://example.test/second",
    last_title: "Second title",
  };
  let finishFirst!: (session: BrowserSession) => void;
  const pending = new Promise<BrowserSession>((resolve) => {
    finishFirst = resolve;
  });
  let firstSignal: AbortSignal | undefined;
  const client = {
    browserSessions: async () => ({ enabled: true, sessions: [first, second] }),
    browserSession: async (id: string, signal?: AbortSignal) => {
      if (id === second.id) return second;
      firstSignal = signal;
      return pending;
    },
    browserCommands: async () => ({ commands: [] }),
  } as unknown as CoworkerClient;
  let tree: ReactTestRenderer | undefined;
  try {
    await act(async () => {
      tree = create(<BrowserWorkspace client={client} />);
    });
    assert.ok(tree);
    const saved = tree.root
      .findAllByType("button")
      .filter((item) => item.props["aria-pressed"] !== undefined);
    await act(async () => saved[1].props.onClick());
    assert.equal(firstSignal?.aborted, true);
    assert.equal(
      tree.root.findByType("bdi").children.join(""),
      second.last_title,
    );
    await act(async () => {
      finishFirst(first);
    });
    assert.equal(
      tree.root.findByType("bdi").children.join(""),
      second.last_title,
    );
  } finally {
    if (tree) await act(async () => tree?.unmount());
    globalThis.window = previousWindow;
  }
});

test("Projects view uses the approved sidebar, recent chats, account footer and Activity & context control", async () => {
  const previousWindow = globalThis.window;
  const location = {
    origin: "https://rukh.test",
    pathname: "/coworker",
    search: "?view=projects",
  };
  globalThis.window = {
    location,
    history: {
      pushState: (
        _state: unknown,
        _title: string,
        url?: string | URL | null,
      ) => {
        if (!url) return;
        const next = new URL(String(url), location.origin);
        location.pathname = next.pathname;
        location.search = next.search;
      },
      replaceState() {},
    },
    matchMedia: () => ({
      matches: false,
      addEventListener() {},
      removeEventListener() {},
      addListener() {},
      removeListener() {},
    }),
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    addEventListener() {},
    removeEventListener() {},
    requestAnimationFrame: (callback: FrameRequestCallback) =>
      setTimeout(() => callback(0), 0) as unknown as number,
    cancelAnimationFrame: (id: number) => clearTimeout(id),
    sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} },
  } as unknown as Window & typeof globalThis;

  const now = new Date().toISOString();
  const conversation = {
    id: "44444444-4444-4444-8444-444444444444",
    title: "Launch plan for Rukh",
    message_sequence: 2,
    created_at: now,
    updated_at: now,
  };
  const client = {
    me: async () => ({
      account_id: "account-test",
      workspace_name: "Anowar",
      preferences: {},
      usage: { tasks_today: 0 },
      limits: { daily_tasks: 10, upload_bytes: 1024 },
    }),
    list: async () => ({ tasks: [] }),
    documents: async () => ({ documents: [] }),
    skills: async () => ({
      skills: [],
      upload_formats: ["txt", "docx", "pdf"],
    }),
    conversations: async () => ({ items: [conversation] }),
    projects: async () => ({ items: [] }),
  } as unknown as CoworkerClient;

  let tree: ReactTestRenderer | undefined;
  try {
    await act(async () => {
      tree = create(
        <CoworkerWorkspace
          client={client}
          email="anowar@example.test"
          initialDraft="Keep this unsent Coworker draft"
          signOut={async () => undefined}
        />,
      );
    });
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
    assert.ok(
      tree!.root
        .findAllByType("h1")
        .some((node) => node.children.includes("Projects")),
    );
    assert.ok(tree!.root.findByProps({ "aria-label": "Projects workspace" }));
    assert.ok(tree!.root.findByProps({ "aria-label": "Search projects" }));
    const hasClass = (
      node: { props: Record<string, unknown> },
      token: string,
    ) =>
      typeof node.props.className === "string" &&
      node.props.className.split(/\s+/).includes(token);
    assert.equal(
      tree!.root.findAll((node) => hasClass(node, "rukh-project-create-form"))
        .length,
      0,
    );
    assert.ok(
      tree!.root
        .findAllByType("button")
        .some((node) => node.children.join("") === "+ New project"),
    );
    assert.ok(tree!.root.findByProps({ "aria-label": "Recent chats" }));
    assert.ok(
      tree!.root.findAll((node) => hasClass(node, "rukh-design-history-list"))
        .length > 0,
    );
    assert.ok(
      tree!.root
        .findAllByType("button")
        .some((node) => node.children.includes("Launch plan for Rukh")),
    );
    assert.ok(
      tree!.root.find((node) => hasClass(node, "rukh-section-context")),
    );
    assert.ok(tree!.root.findByProps({ "aria-label": "Settings" }));
    assert.ok(tree!.root.findByProps({ "aria-label": "Sign out" }));
    assert.ok(
      tree!.root
        .findAllByType("strong")
        .some((node) => node.children.includes("Anowar")),
    );
  } finally {
    if (tree) await act(async () => tree!.unmount());
    globalThis.window = previousWindow;
  }
});

test("Coworker keeps the message composer visible when workspace profile metadata is unavailable", async () => {
  const previousWindow = globalThis.window;
  globalThis.window = {
    location: { search: "" },
    matchMedia: () => ({
      matches: false,
      addEventListener() {},
      removeEventListener() {},
      addListener() {},
      removeListener() {},
    }),
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    addEventListener() {},
    removeEventListener() {},
    requestAnimationFrame: (callback: FrameRequestCallback) =>
      setTimeout(() => callback(0), 0) as unknown as number,
    cancelAnimationFrame: (id: number) => clearTimeout(id),
    sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} },
  } as unknown as Window & typeof globalThis;

  const manifest: WorkspaceManifest = {
    schema_version: 1,
    workspace_id: "workspace-test",
    workspace_name: "Workspace",
    documents: [],
    artifacts: [],
    memory: [],
    revision_sha256: "a".repeat(64),
    truncated: { documents: false, artifacts: false, memory: false },
  };
  const client = {
    me: async () => {
      throw new WorkspaceError("Workspace profile unavailable", 503);
    },
    list: async () => ({ tasks: [] }),
    documents: async () => ({ documents: [] }),
    skills: async () => ({
      skills: [
        {
          id: "report_email",
          name: "Report & email",
          description: "Prepare a report and email draft.",
          instruction: "Prepare a report.",
          output: "Report",
        },
      ],
      upload_formats: ["txt", "docx", "pdf"],
    }),
    conversations: async () => ({ items: [] }),
    workspaceManifest: async () => manifest,
    memory: async () => ({ enabled: false, facts: [] }),
  } as unknown as CoworkerClient;

  let tree: ReactTestRenderer | undefined;
  try {
    await act(async () => {
      tree = create(
        <CoworkerWorkspace
          client={client}
          email="test@example.invalid"
          signOut={async () => undefined}
        />,
      );
    });
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
    assert.ok(tree!.root.findByProps({ "aria-label": "Message composer" }));
    assert.equal(
      tree!.root.findByProps({ id: "cw-conversation-message" }).props.disabled,
      false,
    );
    assert.ok(
      tree!.root
        .findAllByProps({ role: "alert" })
        .some((node) =>
          node.children.join("").includes("Workspace profile unavailable"),
        ),
    );
  } finally {
    if (tree) await act(async () => tree!.unmount());
    globalThis.window = previousWindow;
  }
});
