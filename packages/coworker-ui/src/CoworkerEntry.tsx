import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import CoworkerWelcome from "./CoworkerWelcome";
import { RukhCompanionMark, ThemeToggle } from "@rukh/design-system";
import NavigationIcon from "./WorkspaceNavigationIcon";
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

export default function CoworkerEntry({ authConfigured, loading, draft, error, onDraftChange, onSubmit, onOpenSignIn, workspaceIntent = "coworker" }: CoworkerEntryProps) {
  const flyIntent = workspaceIntent === "fly";
  const projectsIntent = workspaceIntent === "projects";
  const formRef = useRef<HTMLFormElement>(null);
  const composerRef = useRef<HTMLTextAreaElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const [navigationOpen, setNavigationOpen] = useState(false);

  useEffect(() => {
    if (!navigationOpen || typeof document === "undefined") return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusable = () => Array.from(drawerRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []);
    focusable()[0]?.focus();
    function keydown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") { event.preventDefault(); setNavigationOpen(false); }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items.length) { event.preventDefault(); return; }
      if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items.at(-1)?.focus(); }
      else if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventDefault(); items[0]?.focus(); }
    }
    document.addEventListener("keydown", keydown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", keydown);
      menuRef.current?.focus();
    };
  }, [navigationOpen]);

  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); onSubmit(); }
  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing && event.keyCode !== 229) {
      event.preventDefault();
      if (!loading && draft.trim()) formRef.current?.requestSubmit();
    }
  }
  function newChat() { onDraftChange(""); setNavigationOpen(false); composerRef.current?.focus(); }
  function accountAccess() { setNavigationOpen(false); onOpenSignIn(); }
  function projectsAccess() {
    setNavigationOpen(false);
    if (typeof window !== "undefined" && window.history?.replaceState) {
      const destination = new URL("/coworker", window.location.origin);
      destination.searchParams.set("view", "projects");
      window.history.replaceState({}, "", destination.pathname + destination.search);
    }
    onOpenSignIn();
  }
  function starter(prompt: string) { onDraftChange(prompt); composerRef.current?.focus(); }

  return <main className="rukh-entry rukh-design-entry grid h-dvh min-h-[480px] w-full grid-cols-[248px_minmax(0,1fr)] p-0 max-[900px]:flex max-[900px]:min-h-0" aria-label={flyIntent ? "Rukh AI Fly" : projectsIntent ? "Rukh AI Projects" : "Rukh AI Coworker"}>
    {navigationOpen && <button type="button" className="rukh-design-backdrop fixed inset-0 z-[85] hidden border-0 bg-scrim p-0 max-[900px]:block" aria-label="Close navigation" onClick={() => setNavigationOpen(false)} />}
    <aside ref={drawerRef} id="rukh-entry-navigation" className={"rukh-design-sidebar flex min-h-0 min-w-0 flex-col overflow-y-auto border-r border-border bg-muted px-3 pb-5 pt-6 max-[900px]:fixed max-[900px]:inset-y-0 max-[900px]:left-0 max-[900px]:z-[90] max-[900px]:h-dvh max-[900px]:w-[min(320px,88vw)] max-[900px]:transition-all max-[900px]:duration-150 motion-reduce:transition-none " + (navigationOpen ? "is-open max-[900px]:visible max-[900px]:translate-x-0" : "max-[900px]:invisible max-[900px]:-translate-x-full")}
      role={navigationOpen ? "dialog" : undefined} aria-modal={navigationOpen ? true : undefined} aria-label="Workspace navigation">
      <a href="/coworker" className="rukh-design-brand mb-8 flex min-h-8 items-center gap-3 px-2.5 text-foreground no-underline"><span className="inline-flex size-8 shrink-0 [&_.rukh-companion-mark]:size-full"><RukhCompanionMark /></span><strong className="text-[25px] font-bold tracking-[-0.6px]">rukh<sup className="relative -top-1.5 pl-px text-[10px] text-muted-foreground">AI</sup></strong></a>
      <button type="button" className="rukh-design-new mx-1.5 mb-[13px] min-h-[42px] w-[calc(100%-12px)] shrink-0 rounded-[10px] border border-border bg-card text-[14px] font-semibold text-foreground cursor-pointer hover:bg-surface-raised" aria-label="New chat" onClick={newChat}>+ New chat</button>
      <nav aria-label="Primary workspace navigation">
        {(() => {
          const navClass = (isActive: boolean) =>
            `rukh-design-nav-link flex items-center gap-[15px] w-full min-h-[40px] mb-[6px] px-3 py-[10px] border-0 rounded-[9px] text-left text-[14px] no-underline cursor-pointer transition-colors duration-150 [&_svg]:size-[19px] [&_svg]:shrink-0 ${isActive ? "is-active bg-primary-soft text-primary font-semibold [&_svg]:text-primary" : "bg-transparent text-foreground hover:bg-primary-soft [&_svg]:text-muted-foreground"}`;
          return <>
            <a href="/coworker" className={navClass(!flyIntent && !projectsIntent)} aria-current={!flyIntent && !projectsIntent ? "page" : undefined}><NavigationIcon name="chat" />Coworker</a>
            <a href="/fly" className={navClass(flyIntent)} aria-current={flyIntent ? "page" : undefined}><NavigationIcon name="terminal" />Fly</a>
            <a href="/writing" className={navClass(false)}><NavigationIcon name="file-text" />Writing Assistant</a>
            <button type="button" className={navClass(projectsIntent)} aria-current={projectsIntent ? "page" : undefined} onClick={projectsAccess} disabled={loading} title="Sign in to open Projects"><NavigationIcon name="folder" />Projects</button>
            <button type="button" className={navClass(false)} onClick={accountAccess}><NavigationIcon name="grid" />Plugins</button>
          </>;
        })()}
      </nav>
      <nav className="mt-7 [&_.rukh-design-nav-link]:min-h-[34px] [&_.rukh-design-nav-link]:mb-[5px] [&_.rukh-design-nav-link]:text-[13px]" aria-label="Workspace tools">
        <span className="block p-3 text-[10px] font-bold text-muted-foreground">WORKSPACE</span>
        {[["file-text", "Files"], ["target", "Goals"], ["clock", "Automations"]].map(([icon, label]) => <button key={label} type="button" className="rukh-design-nav-link flex items-center gap-[15px] w-full min-h-[40px] mb-[6px] px-3 py-[10px] border-0 rounded-[9px] bg-transparent text-foreground text-left text-[14px] no-underline cursor-pointer transition-colors duration-150 hover:bg-primary-soft [&_svg]:size-[19px] [&_svg]:shrink-0 [&_svg]:text-muted-foreground" onClick={accountAccess}><NavigationIcon name={icon} />{label}</button>)}
      </nav>
      <a className="mx-3 mt-2 text-[11px] text-muted-foreground no-underline hover:text-foreground" href="/workspaces">All workspaces</a>
      <section className="mx-2 mt-[22px] border-t border-border pt-2.5" aria-label="Recent chats"><span className="block py-3 pl-1 pr-3 text-[10px] font-bold text-muted-foreground">RECENT CHATS</span><p className="m-0 px-1 text-[12px] leading-[1.7] text-muted-foreground">Sign in to see your conversations.</p></section>
      <div className="rukh-design-account mx-2 mt-auto flex flex-wrap items-center gap-2 border-t border-border pt-[18px]">
        <button type="button" className="flex min-w-0 max-w-full flex-1 items-center gap-2.5 border-0 bg-transparent p-0 text-left text-foreground cursor-pointer" aria-label="Sign in" onClick={accountAccess} disabled={loading}>
          <span className="grid size-[34px] shrink-0 place-items-center rounded-full bg-primary-soft text-[13px] font-bold text-primary">R</span>
          <span className="min-w-0"><strong className="block max-w-[148px] truncate text-[13px]">Sign in</strong><small className="mt-1 block max-w-[148px] truncate text-[10px] text-muted-foreground">Your personal workspace</small></span>
        </button>
        <ThemeToggle compact />
      </div>
    </aside>
    <section className="flex min-h-0 min-w-0 flex-1 flex-col max-[900px]:w-full" aria-hidden={navigationOpen ? true : undefined}>
      <header className="flex h-[83px] shrink-0 items-center gap-3 border-b border-border px-8 max-[900px]:h-16 max-[900px]:gap-1 max-[900px]:px-3">
        <button ref={menuRef} type="button" className="hidden size-11 place-items-center border-0 bg-transparent p-[11px] text-muted-foreground cursor-pointer [&_svg]:size-5 max-[900px]:grid" aria-label="Open navigation" aria-controls="rukh-entry-navigation" aria-expanded={navigationOpen} onClick={() => setNavigationOpen(true)}><NavigationIcon name="menu" /></button>
        <strong className="text-[15px] max-[900px]:text-[16px]">{flyIntent ? "Fly" : projectsIntent ? "Projects" : "Coworker"}</strong>
        <button type="button" className="ml-auto flex min-h-[42px] items-center gap-2 rounded-[10px] border border-border bg-card px-2 py-2.5 text-[13px] font-semibold text-foreground cursor-pointer [&_svg]:hidden [&_svg]:size-5 max-[900px]:min-w-[44px] max-[900px]:border-0 max-[900px]:bg-transparent max-[900px]:p-[11px] max-[900px]:[&_span]:hidden max-[900px]:[&_svg]:block" onClick={onOpenSignIn} aria-label="Activity and context"><span>Activity &amp; context</span><NavigationIcon name="sliders" /></button>
      </header>
      <div className="m-0 flex min-h-0 w-full flex-1 flex-col overflow-y-auto">
        {flyIntent ? <section className="mx-auto flex min-h-[62vh] w-[min(760px,calc(100%-36px))] flex-col items-start justify-center gap-[17px]" aria-labelledby="rukh-fly-entry-title">
          <span className="text-[10px] font-bold tracking-[0.15em] text-muted-foreground">RUKH AI / FLY</span>
          <h1 id="rukh-fly-entry-title" className="m-0 max-w-[12ch] text-[clamp(42px,6vw,68px)] font-semibold leading-[0.98] tracking-[-0.065em] text-foreground">Build, run and review code.</h1>
          <p className="m-0 max-w-[56ch] text-[16px] leading-[1.75] text-muted-foreground">Open a focused development workspace for source files, supported execution, isolated HTML previews and Rukh code review.</p>
          {error && <p className={cwErrorClass} role="alert">{error}</p>}
          <button type="button" className="rukh-fly-entry-primary mt-2 min-h-[48px] rounded-full border border-primary bg-primary px-5 text-[13px] font-bold text-primary-foreground cursor-pointer hover:bg-primary-hover disabled:cursor-wait disabled:opacity-55" onClick={onOpenSignIn} disabled={loading}>Sign in to open Fly</button>
          <p className="m-0 text-[12px] leading-[1.6] text-muted-foreground" role="status">{loading ? "Checking your account…" : authConfigured ? "Sign in to open your private coding workspace." : "Account access is not configured for this deployment."}</p>
        </section> : projectsIntent ? <section className="flex min-h-[420px] flex-1 flex-col items-center justify-center px-6 py-[clamp(36px,9vh,88px)] text-center" aria-labelledby="rukh-project-entry-title">
          <div className="mb-[18px] grid size-[54px] place-items-center rounded-2xl bg-primary-soft text-primary [&_svg]:size-[26px]"><NavigationIcon name="folder" /></div>
          <span className="inline-flex min-h-6 items-center rounded-xl bg-primary-soft px-2.5 py-1 text-[11px] leading-4 text-primary">PROJECT WORKSPACE</span>
          <h1 id="rukh-project-entry-title" className="mb-2.5 mt-5 max-w-[640px] text-[clamp(28px,2.5vw,36px)] font-semibold leading-[1.2] tracking-[-0.045em] text-foreground">Your projects, ready when you are.</h1>
          <p className="m-0 max-w-[480px] text-[14px] leading-[1.7] text-muted-foreground">Sign in to create projects and keep their conversations, instructions and files together.</p>
          {error && <p className={cwErrorClass} role="alert">{error}</p>}
          <button type="button" className="rukh-project-entry-primary mt-6 min-h-[44px] rounded-[10px] border-0 bg-primary px-[18px] py-[11px] text-[13px] font-semibold text-primary-foreground cursor-pointer hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60" onClick={onOpenSignIn} disabled={loading}>Sign in to open Projects</button>
          <p className="mt-3 text-[11px] leading-[1.6] text-muted-foreground" role="status">{loading ? "Checking your account…" : authConfigured ? "Sign in to access your saved projects." : "Account access is not configured for this deployment."}</p>
        </section> : <>
          <CoworkerWelcome disabled={loading} onChoose={starter} />
          <div className="mx-auto mb-[26px] mt-auto w-[min(calc(100%-64px),970px)] pt-[22px] max-[900px]:mb-[calc(16px+env(safe-area-inset-bottom))] max-[900px]:w-[calc(100%-32px)] max-[900px]:pt-4">
            {error && <p className={`${cwErrorClass} mb-3`} role="alert">{error}</p>}
            <form ref={formRef} className="rukh-entry-composer w-full rounded-[22px] border border-border bg-card px-3 pb-2 pt-3.5 max-[900px]:min-h-[112px]" aria-label="Start a conversation" onSubmit={submit}>
              <label className="sr-only" htmlFor="rukh-first-message">Message Rukh AI</label>
              <textarea ref={composerRef} id="rukh-first-message" className="block min-h-[44px] max-h-[180px] w-full resize-y border-0 bg-transparent px-1.5 py-0.5 text-[15px] leading-[1.5] text-foreground placeholder:text-muted-foreground focus-visible:outline-none max-[900px]:min-h-[40px] max-[900px]:text-[16px]" aria-label="Message Rukh AI" dir="auto" rows={2} maxLength={12000} value={draft} disabled={loading} placeholder="Ask Rukh to do something…" onChange={event => onDraftChange(event.target.value)} onKeyDown={handleKeyDown} />
              <div className="flex min-h-[42px] items-center gap-3 p-0">
                <button type="button" className="inline-flex min-h-[40px] items-center justify-center gap-3 border-0 bg-transparent px-1.5 text-[12px] text-muted-foreground cursor-pointer hover:text-foreground [&_svg]:size-5 max-[900px]:[&_span]:hidden" aria-label="Attach files" onClick={onOpenSignIn} disabled={loading}><NavigationIcon name="plus" /><span>Attach files</span></button>
                <button type="button" className="ml-auto mr-[30px] inline-flex min-h-[40px] items-center justify-center gap-3 border-0 bg-transparent px-1.5 text-[12px] text-muted-foreground cursor-pointer hover:text-foreground max-[900px]:hidden" onClick={onOpenSignIn} disabled={loading}>Tools <span className="ml-2.5 text-[20px]" aria-hidden="true">›</span></button>
                <button className="grid size-10 shrink-0 place-items-center rounded-full border-0 bg-primary text-primary-foreground cursor-pointer hover:bg-primary-hover disabled:opacity-55 [&_svg]:size-5 max-[900px]:ml-auto" type="submit" aria-label="Continue to sign in" disabled={loading || !draft.trim()}><NavigationIcon name="arrow" /></button>
              </div>
            </form>
            <p className="mt-3 text-center text-[11px] leading-[1.6] text-muted-foreground max-[900px]:mt-2 max-[900px]:text-[10px]" role="status" aria-live="polite">{loading ? "Checking your account…" : authConfigured ? "Sign in to send. Rukh asks before taking important actions." : "Account access is not configured for this deployment."}</p>
          </div>
        </>}
      </div>
    </section>
  </main>;
}
