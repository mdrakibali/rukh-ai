import { Button } from "@rukh/design-system";
import type { FormEvent, RefObject } from "react";
import type { WorkspaceManifest } from "@rukh/coworker-client";
import NavigationIcon from "../../WorkspaceNavigationIcon";
import VoiceDictation from "../../VoiceDictation";
import { chatSupportsSource } from "./conversationSources";

export function ConversationComposer({
  composerRef,
  draft,
  composerDisabled,
  dictating,
  toggleContext,
  selectedSources,
  chatAvailable,
  chatMode,
  setChatMode,
  groundedAvailable,
  manifest,
  selected,
  setDictating,
  replyingId,
  working,
  send,
  onStopReply,
  onTypedDraftChange,
  onDictatedDraftChange,
}: {
  composerRef: RefObject<HTMLTextAreaElement>;
  draft: string;
  composerDisabled: boolean;
  dictating: boolean;
  toggleContext(event: { currentTarget: HTMLButtonElement }): void;
  selectedSources: string[];
  chatAvailable: boolean;
  chatMode: boolean;
  setChatMode(value: boolean): void;
  groundedAvailable: boolean;
  manifest: WorkspaceManifest | null;
  selected: string;
  setDictating(value: boolean): void;
  replyingId: string;
  working: boolean;
  send(event: FormEvent<HTMLFormElement>): Promise<void>;
  onStopReply(): void;
  onTypedDraftChange(value: string): void;
  onDictatedDraftChange(value: string): void;
}) {
  return (
    <>
      <form
        className="rukh-message-composer bottom-0 mt-4 px-3 pb-2 pt-3.5 max-[900px]:mt-3 max-[600px]:p-3 sticky z-[3] w-[min(calc(100%-64px),970px)] flex-[0_0_auto] self-center rounded-[22px] border border-border bg-card focus-within:border-primary max-[900px]:w-[calc(100%-32px)] max-[600px]:w-full max-[600px]:rounded-[18px]"
        aria-label="Message composer"
        onSubmit={send}
      >
        <label className="sr-only" htmlFor="cw-conversation-message">
          New message
        </label>
        <textarea
          ref={composerRef}
          id="cw-conversation-message"
          className={`h-11 px-1 py-0 block max-h-[180px] min-h-[44px] w-full resize-y border-0 bg-transparent text-[16px] leading-[1.5] text-foreground placeholder:text-muted-foreground focus-visible:outline-none`}
          dir="auto"
          value={draft}
          minLength={1}
          maxLength={12000}
          rows={2}
          disabled={composerDisabled || dictating}
          required
          onChange={(event) => onTypedDraftChange(event.target.value)}
          onKeyDown={(event) => {
            if (
              event.key === "Enter" &&
              !event.shiftKey &&
              !event.nativeEvent.isComposing &&
              event.keyCode !== 229
            ) {
              event.preventDefault();
              if (!composerDisabled && !dictating && draft.trim())
                event.currentTarget.form?.requestSubmit();
            }
          }}
          placeholder="Ask Rukh to do something…"
        />
        <div className="min-h-10 gap-2 pt-0 flex flex-nowrap items-center">
          <Button
            type="button"
            className="rukh-design-attach gap-3 p-1.5 [&_svg]:size-5 inline-flex min-h-[40px] min-w-[40px] shrink-0 cursor-pointer items-center border-0 bg-transparent text-[12px] text-muted-foreground hover:text-foreground max-[900px]:mr-auto max-[900px]:[&_span]:hidden"
            aria-label="Attach files"
            disabled={composerDisabled}
            onClick={toggleContext}
          >
            <NavigationIcon name="plus" />
            <span>Attach files</span>
          </Button>
          {selectedSources.length > 0 && (
            <span className="min-w-0 flex-[0_1_auto] text-[10px] text-muted-foreground max-[900px]:max-w-[100px]">
              {selectedSources.length} attached · Ask Rukh for supported files
            </span>
          )}
          <details className="relative ml-auto text-[12px] text-muted-foreground">
            <summary className="p-3 cursor-pointer">Tools</summary>
            <div className="bottom-12 right-0 p-3 absolute z-[25] w-[230px] rounded-xl border border-border bg-card shadow-md">
              {chatAvailable && (
                <div
                  className="my-0 gap-1 mx-auto inline-flex shrink-0 self-start rounded-xl border border-border bg-muted p-[3px]"
                  aria-label="Message mode"
                >
                  <Button
                    type="button"
                    className="px-3.5 py-2 min-h-[38px] cursor-pointer rounded-[9px] border-0 bg-transparent text-[12px] text-muted-foreground aria-[pressed=true]:bg-card aria-[pressed=true]:text-foreground aria-[pressed=true]:shadow-sm max-[720px]:min-h-[44px]"
                    aria-pressed={chatMode}
                    disabled={composerDisabled}
                    onClick={() => setChatMode(true)}
                  >
                    Chat with Rukh
                  </Button>
                  <Button
                    type="button"
                    className="px-3.5 py-2 min-h-[38px] cursor-pointer rounded-[9px] border-0 bg-transparent text-[12px] text-muted-foreground aria-[pressed=true]:bg-card aria-[pressed=true]:text-foreground aria-[pressed=true]:shadow-sm max-[720px]:min-h-[44px]"
                    aria-pressed={!chatMode}
                    disabled={composerDisabled}
                    onClick={() => setChatMode(false)}
                  >
                    Save only
                  </Button>
                </div>
              )}
              <p className="mt-3 mb-0 text-[11px] leading-[1.6]">
                Ask Rukh reads selected supported files only. Start task
                separately for Agent actions.
              </p>
            </div>
          </details>
          <VoiceDictation
            key={selected}
            draft={draft}
            onDraftChange={onDictatedDraftChange}
            onListeningChange={setDictating}
            disabled={composerDisabled}
            compact
          />
          {replyingId && (
            <Button
              type="button"
              className="px-3 min-h-[40px] cursor-pointer rounded-lg border border-border bg-card text-[12px] text-foreground hover:bg-muted"
              onClick={onStopReply}
            >
              Stop response
            </Button>
          )}
          <Button
            className="rukh-design-send size-10 p-2.5 [&_svg]:size-5 grid shrink-0 cursor-pointer place-items-center rounded-full border-0 bg-primary text-primary-foreground hover:bg-primary-hover disabled:opacity-55"
            type="submit"
            aria-label={
              replyingId
                ? "Replying…"
                : working
                  ? "Saving…"
                  : chatMode &&
                      (!selectedSources.length ||
                        (groundedAvailable &&
                          selectedSources.every((resource_id) =>
                            chatSupportsSource({ resource_id }, manifest),
                          )))
                    ? "Send message"
                    : "Save message"
            }
            disabled={composerDisabled || dictating || !draft.trim()}
          >
            <NavigationIcon name="arrow" />
          </Button>
        </div>
      </form>
      <p className="mt-2.5 mb-0 w-[min(100%,920px)] flex-none self-center text-center text-[11px] text-muted-foreground">
        {chatMode ? "Enter to send" : "Enter to save"} · Shift + Enter for a new
        line ·{" "}
        {selectedSources.length
          ? "Selected PDFs and supported files can be cited in chat. Start task separately for actions."
          : "Start task separately for actions."}
      </p>
    </>
  );
}
