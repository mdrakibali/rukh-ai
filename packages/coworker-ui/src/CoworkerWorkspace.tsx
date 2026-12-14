import { useEffect, useRef, useState, type FormEvent } from "react";
import type { CoworkerClient } from "@rukh/coworker-client";
import {
  WorkspaceError,
  terminal,
  type ConversationRecord,
  type CoworkerTask,
  type CoworkerView,
  type EmailDraft,
  type ResearchOptions,
  type SkillId,
  type SourceDocument,
  type WorkSkill,
  type Workspace,
} from "@rukh/coworker-client";
import {
  TaskResult,
  taskStateLabels as labels,
  taskErrorMessage as message,
} from "./features/tasks/TaskResult";
export { TaskResult } from "./features/tasks/TaskResult";
import ActionWorkspace from "./ActionWorkspace";
import AgentWorkspace from "./AgentWorkspace";
import ConversationWorkspace from "./ConversationWorkspace";
import WorkspaceNavigation from "./WorkspaceNavigation";
import PluginsWorkspace from "./PluginsWorkspace";
import ProjectWorkspace from "./ProjectWorkspace";
import FilesWorkspace from "./FilesWorkspace";
import SettingsWorkspace from "./SettingsWorkspace";
import { Button, RukhCompanionMark } from "@rukh/design-system";
import NavigationIcon from "./WorkspaceNavigationIcon";
import GoalWorkspace from "./GoalWorkspace";
import AutomationWorkspace from "./AutomationWorkspace";
import OutputLanguagePicker, { outputLanguages } from "./OutputLanguagePicker";
import BrowserWorkspace from "./BrowserWorkspace";
import FlyWorkspace from "./FlyWorkspace";
import NegotiationWorkspace from "./NegotiationWorkspace";
import TransactionWorkspace from "./TransactionWorkspace";
import { hasPendingGoogleCallback } from "./googleCallback";
import { hasPendingMicrosoftCallback } from "./microsoftCallback";
import { hasPendingLinkedInCallback } from "./linkedinCallback";
import { requestedNotificationView } from "./pushNavigation";
import { getInitialCoworkerViewFromLocation } from "./navigation.mjs";
import {
  publishCoworkerLocation,
  subscribeCoworkerLocation,
} from "./coworkerHistory";
import { AppLink } from "./appNavigation";
import {
  cwComposeClass,
  cwEmptyClass,
  cwErrorClass,
  cwEyebrowClass,
  cwFieldLabelClass,
  cwFineprintClass,
  cwHistoryItemBtnClass,
  cwHistoryListClass,
  cwInputClass,
  cwLayoutClass,
  cwNoticeClass,
  cwPrimaryBtnClass,
  cwStatusClass,
  cwTextareaClass,
  cwTextBtnClass,
} from "./uiClasses";

const originalService: WorkSkill = {
  id: "report_email",
  name: "Report & email",
  description: "Turn your sources into a report and an email draft.",
  instruction:
    "Turn these sources into a professional report and a short email sharing the key findings.",
  output: "Report, email, DOCX, PDF",
};

