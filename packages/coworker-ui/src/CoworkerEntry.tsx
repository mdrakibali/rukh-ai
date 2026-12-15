import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import type { CoworkerView } from "@rukh/coworker-client";
import CoworkerWelcome from "./CoworkerWelcome";
import { publishCoworkerLocation } from "./coworkerHistory";
import { Button } from "@rukh/design-system";
import NavigationIcon from "./WorkspaceNavigationIcon";
import { MobileNavigationSheet } from "./features/navigation/components/MobileNavigationSheet";
import { SignedOutWorkspaceSidebar } from "./features/navigation/components/SignedOutWorkspaceSidebar";
import { DESKTOP_SIDEBAR_CLASS } from "./features/navigation/constants/navigation.constants";
import { useCloseNavigationOnDesktop } from "./features/navigation/hooks/useCloseNavigationOnDesktop";
import { cwErrorClass } from "./uiClasses";

type CoworkerEntryProps = {
  authConfigured: boolean;
  loading: boolean;
  draft: string;
  error: string;
  onDraftChange: (value: string) => void;
  onSubmit: () => void;
  onOpenSignIn: () => void;
  workspaceIntent?: "coworker" | "fly" | "projects";
};

export default function CoworkerEntry({
  authConfigured,
  loading,
  draft,
  error,
  onDraftChange,
  onSubmit,
  onOpenSignIn,
  workspaceIntent = "coworker",
}: CoworkerEntryProps) {
  const flyIntent = workspaceIntent === "fly";
  const projectsIntent = workspaceIntent === "projects";
  const formRef = useRef<HTMLFormElement>(null);
  const composerRef = useRef<HTMLTextAreaElement>(null);
  const [navigationOpen, setNavigationOpen] = useState(false);
  useCloseNavigationOnDesktop(setNavigationOpen);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }
  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing &&
      event.keyCode !== 229
    ) {
      event.preventDefault();
      if (!loading && draft.trim()) formRef.current?.requestSubmit();
    }
  }
  function newChat() {
    onDraftChange("");
    setNavigationOpen(false);
    composerRef.current?.focus();
  }
  function accountAccess() {
    setNavigationOpen(false);
    onOpenSignIn();
  }
  function projectsAccess() {
    setNavigationOpen(false);
    if (typeof window !== "undefined" && window.location?.origin) {
      const destination = new URL("/coworker", window.location.origin);
      destination.searchParams.set("view", "projects");
      publishCoworkerLocation(destination.pathname + destination.search, true);
    }
    onOpenSignIn();
  }
  function starter(prompt: string) {
    onDraftChange(prompt);
    composerRef.current?.focus();
  }

  const navigationActive: CoworkerView = flyIntent
    ? "sandbox"
    : projectsIntent
      ? "projects"
      : "conversations";
  const sidebarProps = {
    active: navigationActive,
    loading,
    onNewChat: newChat,
    onNavigate: (view: CoworkerView) =>
      view === "projects" ? projectsAccess() : accountAccess(),
    onAccount: accountAccess,
  };

  return (
    <MobileNavigationSheet
      open={navigationOpen}
      onOpenChange={setNavigationOpen}
      title="Workspace navigation"
      panelId="rukh-entry-navigation"
      panel={<SignedOutWorkspaceSidebar {...sidebarProps} />}
    >
      <main
        className="rukh-entry rukh-design-entry p-0 max-[900px]:min-h-0 grid h-dvh min-h-[480px] w-full grid-cols-[auto_minmax(0,1fr)] max-[900px]:flex"
        aria-label={
          flyIntent
            ? "Rukh AI Fly"
            : projectsIntent
              ? "Rukh AI Projects"
              : "Rukh AI Coworker"
        }
      >
        <aside
          id={navigationOpen ? undefined : "rukh-entry-navigation"}
          className={DESKTOP_SIDEBAR_CLASS}
          aria-label="Workspace navigation"
        >
          <SignedOutWorkspaceSidebar {...sidebarProps} />
        </aside>
        <section className="min-h-0 min-w-0 flex flex-1 flex-col max-[900px]:w-full">
          <header className="gap-3 px-8 max-[900px]:h-16 max-[900px]:gap-1 max-[900px]:px-3 flex h-[83px] shrink-0 items-center border-b border-border">
            <Button
              type="button"
              className="size-11 [&_svg]:size-5 hidden cursor-pointer place-items-center border-0 bg-transparent p-[11px] text-muted-foreground max-[900px]:grid"
              aria-label="Open navigation"
              aria-controls="rukh-entry-navigation"
              aria-expanded={navigationOpen}
              onClick={() => setNavigationOpen(true)}
            >
              <NavigationIcon name="menu" />
            </Button>
            <strong className="text-[15px] max-[900px]:text-[16px]">
              {flyIntent ? "Fly" : projectsIntent ? "Projects" : "Coworker"}
            </strong>
            <Button
              type="button"
              className="gap-2 px-2 py-2.5 font-semibold [&_svg]:size-5 ml-auto flex min-h-[42px] cursor-pointer items-center rounded-[10px] border border-border bg-card text-[13px] text-foreground max-[900px]:min-w-[44px] max-[900px]:border-0 max-[900px]:bg-transparent max-[900px]:p-[11px] max-[900px]:[&_span]:hidden [&_svg]:hidden max-[900px]:[&_svg]:block"
              onClick={onOpenSignIn}
              aria-label="Activity and context"
            >
              <span>Activity &amp; context</span>
              <NavigationIcon name="sliders" />
            </Button>
          </header>
          <div className="m-0 min-h-0 flex w-full flex-1 flex-col overflow-y-auto">
            {flyIntent ? (
              <section
                className="mx-auto flex min-h-[62vh] w-[min(760px,calc(100%-36px))] flex-col items-start justify-center gap-[17px]"
                aria-labelledby="rukh-fly-entry-title"
              >
                <span className="font-bold text-[10px] tracking-[0.15em] text-muted-foreground">
                  RUKH AI / FLY
                </span>
                <h1
                  id="rukh-fly-entry-title"
                  className="m-0 font-semibold max-w-[12ch] text-[clamp(42px,6vw,68px)] leading-[0.98] tracking-[-0.065em] text-foreground"
                >
                  Build, run and review code.
                </h1>
                <p className="m-0 max-w-[56ch] text-[16px] leading-[1.75] text-muted-foreground">
                  Open a focused development workspace for source files,
                  supported execution, isolated HTML previews and Rukh code
                  review.
                </p>
                {error && (
                  <p className={cwErrorClass} role="alert">
                    {error}
                  </p>
                )}
                <Button
                  type="button"
                  className="rukh-fly-entry-primary mt-2 px-5 font-bold min-h-[48px] cursor-pointer rounded-full border border-primary bg-primary text-[13px] text-primary-foreground hover:bg-primary-hover disabled:cursor-wait disabled:opacity-55"
                  onClick={onOpenSignIn}
                  disabled={loading}
                >
                  Sign in to open Fly
                </Button>
                <p
                  className="m-0 text-[12px] leading-[1.6] text-muted-foreground"
                  role="status"
                >
                  {loading
                    ? "Checking your account…"
                    : authConfigured
                      ? "Sign in to open your private coding workspace."
                      : "Account access is not configured for this deployment."}
                </p>
              </section>
            ) : projectsIntent ? (
              <section
                className="px-6 flex min-h-[420px] flex-1 flex-col items-center justify-center py-[clamp(36px,9vh,88px)] text-center"
                aria-labelledby="rukh-project-entry-title"
              >
                <div className="rounded-2xl mb-[18px] grid size-[54px] place-items-center bg-primary-soft text-primary [&_svg]:size-[26px]">
                  <NavigationIcon name="folder" />
                </div>
                <span className="min-h-6 px-2.5 py-1 leading-4 inline-flex items-center rounded-xl bg-primary-soft text-[11px] text-primary">
                  PROJECT WORKSPACE
                </span>
                <h1
                  id="rukh-project-entry-title"
                  className="mb-2.5 mt-5 font-semibold max-w-[640px] text-[clamp(28px,2.5vw,36px)] leading-[1.2] tracking-[-0.045em] text-foreground"
                >
                  Your projects, ready when you are.
                </h1>
                <p className="m-0 max-w-[480px] text-[14px] leading-[1.7] text-muted-foreground">
                  Sign in to create projects and keep their conversations,
                  instructions and files together.
                </p>
                {error && (
                  <p className={cwErrorClass} role="alert">
                    {error}
                  </p>
                )}
                <Button
                  type="button"
                  className="rukh-project-entry-primary mt-6 font-semibold min-h-[44px] cursor-pointer rounded-[10px] border-0 bg-primary px-[18px] py-[11px] text-[13px] text-primary-foreground hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60"
                  onClick={onOpenSignIn}
                  disabled={loading}
                >
                  Sign in to open Projects
                </Button>
                <p
                  className="mt-3 text-[11px] leading-[1.6] text-muted-foreground"
                  role="status"
                >
                  {loading
                    ? "Checking your account…"
                    : authConfigured
                      ? "Sign in to access your saved projects."
                      : "Account access is not configured for this deployment."}
                </p>
              </section>
            ) : (
              <>
                <CoworkerWelcome disabled={loading} onChoose={starter} />
                <div className="max-[900px]:pt-4 mx-auto mt-auto mb-[26px] w-[min(calc(100%-64px),970px)] pt-[22px] max-[900px]:mb-[calc(16px+env(safe-area-inset-bottom))] max-[900px]:w-[calc(100%-32px)]">
                  {error && (
                    <p className={`${cwErrorClass} mb-3`} role="alert">
                      {error}
                    </p>
                  )}
                  <form
                    ref={formRef}
                    className="rukh-entry-composer px-3 pb-2 pt-3.5 w-full rounded-[22px] border border-border bg-card max-[900px]:min-h-[112px]"
                    aria-label="Start a conversation"
                    onSubmit={submit}
                  >
                    <label className="sr-only" htmlFor="rukh-first-message">
                      Message Rukh AI
                    </label>
                    <textarea
                      ref={composerRef}
                      id="rukh-first-message"
                      className="px-1.5 py-0.5 block max-h-[180px] min-h-[44px] w-full resize-y border-0 bg-transparent text-[15px] leading-[1.5] text-foreground placeholder:text-muted-foreground focus-visible:outline-none max-[900px]:min-h-[40px] max-[900px]:text-[16px]"
                      aria-label="Message Rukh AI"
                      dir="auto"
                      rows={2}
                      maxLength={12000}
                      value={draft}
                      disabled={loading}
                      placeholder="Ask Rukh to do something…"
                      onChange={(event) => onDraftChange(event.target.value)}
                      onKeyDown={handleKeyDown}
                    />
                    <div className="gap-3 p-0 flex min-h-[42px] items-center">
                      <Button
                        type="button"
                        className="gap-3 px-1.5 [&_svg]:size-5 inline-flex min-h-[40px] cursor-pointer items-center justify-center border-0 bg-transparent text-[12px] text-muted-foreground hover:text-foreground max-[900px]:[&_span]:hidden"
                        aria-label="Attach files"
                        onClick={onOpenSignIn}
                        disabled={loading}
                      >
                        <NavigationIcon name="plus" />
                        <span>Attach files</span>
                      </Button>
                      <Button
                        type="button"
                        className="gap-3 px-1.5 mr-[30px] ml-auto inline-flex min-h-[40px] cursor-pointer items-center justify-center border-0 bg-transparent text-[12px] text-muted-foreground hover:text-foreground max-[900px]:hidden"
                        onClick={onOpenSignIn}
                        disabled={loading}
                      >
                        Tools{" "}
                        <span className="ml-2.5 text-[20px]" aria-hidden="true">
                          ›
                        </span>
                      </Button>
                      <Button
                        className="size-10 [&_svg]:size-5 grid shrink-0 cursor-pointer place-items-center rounded-full border-0 bg-primary text-primary-foreground hover:bg-primary-hover disabled:opacity-55 max-[900px]:ml-auto"
                        type="submit"
                        aria-label="Continue to sign in"
                        disabled={loading || !draft.trim()}
                      >
                        <NavigationIcon name="arrow" />
                      </Button>
                    </div>
                  </form>
                  <p
                    className="mt-3 max-[900px]:mt-2 text-center text-[11px] leading-[1.6] text-muted-foreground max-[900px]:text-[10px]"
                    role="status"
                    aria-live="polite"
                  >
                    {loading
                      ? "Checking your account…"
                      : authConfigured
                        ? "Sign in to send. Rukh asks before taking important actions."
                        : "Account access is not configured for this deployment."}
                  </p>
                </div>
              </>
            )}
          </div>
        </section>
      </main>
    </MobileNavigationSheet>
  );
}
