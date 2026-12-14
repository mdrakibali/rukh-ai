import { useState, type FormEvent, type RefObject } from "react";
import type { ConversationRecord, CoworkerView } from "@rukh/coworker-client";
import { RukhCompanionMark, ThemeToggle } from "@rukh/design-system";
import WorkspaceNavigation from "../../WorkspaceNavigation";
import { cwErrorClass, cwEyebrowClass, cwMutedClass, cwTextBtnClass } from "../../uiClasses";

export function ConversationHistoryPanel({
  panelRef, closeRef, mobilePanel, closeMobilePanel, visibleConversations, projectId, selected,
  composerDisabled, title, setTitle, startNew, create, selectConversation, onNavigate, disabled, working, error, email, signOut,
}: {
  panelRef: RefObject<HTMLElement>;
  closeRef: RefObject<HTMLButtonElement>;
  mobilePanel: "conversations" | "context" | null;
  closeMobilePanel(): void;
  visibleConversations: ConversationRecord[];
  projectId: string | null;
  selected: string;
  composerDisabled: boolean;
  title: string;
  setTitle(title: string): void;
  startNew(): void;
  create(event: FormEvent<HTMLFormElement>): Promise<void>;
  selectConversation(id: string): void;
  onNavigate(view: CoworkerView): void;
  disabled: boolean;
  working: boolean;
  error: string;
  email?: string;
  signOut?: () => void;
}) {
  const [search, setSearch] = useState("");
  const filteredConversations = visibleConversations.filter(item => item.title.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase()));
  return <aside ref={panelRef} id="rukh-conversation-list"
    className={"rukh-conversation-list flex h-full min-h-0 w-auto flex-col overflow-y-auto border-0 border-r border-border bg-muted px-3 pb-5 pt-6 max-[900px]:fixed max-[900px]:inset-y-0 max-[900px]:left-0 max-[900px]:z-[80] max-[900px]:h-dvh max-[900px]:w-[min(320px,88vw)] max-[900px]:rounded-r-[18px] max-[900px]:shadow-md max-[900px]:transition-all max-[900px]:duration-200 motion-reduce:transition-none " + (mobilePanel === "conversations" ? "rukh-mobile-panel-open max-[900px]:visible max-[900px]:translate-x-0" : "max-[900px]:invisible max-[900px]:-translate-x-[105%]")}
    aria-label="Coworker navigation and conversations"
    role={mobilePanel === "conversations" ? "dialog" : undefined}
    aria-modal={mobilePanel === "conversations" ? true : undefined}
    aria-labelledby="rukh-conversations-heading"
    aria-hidden={mobilePanel === "context" ? true : undefined}>
    <div className="rukh-design-brand mb-8 flex min-h-8 items-center gap-3 px-2.5 text-foreground"><span className="inline-flex size-8 shrink-0 [&_.rukh-companion-mark]:size-full"><RukhCompanionMark /></span><strong className="text-[25px] font-bold tracking-[-0.6px]">rukh<sup className="relative -top-1.5 pl-px text-[10px] text-muted-foreground">AI</sup></strong></div>
    <button type="button" className="rukh-design-new mx-1.5 mb-[13px] min-h-[42px] w-[calc(100%-12px)] shrink-0 rounded-[10px] border border-border bg-card text-[14px] font-semibold text-foreground cursor-pointer hover:bg-surface-raised" aria-label="New chat" disabled={composerDisabled} onClick={startNew}>+ New chat</button>
    <WorkspaceNavigation active="conversations" writingHref={selected || projectId ? "/writing?" + new URLSearchParams({ ...(selected ? { conversation: selected } : {}), ...(projectId ? { project: projectId } : {}) }) : "/writing"} onNavigate={onNavigate} />
    <div className="mb-3.5 mt-3 flex items-center justify-between gap-2 border-t border-border pt-4"><div><span className={cwEyebrowClass}>HISTORY</span><h2 id="rukh-conversations-heading" className="mt-1 mb-0 text-[12px] tracking-[-0.02em] text-foreground">Conversations</h2></div>
      <div className="inline-flex items-center gap-[7px]"><span className="grid h-[25px] min-w-[25px] place-items-center rounded-lg bg-card px-1.5 text-[10px] text-muted-foreground">{visibleConversations.length}</span>
        <button className="hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-[10px] border border-border bg-card text-[18px] leading-none text-foreground cursor-pointer max-[900px]:inline-flex" ref={mobilePanel === "conversations" ? closeRef : null}
          type="button" aria-label="Close conversations" onClick={closeMobilePanel}>×</button>
      </div>
    </div>

    {mobilePanel === "conversations" && error && <p className={cwErrorClass} role="alert">{error}</p>}
    {disabled ? <p className={cwMutedClass}>Conversations are not enabled for this workspace. Existing work is unchanged.</p> : <>
      <label className="sr-only" htmlFor="cw-conversation-search">Search conversations</label>
      <input id="cw-conversation-search" className="min-h-[44px] w-full rounded-[10px] border border-border bg-surface-raised px-3 py-2.5 text-[12px] text-foreground placeholder:text-muted-foreground max-[900px]:text-[16px]" type="search" aria-label="Search conversations"
        placeholder="Search conversations" value={search} onChange={event => setSearch(event.target.value)} />
      <form className="my-3 mb-[15px] flex gap-1.5" onSubmit={create}>
        <label className="sr-only" htmlFor="cw-conversation-title">New conversation title</label>
        <input id="cw-conversation-title" className="min-h-[40px] w-full min-w-0 rounded-[10px] border border-border bg-card px-[11px] py-[9px] text-[11px] text-foreground max-[900px]:text-[16px]" value={title} placeholder="Name a conversation…" minLength={1} maxLength={160}
          disabled={composerDisabled} onChange={event => setTitle(event.target.value)} required />
        <button type="submit" className="w-[38px] shrink-0 rounded-[10px] border-0 bg-primary text-[19px] text-primary-foreground cursor-pointer hover:bg-primary-hover disabled:opacity-55" aria-label="Create private conversation" disabled={composerDisabled || !title.trim()}>+</button>
      </form>
      <ul className="rukh-conversation-items m-0 block list-none p-0">
        {filteredConversations.map(item => <li key={item.id}>
          <button type="button" className="grid min-h-[48px] w-full gap-1 rounded-[10px] border-0 bg-transparent px-[11px] py-2.5 text-left text-foreground cursor-pointer hover:bg-card aria-[pressed=true]:bg-primary-soft" disabled={working} aria-pressed={selected === item.id} onClick={() => selectConversation(item.id)}>
            <span className="truncate text-[11px] font-bold">{item.title}</span>
            <small className="text-[9px] text-muted-foreground">{new Date(item.updated_at).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</small>
          </button>
        </li>)}
      </ul>
      {search.trim() && filteredConversations.length === 0 && <p className={cwMutedClass} role="status">No conversations match your search.</p>}
      {!search.trim() && visibleConversations.length === 0 && <p className={cwMutedClass}>{projectId ? "No chats in this project yet." : "Your private conversations will appear here."}</p>}
    </>}
    <p className="mt-3.5 mb-0 text-[9px] leading-[1.65] text-muted-foreground">Messages are private. Agent work starts only when you choose Start task.</p>
    {email && <div className="rukh-design-account mx-2 mt-auto flex flex-wrap items-center gap-2 border-t border-border pt-[18px]">
      <div className="flex min-w-0 max-w-full flex-1 items-center gap-2.5"><span className="grid size-[34px] shrink-0 place-items-center rounded-full bg-primary-soft text-[13px] font-bold text-primary">{email[0].toUpperCase()}</span><span className="min-w-0"><strong className="block max-w-[148px] truncate text-[13px] text-foreground" title={email}>{email}</strong><small className="mt-1 block max-w-[148px] truncate text-[10px] text-muted-foreground">Personal workspace</small></span></div>
      <ThemeToggle compact />
      {signOut && <button type="button" className={cwTextBtnClass} onClick={signOut}>Sign out</button>}
    </div>}
  </aside>;
}