export default function CoworkerWorkspace({
  client,
  email,
  signOut,
  initialDraft = "",
  onInitialDraftChange,
}: {
  client: CoworkerClient;
  email: string;
  signOut: () => Promise<void>;
  initialDraft?: string;
  onInitialDraftChange?: (draft: string) => void;
}) {
  const [newChatRevision, setNewChatRevision] = useState(0);
  const [projectEntryRevision, setProjectEntryRevision] = useState(0);
  const [projectCreateMode, setProjectCreateMode] = useState(false);
  const [view, setView] = useState<CoworkerView>(() => {
    if (
      hasPendingGoogleCallback() ||
      hasPendingMicrosoftCallback() ||
      hasPendingLinkedInCallback()
    )
      return "actions";
    // An explicit Fly deep link wins over a saved, unsent Coworker draft.
    // Previously the draft forced /fly to mount Coworker instead.
    if (
      typeof window !== "undefined" &&
      String(window.location?.pathname ?? "").replace(/\/+$/, "") === "/fly"
    )
      return "sandbox";
    if (typeof window !== "undefined") {
      const explicitView = new URLSearchParams(window.location.search).get(
        "view",
      );
      const locationView = getInitialCoworkerViewFromLocation(
        window.location.pathname,
        window.location.search,
      );
      // An explicit workspace destination (including Projects after sign-in)
      // must win over a saved, unsent Coworker draft.
      if (explicitView && explicitView !== "conversations") return locationView;
      if (initialDraft.trim()) return "conversations";
      return requestedNotificationView(window.location.search) ?? locationView;
    }
    return "conversations";
  });
  const [actionDraft, setActionDraft] = useState<EmailDraft | null>(null);
  const [socialActionDraft, setSocialActionDraft] = useState<string | null>(
    null,
  );
  const [focusAgentRunId, setFocusAgentRunId] = useState<string | null>(null);
  const [focusActionId, setFocusActionId] = useState<string | null>(null);
  const [navigationOpen, setNavigationOpen] = useState(false);
  const navigationRef = useRef<HTMLElement | null>(null);
  const navigationTriggerRef = useRef<HTMLButtonElement | null>(null);
  const [workspace, setWorkspace] = useState<Workspace | null>(null);
  const [recentConversations, setRecentConversations] = useState<
    ConversationRecord[]
  >([]);
  const [recentSearch, setRecentSearch] = useState("");
  const [recentSearchOpen, setRecentSearchOpen] = useState(false);
  const [skills, setSkills] = useState<WorkSkill[]>([originalService]);
  const [uploadFormats, setUploadFormats] = useState(["txt", "docx", "pdf"]);
  const [skillId, setSkillId] = useState<SkillId>("report_email");
  const [research, setResearch] = useState<ResearchOptions>({
    query: "",
    time_range: "any",
  });
  const [history, setHistory] = useState<CoworkerTask[]>([]);
  const [documents, setDocuments] = useState<SourceDocument[]>([]);
  const [selectedDocs, setSelectedDocs] = useState<string[]>([]);
  const [selected, setSelected] = useState("");
  const [task, setTask] = useState<CoworkerTask | null>(null);
  const [instruction, setInstruction] = useState(originalService.instruction);
  const [notes, setNotes] = useState("");
  const [language, setLanguage] = useState("en");
  const [customLanguage, setCustomLanguage] = useState("");
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [connection, setConnection] = useState("");
  const [reload, setReload] = useState(0);
  const submission = useRef<{ fingerprint: string; key: string }>();
  const accountEmail = useRef(email);
  const notesInput = useRef<HTMLTextAreaElement>(null);
  const outputColumn = useRef<HTMLDivElement>(null);
  const activeSkill = skills.find((skill) => skill.id === skillId);
  const accountLabel = workspace?.workspace_name?.trim() || email;
  const recentChatItems = recentConversations
    .filter(
      (item) =>
        !recentSearch.trim() ||
        item.title
          .toLocaleLowerCase()
          .includes(recentSearch.trim().toLocaleLowerCase()),
    )
    .slice(0, 3);

  useEffect(() => {
    if (accountEmail.current === email) return;
    accountEmail.current = email;
    setView("drafts");
    setActionDraft(null);
    setSocialActionDraft(null);
    setFocusActionId(null);
    setFocusAgentRunId(null);
    setWorkspace(null);
    setSkills([originalService]);
    setUploadFormats(["txt", "docx", "pdf"]);
    setSkillId("report_email");
    setResearch({ query: "", time_range: "any" });
    setHistory([]);
    setDocuments([]);
    setSelectedDocs([]);
    setSelected("");
    setTask(null);
    setInstruction(originalService.instruction);
    setNotes("");
    setLanguage("en");
    setCustomLanguage("");
    setBusy("");
    setError("");
    setNotice("");
    setConnection("");
    submission.current = undefined;
  }, [email]);

  function navigateView(nextView: CoworkerView) {
    if (nextView === "projects") setProjectEntryRevision((value) => value + 1);
    // The Projects destination is the dashboard; creation is an explicit
    // action inside ProjectWorkspace, not the default route state.
    setProjectCreateMode(false);
    if (typeof window !== "undefined" && window.location?.origin) {
      const destination = new URL(
        nextView === "sandbox" ? "/fly" : "/coworker",
        window.location.origin,
      );
      if (nextView !== "conversations" && nextView !== "sandbox")
        destination.searchParams.set("view", nextView);
      const nextLocation = destination.pathname + destination.search;
      if (window.location.pathname + window.location.search !== nextLocation)
        publishCoworkerLocation(nextLocation);
    }
    setView(nextView);
    setNavigationOpen(false);
  }

  function openRecentConversation(conversationId: string) {
    if (typeof window !== "undefined" && window.location?.origin) {
      const destination = new URL("/coworker", window.location.origin);
      destination.searchParams.set("conversation", conversationId);
      publishCoworkerLocation(destination.pathname + destination.search);
    }
    setRecentSearch("");
    setRecentSearchOpen(false);
    setView("conversations");
    setNavigationOpen(false);
  }

  function viewTask() {
    const scroll = () => {
      outputColumn.current?.focus({ preventScroll: true });
      outputColumn.current?.scrollIntoView({ block: "start" });
    };
    if (view !== "drafts") {
      setView("drafts");
      requestAnimationFrame(scroll);
    } else scroll();
  }

  useEffect(() => {
    const controller = new AbortController();
    setError("");
    const catalog = client.skills(controller.signal).catch((error) => {
      // A Part 2 API supports only the original service. Other failures must
      // surface, especially authentication errors, rather than enabling tools.
      if (error instanceof WorkspaceError && error.status === 404)
        return {
          skills: [originalService],
          upload_formats: ["txt", "docx", "pdf"],
        };
      throw error;
    });
    Promise.all([
      client.me(controller.signal),
      client.list(controller.signal),
      client.documents(controller.signal),
      catalog,
    ])
      .then(([profile, tasks, files, catalog]) => {
        if (controller.signal.aborted) return;
        setWorkspace(profile);
        setHistory(tasks.tasks);
        setDocuments(files.documents);
        setSkills(catalog.skills);
        setUploadFormats(
          (catalog.upload_formats ?? ["txt", "docx", "pdf"]).filter((format) =>
            ["txt", "docx", "pdf", "csv", "xlsx", "pptx"].includes(format),
          ),
        );
        setSelected((current) => {
          if (current && tasks.tasks.some((item) => item.id === current))
            return current;
          let saved = "";
          try {
            saved =
              sessionStorage.getItem(
                "shuddho:coworker:" + profile.account_id,
              ) ?? "";
          } catch {
            /* Storage is optional. */
          }
          return tasks.tasks.some((item) => item.id === saved)
            ? saved
            : (tasks.tasks[0]?.id ?? "");
        });
      })
      .catch((error) => {
        if (!controller.signal.aborted) setError(message(error));
      });
    return () => controller.abort();
  }, [client, reload]);

  useEffect(() => {
    if (view === "conversations") return;
    const controller = new AbortController();
    client
      .conversations(controller.signal)
      .then(({ items }) => {
        if (!controller.signal.aborted) setRecentConversations(items);
      })
      .catch(() => {
        if (!controller.signal.aborted) setRecentConversations([]);
      });
    return () => controller.abort();
  }, [client, view]);

  useEffect(() => {
    if (!selected || !workspace) return;
    try {
      sessionStorage.setItem(
        "shuddho:coworker:" + workspace.account_id,
        selected,
      );
    } catch {
      /* Server history is authoritative. */
    }
    const controller = new AbortController();
    setTask(null);
    setConnection("");
    void client.watch(
      selected,
      controller.signal,
      (next) => {
        setTask(next);
        setHistory((previous) =>
          [next, ...previous.filter((item) => item.id !== next.id)].sort(
            (a, b) => b.created_at.localeCompare(a.created_at),
          ),
        );
      },
      (event) =>
        setTask((previous) =>
          previous?.id === selected
            ? {
                ...previous,
                state: event.state,
                phase: event.phase,
                message: event.message,
                event_sequence: event.sequence,
              }
            : previous,
        ),
      setConnection,
    );
    return () => controller.abort();
  }, [client, selected, workspace?.account_id]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (busy) return;
    setBusy("submit");
    setError("");
    setNotice("");
    const input = {
      ...(skillId === "report_email" ? {} : { skill_id: skillId }),
      instruction,
      notes,
      document_ids: selectedDocs,
      output_language: language === "custom" ? customLanguage : language,
      ...(skillId === "research" ? { research } : {}),
    };
    const fingerprint = JSON.stringify(input);
    if (submission.current?.fingerprint !== fingerprint)
      submission.current = { fingerprint, key: crypto.randomUUID() };
    try {
      const next = await client.create(input, submission.current.key);
      setTask(next);
      setSelected(next.id);
      setHistory((previous) => [
        next,
        ...previous.filter((item) => item.id !== next.id),
      ]);
      if (window.matchMedia("(max-width: 680px)").matches)
        requestAnimationFrame(viewTask);
      // Retain the key for an unchanged brief, including a lost response. A
      // deliberate revision or changed input starts a new task.
      try {
        setWorkspace(await client.me());
      } catch {
        /* Task creation already succeeded. History can refresh usage later. */
      }
    } catch (error) {
      setError(message(error));
    } finally {
      setBusy("");
    }
  }

  function revise() {
    if (!task?.input) return;
    setSkillId(task.skill_id ?? "report_email");
    setInstruction(task.instruction);
    setNotes(task.input.notes);
    setSelectedDocs(task.input.document_ids);
    setResearch(task.input.research ?? { query: "", time_range: "any" });
    if (outputLanguages.some(([code]) => code === task.output_language))
      setLanguage(task.output_language);
    else {
      setLanguage("custom");
      setCustomLanguage(task.output_language);
    }
    submission.current = undefined;
    setNotice(
      "Your original sources are ready above. Add the missing details or change the request, then create a new draft.",
    );
    notesInput.current?.focus();
    notesInput.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }

  useEffect(() => {
    if (
      !navigationOpen ||
      typeof document === "undefined" ||
      typeof window === "undefined"
    )
      return;
    const panel = navigationRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusable = () =>
      Array.from(
        panel?.querySelectorAll<HTMLElement>(
          "a[href],button:not([disabled]),input:not([disabled]),[tabindex]:not([tabindex='-1'])",
        ) ?? [],
      );
    const frame = window.requestAnimationFrame(() => focusable()[0]?.focus());
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setNavigationOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items.length) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      window.requestAnimationFrame(() => navigationTriggerRef.current?.focus());
    };
  }, [navigationOpen]);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.addEventListener !== "function"
    )
      return;
    const restoreView = (fromPop = true) => {
      const path = String(window.location.pathname ?? "").replace(/\/+$/, "");
      const isProjects =
        new URLSearchParams(window.location.search).get("view") === "projects";
      const nextView =
        path === "/fly"
          ? "sandbox"
          : getInitialCoworkerViewFromLocation(path, window.location.search);
      if (fromPop && isProjects) setProjectEntryRevision((value) => value + 1);
      setProjectCreateMode(false);
      setView(nextView);
    };
    return subscribeCoworkerLocation(restoreView);
  }, []);

  const isChat = view === "conversations";
  return (
    <main
      className={`cw-workspace rukh-cw-workspace m-0 w-full max-w-none font-sans text-foreground ${isChat ? "rukh-cw-chat p-0 flex h-dvh min-h-[480px] flex-col bg-background" : "rukh-cw-sections min-h-0 p-0 max-[900px]:px-3.5 max-[900px]:pt-3 grid h-dvh grid-cols-[auto_minmax(0,1fr)] grid-rows-[83px_minmax(0,1fr)] bg-background max-[900px]:flex max-[900px]:flex-col max-[900px]:pb-[calc(16px+env(safe-area-inset-bottom))]"}`}
    >
      <header
        className={`cw-header gap-3 flex items-center border-b border-border bg-background ${isChat ? "hidden" : "m-0 px-8 py-3 max-[900px]:min-h-16 max-[900px]:px-4 max-[900px]:py-2 col-start-2 row-start-1 min-h-[83px] justify-between max-[900px]:flex-none"}`}
      >
        <Button
          ref={navigationTriggerRef}
          className="rukh-mobile-nav-trigger [&_svg]:size-5 hidden min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl border border-border bg-card text-primary max-[900px]:inline-flex"
          type="button"
          aria-label="Open workspace navigation"
          aria-controls="rukh-cw-sidebar"
          aria-expanded={navigationOpen}
          onClick={() => setNavigationOpen(true)}
        >
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
              d="M3 5h14M3 10h14M3 15h9"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </Button>
        <div className="min-w-0">
          {!(view === "projects" && projectCreateMode) && (
            <span className={`${cwEyebrowClass} hidden`}>
              {view === "sandbox" ? "RUKH AI / FLY" : "RUKH AI / COWORKER"}
            </span>
          )}
          <h1 className="m-0 font-bold font-display text-[16px] tracking-[-0.045em] text-foreground">
            {view === "projects" && projectCreateMode
              ? "New project"
              : view === "conversations"
                ? "What are we working on?"
                : (
                    {
                      projects: "Projects",
                      library: "Files",
                      settings: "Settings",
                      actions: "Plugins",
                      goals: "Goals",
                      automations: "Automations",
                      drafts: "Files & drafts",
                      agent: "Agent activity",
                      browser: "Browser",
                      sandbox: "Fly",
                      transactions: "Transactions",
                      negotiations: "Negotiations",
                    } as Record<string, string>
                  )[view]}
          </h1>
          {!(view === "projects" && projectCreateMode) && (
            <p className="hidden">
              {view === "sandbox"
                ? "A dedicated coding environment with a multi-file explorer, source editor, isolated runtime output and Rukh Agent handoff. Repository write access and additional runtimes are not connected yet."
                : "A persistent workspace for conversations, focused work and connected tools."}
            </p>
          )}
          {selected && !(view === "projects" && projectCreateMode) && (
            <Button
              className={`${cwTextBtnClass} cw-view-task mt-3`}
              type="button"
              onClick={viewTask}
            >
              View current task <span aria-hidden="true">↓</span>
            </Button>
          )}
        </div>
        <details className="rukh-section-context relative ml-auto">
          <summary
            className="rukh-design-context gap-2 px-2 py-2.5 font-semibold [&_svg]:size-5 ml-auto flex min-h-[42px] cursor-pointer list-none items-center rounded-[10px] border border-border bg-card text-[13px] text-foreground max-[900px]:min-w-[44px] max-[900px]:border-0 max-[900px]:bg-transparent max-[900px]:p-[11px] max-[900px]:[&_span]:hidden [&_svg]:hidden max-[900px]:[&_svg]:block [&::-webkit-details-marker]:hidden"
            aria-label="Activity and context"
          >
            <span>Activity &amp; context</span>
            <NavigationIcon name="sliders" />
          </summary>
          <div
            className="right-0 p-4 absolute top-[calc(100%+8px)] z-[200] w-[min(360px,calc(100vw-24px))] rounded-xl border border-border bg-card shadow-md"
            role="region"
            aria-label="Activity and context details"
          >
            <div className="mb-2.5 gap-1 flex flex-col">
              <strong className="text-[13px] text-foreground">
                Recent activity
              </strong>
              <small className="text-[10px] text-muted-foreground">
                Your personal workspace
              </small>
            </div>
            {recentConversations.slice(0, 5).map((item) => (
              <Button
                type="button"
                className="min-w-0 gap-3 px-1.5 flex w-full cursor-pointer items-center justify-between rounded-[7px] border-0 bg-transparent py-[9px] text-left text-foreground hover:bg-muted"
                key={item.id}
                onClick={() => openRecentConversation(item.id)}
              >
                <span className="min-w-0 truncate text-[11px]">
                  {item.title}
                </span>
                <small className="shrink-0 text-[10px] text-muted-foreground">
                  {new Date(item.updated_at).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                  })}
                </small>
              </Button>
            ))}
            {recentConversations.length === 0 && (
              <p className="mt-2 mb-0 text-[11px] leading-[1.6] text-muted-foreground">
                No recent activity yet. Conversations you create will appear
                here.
              </p>
            )}
            <p className="mt-2 mb-0 pt-2.5 border-t border-border text-[11px] leading-[1.6] text-muted-foreground">
              Projects keep related conversations and files together in your
              private workspace.
            </p>
          </div>
        </details>
      </header>
      {error && (
        <div
          className={`${cwErrorClass} cw-banner mb-5 ${!isChat ? "mx-5 my-2 z-[2] col-start-2 row-start-2 self-start" : ""}`}
          role="alert"
        >
          {error}{" "}
          {!workspace && (
            <Button
              className={cwTextBtnClass}
              onClick={() => setReload((value) => value + 1)}
            >
              Try again
            </Button>
          )}
        </div>
      )}
      {notice && (
        <p
          className={`${cwNoticeClass} cw-banner mb-5 ${!isChat ? "mx-5 my-2 z-[2] col-start-2 row-start-2 self-start" : ""}`}
          role="status"
        >
          {notice}
        </p>
      )}
      <div
        className={
          "rukh-cw-shell min-w-0 " +
          (isChat
            ? "rukh-cw-shell-chat min-h-0 flex-1"
            : "max-[900px]:min-h-0 contents max-[900px]:flex max-[900px]:flex-1 max-[900px]:flex-col")
        }
      >
        {!isChat && (
          <>
            {navigationOpen && (
              <Button
                className="rukh-cw-navigation-backdrop inset-0 p-0 fixed z-[70] hidden border-0 bg-scrim max-[900px]:block"
                type="button"
                aria-label="Close workspace navigation"
                onClick={() => setNavigationOpen(false)}
              />
            )}
            <aside
              ref={navigationRef}
              id="rukh-cw-sidebar"
              className={
                "rukh-cw-sidebar rukh-design-sidebar min-h-0 gap-0 px-3 pb-5 pt-6 max-[900px]:inset-y-0 max-[900px]:left-0 [&.is-compact_.rukh-design-new]:w-11 [&.is-compact_.rukh-design-new]:px-0 [&.is-compact_.rukh-design-nav-link]:w-11 [&.is-compact_.rukh-design-nav-link]:px-0 [&.is-compact_.rukh-design-brand]:px-0 [&.is-compact_.rukh-design-nav-link]:gap-0 [&.is-compact_.rukh-design-new]:gap-0 col-start-1 row-start-1 row-end-3 flex h-full w-[248px] shrink-0 flex-col overflow-y-auto border-r border-border bg-muted motion-reduce:transition-none max-[900px]:fixed max-[900px]:z-[80] max-[900px]:h-dvh max-[900px]:w-[min(300px,88vw)] max-[900px]:transition-all max-[900px]:duration-200 [&.is-compact_.rukh-design-account]:justify-center [&.is-compact_.rukh-design-brand]:justify-center [&.is-compact_.rukh-design-brand_strong]:hidden [&.is-compact_.rukh-design-nav-link]:mx-auto [&.is-compact_.rukh-design-nav-link]:justify-center [&.is-compact_.rukh-design-nav-link]:text-[0px] [&.is-compact_.rukh-design-new]:mx-auto [&.is-compact_.rukh-design-new]:justify-center [&.is-compact_.rukh-design-new]:text-[0px] [&.is-compact_.rukh-sidebar-extra]:hidden [&.is-compact_nav]:justify-items-center " +
                (navigationOpen
                  ? "rukh-cw-sidebar-open is-open max-[900px]:translate-x-0 max-[900px]:visible"
                  : "max-[900px]:invisible max-[900px]:-translate-x-full")
              }
              aria-label="Coworker navigation"
              role={navigationOpen ? "dialog" : undefined}
              aria-modal={navigationOpen ? true : undefined}
            >
              <AppLink
                href="/coworker"
                className="rukh-design-brand mb-8 min-h-8 gap-3 px-2.5 flex items-center text-foreground no-underline"
              >
                <span className="size-8 inline-flex shrink-0 [&_.rukh-companion-mark]:size-full">
                  <RukhCompanionMark />
                </span>
                <strong className="font-bold text-[25px] tracking-[-0.6px]">
                  rukh
                  <sup className="-top-1.5 relative pl-px text-[10px] text-muted-foreground">
                    AI
                  </sup>
                </strong>
              </AppLink>
              <Button
                type="button"
                className="rukh-design-new mx-1.5 font-semibold gap-2 [&_svg]:size-4 mb-[13px] min-h-[42px] w-[calc(100%-12px)] shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-border bg-card text-[14px] text-foreground hover:bg-surface-raised"
                onClick={() => {
                  onInitialDraftChange?.("");
                  setNewChatRevision((value) => value + 1);
                  navigateView("conversations");
                }}
              >
                <NavigationIcon name="plus" /> New chat
              </Button>
              <WorkspaceNavigation
                active={view}
                settingsInFooter
                collapsible
                onNavigate={(nextView) => {
                  if (nextView === "agent") setFocusAgentRunId(null);
                  navigateView(nextView);
                }}
              />
              <section
                className="rukh-sidebar-extra mx-2 pt-2.5 mt-[22px] border-t border-border"
                aria-label="Recent chats"
              >
                <div className="gap-2 flex items-center justify-between">
                  <span className="py-3 pl-1 pr-3 font-bold block text-[10px] text-muted-foreground">
                    RECENT CHATS
                  </span>
                  <Button
                    type="button"
                    className="size-7 [&_svg]:size-4 grid cursor-pointer place-items-center rounded-[7px] border-0 bg-transparent p-[5px] text-muted-foreground hover:bg-card hover:text-foreground"
                    aria-label="Search recent chats"
                    aria-expanded={recentSearchOpen}
                    onClick={() => {
                      setRecentSearchOpen((value) => !value);
                      if (recentSearchOpen) setRecentSearch("");
                    }}
                  >
                    <NavigationIcon name="search" />
                  </Button>
                </div>
                {recentSearchOpen && (
                  <input
                    className="mb-2 mt-[3px] min-h-[34px] w-full rounded-lg border border-border bg-card px-[9px] py-[7px] text-[11px] text-foreground placeholder:text-muted-foreground max-[900px]:text-[16px]"
                    type="search"
                    aria-label="Filter recent chats"
                    placeholder="Search chats…"
                    value={recentSearch}
                    onChange={(event) => setRecentSearch(event.target.value)}
                  />
                )}
                <ul className="rukh-design-history-list m-0 gap-0.5 p-0 grid list-none">
                  {recentChatItems.map((item) => (
                    <li className="min-w-0" key={item.id}>
                      <Button
                        type="button"
                        className="min-h-8 min-w-0 block w-full cursor-pointer truncate rounded-[7px] border-0 bg-transparent px-[5px] py-[7px] text-left text-[11px] text-muted-foreground hover:bg-card hover:text-foreground"
                        title={item.title}
                        onClick={() => openRecentConversation(item.id)}
                      >
                        {item.title}
                      </Button>
                    </li>
                  ))}
                </ul>
                {recentChatItems.length === 0 && (
                  <p
                    className="m-0 px-1 text-[12px] leading-[1.7] text-muted-foreground"
                    role="status"
                  >
                    {recentSearch
                      ? "No chats match your search."
                      : "Your recent chats will appear here."}
                  </p>
                )}
              </section>
              <div className="rukh-design-account rukh-cw-account-footer mx-2 gap-1.5 mt-auto flex flex-nowrap items-center border-t border-border pt-[18px]">
                <div className="min-w-0 gap-2.5 flex max-w-full flex-1 items-center">
                  <span className="font-bold grid size-[34px] shrink-0 place-items-center rounded-full bg-primary-soft text-[13px] text-primary">
                    {accountLabel.trim().charAt(0).toUpperCase() || "A"}
                  </span>
                  <span className="rukh-sidebar-extra min-w-0">
                    <strong
                      className="block max-w-[148px] truncate text-[13px] text-foreground"
                      title={accountLabel}
                    >
                      {accountLabel}
                    </strong>
                    <small className="mt-1 block max-w-[148px] truncate text-[10px] text-muted-foreground">
                      Personal workspace
                    </small>
                  </span>
                </div>
                <Button
                  type="button"
                  className={
                    "size-8 p-1.5 grid shrink-0 cursor-pointer place-items-center rounded-lg border-0 bg-transparent text-muted-foreground hover:bg-card hover:text-primary [&_svg]:size-[18px]" +
                    (view === "settings" ? " bg-card text-primary" : "")
                  }
                  aria-label="Settings"
                  title="Settings"
                  aria-current={view === "settings" ? "page" : undefined}
                  onClick={() => navigateView("settings")}
                >
                  <NavigationIcon name="settings" />
                </Button>
                <Button
                  type="button"
                  className="size-8 p-1.5 grid shrink-0 cursor-pointer place-items-center rounded-lg border-0 bg-transparent text-muted-foreground hover:bg-card hover:text-primary [&_svg]:size-[18px]"
                  aria-label="Sign out"
                  title="Sign out"
                  disabled={Boolean(busy)}
                  onClick={async () => {
                    setBusy("signout");
                    try {
                      await signOut();
                    } catch (error) {
                      setError(message(error));
                      setBusy("");
                    }
                  }}
                >
                  <NavigationIcon name="log-out" />
                </Button>
              </div>
            </aside>
          </>
        )}
        <section
          className={`rukh-cw-content min-w-0 ${isChat ? "min-h-0 h-full" : "min-h-0 col-start-2 row-start-2 h-full overflow-auto max-[900px]:w-full max-[900px]:flex-1"} ${error || notice ? (!isChat ? "pt-16 max-[900px]:pt-0" : "") : ""}`}
          aria-label={
            view === "projects"
              ? "Projects workspace"
              : view === "sandbox"
                ? "Fly workspace"
                : "Coworker workspace"
          }
        >
          {view === "library" && <FilesWorkspace client={client} />}
          {view === "settings" && (
            <SettingsWorkspace client={client} email={email} />
          )}
          {view === "projects" && (
            <ProjectWorkspace
              key={projectEntryRevision}
              client={client}
              onCreateModeChange={setProjectCreateMode}
            />
          )}
          {view === "goals" && workspace && (
            <div className="m-8 max-[900px]:m-5">
              <GoalWorkspace
                client={client}
                openAgent={() => {
                  setFocusAgentRunId(null);
                  navigateView("agent");
                }}
                openAutomations={() => navigateView("automations")}
              />
            </div>
          )}
          {view === "automations" && workspace && (
            <div className="m-8 max-[900px]:m-5">
              <AutomationWorkspace client={client} />
            </div>
          )}
          {view === "browser" && workspace && (
            <div className="m-8 max-[900px]:m-5">
              <BrowserWorkspace client={client} />
            </div>
          )}
          {view === "sandbox" && workspace && (
            <FlyWorkspace client={client} accountId={workspace.account_id} />
          )}
          {view === "transactions" && workspace && (
            <div className="m-8 max-[900px]:m-5">
              <TransactionWorkspace
                client={client}
                reviewAction={(action) => {
                  setFocusActionId(action.id);
                  setView("actions");
                }}
              />
            </div>
          )}
          {view === "negotiations" && workspace && (
            <div className="m-8 max-[900px]:m-5">
              <NegotiationWorkspace
                client={client}
                reviewAction={(action) => {
                  setFocusActionId(action.id);
                  setView("actions");
                }}
              />
            </div>
          )}
          {view === "actions" && workspace && (
            <PluginsWorkspace
              client={client}
              openForReview={Boolean(
                focusActionId || actionDraft || socialActionDraft,
              )}
            >
              {(onConnectionsChanged) => (
                <ActionWorkspace
                  onConnectionsChanged={onConnectionsChanged}
                  client={client}
                  account={workspace.account_id}
                  emailDraft={actionDraft}
                  socialDraft={socialActionDraft}
                  focusActionId={focusActionId}
                  onFocused={() => setFocusActionId(null)}
                />
              )}
            </PluginsWorkspace>
          )}
          {view === "conversations" && (
            <ConversationWorkspace
              key={newChatRevision}
              startEmpty={newChatRevision > 0}
              client={client}
              email={email}
              signOut={async () => {
                try {
                  await signOut();
                } catch (error) {
                  setError(message(error));
                }
              }}
              initialDraft={initialDraft}
              onInitialDraftChange={onInitialDraftChange}
              onNavigate={navigateView}
              openAgent={(runId) => {
                setFocusAgentRunId(runId);
                navigateView("agent");
              }}
            />
          )}
          {view === "agent" && workspace && (
            <div className="m-8 max-[900px]:m-5">
              <AgentWorkspace
                key={focusAgentRunId ?? "recent"}
                client={client}
                focusRunId={focusAgentRunId}
                documents={documents}
                openActions={() => setView("actions")}
                reviewAction={(action) => {
                  setFocusActionId(action.id);
                  setView("actions");
                }}
              />
            </div>
          )}
          <div
            className={`${cwLayoutClass} ${view === "drafts" ? "p-8 max-[900px]:p-5" : ""}`}
            hidden={view !== "drafts"}
          >
            <section
              className={cwComposeClass}
              aria-label="Create a coworker task"
            >
              <div className="mb-[27px] flex items-start gap-[13px]">
                <span className="font-semibold rounded-lg bg-primary-soft p-[9px] text-[11px] text-primary">
                  01
                </span>
                <div>
                  <h2 className="font-semibold mt-px mb-[5px] text-[16px] tracking-[-0.025em] text-foreground">
                    Give your coworker a brief
                  </h2>
                  <p className="m-0 text-[11px] text-muted-foreground">
                    Bring the facts. Describe the outcome.
                  </p>
                </div>
              </div>
              <form className="grid gap-[19px]" onSubmit={submit}>
                {(skills.length > 1 || !activeSkill) && (
                  <div className="gap-2 font-semibold grid text-[12px] text-foreground">
                    <label htmlFor="cw-work-service">Work service</label>
                    <select
                      id="cw-work-service"
                      className={cwInputClass}
                      aria-describedby="cw-service-description"
                      value={skillId}
                      disabled={Boolean(busy)}
                      onChange={(event) => {
                        const next = skills.find(
                          (skill) => skill.id === event.target.value,
                        );
                        if (!next) return;
                        // Preserve a customized brief; replace only an untouched preset.
                        if (
                          instruction === activeSkill?.instruction ||
                          !instruction.trim()
                        )
                          setInstruction(next.instruction);
                        setSkillId(next.id);
                        submission.current = undefined;
                      }}
                    >
                      {skills.map((skill) => (
                        <option value={skill.id} key={skill.id}>
                          {skill.name}
                        </option>
                      ))}
                      {!activeSkill && (
                        <option value={skillId} disabled>
                          Service currently unavailable
                        </option>
                      )}
                    </select>
                    <span
                      id="cw-service-description"
                      className="font-normal text-[12px] leading-[1.7] text-muted-foreground"
                    >
                      {activeSkill?.description ??
                        "Choose an available service to create a new task. Your saved draft remains available."}
                    </span>
                  </div>
                )}
                <label className={cwFieldLabelClass}>
                  What would you like to create?
                  <textarea
                    className={cwTextareaClass}
                    dir="auto"
                    rows={3}
                    value={instruction}
                    minLength={3}
                    maxLength={2000}
                    required
                    onChange={(event) => setInstruction(event.target.value)}
                  />
                </label>
                {skillId === "research" && (
                  <fieldset className="cw-research-options m-0 mb-5 min-w-0 gap-3 p-4 grid rounded-xl border border-border-strong">
                    <legend className="px-1.5 font-semibold text-[13px] text-primary">
                      Web research
                    </legend>
                    <label className={cwFieldLabelClass}>
                      Public search query
                      <input
                        className={cwInputClass}
                        dir="auto"
                        value={research.query}
                        minLength={3}
                        maxLength={400}
                        required
                        aria-describedby="cw-search-help"
                        onChange={(event) =>
                          setResearch((previous) => ({
                            ...previous,
                            query: event.target.value,
                          }))
                        }
                        placeholder="For example, compare public transport options in Dhaka"
                      />
                    </label>
                    <p className={cwFineprintClass} id="cw-search-help">
                      This query is sent to our search provider. Keep private
                      details in your notes or files; those are not sent to web
                      search.
                    </p>
                    <label className={cwFieldLabelClass}>
                      Source date range
                      <select
                        className={cwInputClass}
                        value={research.time_range}
                        onChange={(event) =>
                          setResearch((previous) => ({
                            ...previous,
                            time_range: event.target
                              .value as ResearchOptions["time_range"],
                          }))
                        }
                      >
                        <option value="any">Any time</option>
                        <option value="day">Past day</option>
                        <option value="week">Past week</option>
                        <option value="month">Past month</option>
                        <option value="year">Past year</option>
                      </select>
                    </label>
                    <p className={cwFineprintClass}>
                      Research uses up to five pages. A date range excludes
                      pages without a usable publication or update date.
                    </p>
                  </fieldset>
                )}
                <label className={cwFieldLabelClass}>
                  Your notes{skillId !== "report_email" && " (optional)"}
                  <textarea
                    ref={notesInput}
                    className={cwTextareaClass}
                    dir="auto"
                    rows={8}
                    maxLength={20000}
                    value={notes}
                    required={
                      skillId === "report_email" && !selectedDocs.length
                    }
                    onChange={(event) => setNotes(event.target.value)}
                    placeholder="Paste notes, useful facts, or details you would like your coworker to use…"
                  />
                  <span className="font-normal text-right text-[10px] leading-[1.6] text-muted-foreground">
                    {notes.length.toLocaleString()} / 20,000 characters
                  </span>
                </label>
                <label className="gap-2 p-4 font-semibold grid rounded-[9px] border border-dashed border-border-strong bg-surface-raised text-[12px] text-foreground">
                  Add source files
                  <input
                    className="file:mr-2 file:px-2.5 file:py-2 max-w-full text-[11px] file:cursor-pointer file:rounded-[5px] file:border-0 file:bg-primary-soft file:text-primary"
                    type="file"
                    multiple
                    accept={uploadFormats
                      .map((format) => "." + format)
                      .join(",")}
                    disabled={
                      Boolean(busy) || selectedDocs.length >= 5 || !workspace
                    }
                    onChange={async (event) => {
                      const files = Array.from(event.currentTarget.files ?? []);
                      event.currentTarget.value = "";
                      if (files.length + selectedDocs.length > 5) {
                        setError("Use up to five source files per task.");
                        return;
                      }
                      setBusy("upload");
                      setError("");
                      try {
                        for (const file of files) {
                          const doc = await client.upload(file);
                          setDocuments((previous) => [
                            doc,
                            ...previous.filter((item) => item.id !== doc.id),
                          ]);
                          setSelectedDocs((previous) => [...previous, doc.id]);
                        }
                      } catch (error) {
                        setError(message(error));
                      } finally {
                        setBusy("");
                      }
                    }}
                  />
                  <small className="font-normal text-[10px] leading-[1.6] text-muted-foreground">
                    {busy === "upload"
                      ? "Uploading your sources…"
                      : `${uploadFormats.map((format) => (format === "pdf" ? "text-based PDF" : format.toUpperCase())).join(", ")} · Up to 8 MB each`}
                  </small>
                </label>
                {uploadFormats.includes("xlsx") && (
                  <p className={cwFineprintClass}>
                    Spreadsheets: saved values, up to 4 sheets, 200 rows and 20
                    columns. Presentations: text, notes and saved chart data, up
                    to 20 slides. Images and scans need pasted text.
                  </p>
                )}
                {selectedDocs.length > 0 && (
                  <ul
                    className="cw-file-chips m-0 p-0 flex list-none flex-wrap gap-[7px]"
                    aria-label="Selected sources"
                  >
                    {selectedDocs.map((id) => (
                      <li
                        className="min-w-0 pl-2.5 flex max-w-full items-center gap-[7px] rounded-md bg-primary-soft py-[5px] pr-[7px]"
                        key={id}
                      >
                        <span className="truncate text-[11px] text-muted-foreground">
                          {documents.find((doc) => doc.id === id)?.filename ??
                            "Saved source"}
                        </span>
                        <Button
                          type="button"
                          className="px-1 py-0.5 cursor-pointer border-0 bg-transparent text-muted-foreground hover:text-foreground"
                          aria-label={`Remove ${documents.find((doc) => doc.id === id)?.filename ?? "saved source"} from this task`}
                          disabled={Boolean(busy)}
                          onClick={() =>
                            setSelectedDocs((previous) =>
                              previous.filter((item) => item !== id),
                            )
                          }
                        >
                          ×
                        </Button>
                      </li>
                    ))}
                  </ul>
                )}
                {documents.length > 0 && (
                  <details className="text-[11px] text-muted-foreground">
                    <summary className="cursor-pointer">
                      Use a previous upload
                    </summary>
                    <div className="py-3 max-h-[150px] overflow-y-auto">
                      {documents.map((doc) => (
                        <div
                          className="gap-3 flex items-center justify-between"
                          key={doc.id}
                        >
                          <label className="gap-2 flex items-center py-[5px]">
                            <input
                              type="checkbox"
                              checked={selectedDocs.includes(doc.id)}
                              disabled={
                                Boolean(busy) ||
                                (!selectedDocs.includes(doc.id) &&
                                  selectedDocs.length >= 5)
                              }
                              onChange={(event) =>
                                setSelectedDocs((previous) =>
                                  event.target.checked
                                    ? [...previous, doc.id]
                                    : previous.filter((id) => id !== doc.id),
                                )
                              }
                            />
                            <span className="break-words">{doc.filename}</span>
                          </label>
                          <Button
                            type="button"
                            className={cwTextBtnClass}
                            disabled={Boolean(busy)}
                            aria-label={`Delete upload ${doc.filename}`}
                            onClick={async () => {
                              if (
                                !window.confirm(
                                  `Delete the uploaded file “${doc.filename}”? Existing drafts will remain.`,
                                )
                              )
                                return;
                              setBusy("delete");
                              setError("");
                              try {
                                const result = await client.deleteDocument(
                                  doc.id,
                                );
                                setSelectedDocs((previous) =>
                                  previous.filter((id) => id !== doc.id),
                                );
                                setDocuments((previous) =>
                                  previous.filter((item) => item.id !== doc.id),
                                );
                                setNotice(result.message);
                              } catch (error) {
                                setError(message(error));
                              } finally {
                                setBusy("");
                              }
                            }}
                          >
                            Delete
                          </Button>
                        </div>
                      ))}
                    </div>
                  </details>
                )}
                <OutputLanguagePicker
                  choice={language}
                  customTag={customLanguage}
                  onChoice={setLanguage}
                  onCustomTag={setCustomLanguage}
                />
                {activeSkill && skills.length > 1 && (
                  <p className="m-0 text-[11px] text-muted-foreground">
                    {activeSkill.output}
                  </p>
                )}
                <Button
                  className={cwPrimaryBtnClass}
                  type="submit"
                  disabled={
                    Boolean(busy) ||
                    !workspace ||
                    !activeSkill ||
                    (skillId === "report_email" &&
                      !notes.trim() &&
                      selectedDocs.length === 0)
                  }
                >
                  {busy === "submit"
                    ? "Starting your task…"
                    : skillId === "report_email"
                      ? "Create report & email draft"
                      : "Create draft"}
                  <span aria-hidden="true">↗</span>
                </Button>
                <p className={cwFineprintClass}>
                  Once submitted, your task continues if you close this page.
                  You review the results before using them.
                </p>
                {workspace && (
                  <p className="mb-0 -mt-[5px] text-[10px] text-muted-foreground">
                    {workspace.usage.tasks_today} of{" "}
                    {workspace.limits.daily_tasks} daily coworker tasks used
                  </p>
                )}
              </form>
            </section>
            <div
              className="min-w-0 scroll-mt-[18px]"
              ref={outputColumn}
              tabIndex={-1}
            >
              {connection && (
                <p className={cwNoticeClass} role="status">
                  {connection}
                </p>
              )}
              {task ? (
                <>
                  <TaskResult
                    key={task.id}
                    task={task}
                    client={client}
                    revise={revise}
                    prepareEmail={(draft) => {
                      setActionDraft(draft);
                      setSocialActionDraft(null);
                      setView("actions");
                    }}
                    prepareSocial={(text) => {
                      setSocialActionDraft(text);
                      setActionDraft(null);
                      setView("actions");
                    }}
                  />
                  {!terminal(task.state) && (
                    <Button
                      className={`${cwTextBtnClass} ml-1 mt-3 text-muted-foreground`}
                      type="button"
                      disabled={
                        busy === "cancel" || task.state === "cancelling"
                      }
                      onClick={async () => {
                        setBusy("cancel");
                        setError("");
                        try {
                          setTask(await client.cancel(task.id));
                        } catch (error) {
                          setError(message(error));
                        } finally {
                          setBusy("");
                        }
                      }}
                    >
                      {task.state === "cancelling"
                        ? "Stopping…"
                        : "Cancel this task"}
                    </Button>
                  )}
                </>
              ) : selected ? (
                <p
                  className="px-8 py-12 text-center text-[13px] text-muted-foreground"
                  role="status"
                >
                  Loading your task…
                </p>
              ) : (
                <section className={cwEmptyClass}>
                  <span
                    className="mb-6 font-normal text-[38px] text-primary"
                    aria-hidden="true"
                  >
                    ✦
                  </span>
                  <span className={cwEyebrowClass}>
                    From scattered notes to finished drafts
                  </span>
                  <h2 className="font-medium my-[18px] text-[29px] leading-[1.3] tracking-[-0.04em] text-foreground">
                    Make space for the work
                    <br />
                    that matters.
                  </h2>
                  <p className="m-0 mb-[26px] max-w-[280px] text-[12px] leading-[1.9] text-muted-foreground">
                    Choose the work you need, add your details, and leave with a
                    draft you can review and use.
                  </p>
                  <div className="gap-2 flex">
                    {["DOCX", "PDF", "TEXT"].map((tag) => (
                      <span
                        className="rounded-[5px] border border-border bg-primary-soft px-[9px] py-[7px] text-[9px] tracking-[0.09em] text-primary"
                        key={tag}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </section>
              )}
              {history.length > 0 && (
                <section className="cw-history mt-7">
                  <div className="px-0.5 flex items-center justify-between pb-[13px]">
                    <h2 className="m-0 font-semibold text-[13px] text-muted-foreground">
                      Recent work
                    </h2>
                    <Button
                      className={cwTextBtnClass}
                      type="button"
                      onClick={() => setReload((value) => value + 1)}
                    >
                      Refresh
                    </Button>
                  </div>
                  <ul className={cwHistoryListClass}>
                    {history.map((item, idx) => (
                      <li
                        className={idx > 0 ? "border-t border-border" : ""}
                        key={item.id}
                      >
                        <Button
                          className={cwHistoryItemBtnClass}
                          type="button"
                          aria-pressed={selected === item.id}
                          onClick={() => setSelected(item.id)}
                        >
                          <div className="min-w-0">
                            <strong className="font-medium block truncate text-[11px] text-muted-foreground">
                              {item.instruction}
                            </strong>
                            <small className="mt-1.5 block text-[9px] text-subtle">
                              {skills.find(
                                (skill) =>
                                  skill.id ===
                                  (item.skill_id ?? "report_email"),
                              )?.name ?? "Saved work"}{" "}
                              ·{" "}
                              {new Date(item.created_at).toLocaleDateString(
                                undefined,
                                { month: "short", day: "numeric" },
                              )}{" "}
                              · {item.output_language}
                            </small>
                          </div>
                          <span className={cwStatusClass(item.state)}>
                            {labels[item.state]}
                          </span>
                        </Button>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
