import { Button } from "@rukh/design-system";
import { useState } from "react";
import type { AssistantReply } from "@rukh/coworker-client";
import MarkdownMessage from "./MarkdownMessage";
import ReadAloudButton from "./ReadAloudButton";
import { cwErrorClass, cwMutedClass, cwTextBtnClass } from "./uiClasses";

export default function ConversationReply({
  reply,
  pending,
  error,
  retry,
  disabled,
  retryDisabled = disabled,
}: {
  reply?: AssistantReply | null;
  pending: boolean;
  error?: string;
  retry: () => void;
  disabled: boolean;
  retryDisabled?: boolean;
}) {
  const [copyStatus, setCopyStatus] = useState("");
  const complete = reply?.state === "completed";
  const generating = reply?.state === "generating";
  const hasPartialText = generating && Boolean(reply.text.trim());
  return (
    <section
      className="rukh-chat-answer mt-5 px-1 pb-5 pt-1.5"
      aria-label="Rukh AI reply"
      aria-busy={(pending || generating) && !error}
    >
      <div className="mb-3 flex items-center gap-[9px] text-[13px]">
        <span
          className="font-bold inline-grid size-[30px] place-items-center rounded-[10px] bg-primary-soft text-[14px] text-primary"
          aria-hidden="true"
        >
          R
        </span>
        <strong>Rukh AI</strong>
      </div>
      {complete ? (
        <>
          <div className="rukh-answer-text text-[14px] leading-[1.85] break-words whitespace-pre-wrap">
            <MarkdownMessage content={reply.text} />
          </div>
          {reply.context_truncated && (
            <p className={`${cwMutedClass} mt-2`}>
              This answer used the most recent messages that fit in the
              conversation context.
            </p>
          )}
          {Boolean(reply.sources?.length) && (
            <div
              className="mt-3 text-[12px] text-muted-foreground"
              aria-label="Answer sources"
            >
              <strong className="text-foreground">Sources</strong>
              <ul className="mt-1 mb-0 pl-4">
                {reply.sources!.map((source) => (
                  <li key={source.source_id}>
                    <span>{source.label}</span>{" "}
                    <small>[{source.source_id}]</small>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-2 gap-2 flex flex-wrap items-center">
            <Button
              type="button"
              className={`${cwTextBtnClass} min-h-[44px]`}
              aria-label="Copy AI reply"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(reply.text);
                  setCopyStatus("Copied");
                } catch {
                  setCopyStatus(
                    "Could not copy. Select the answer to copy it.",
                  );
                }
              }}
            >
              Copy answer
            </Button>
            <ReadAloudButton text={reply.text} disabled={disabled} />
          </div>
          <span
            className="ml-2.5 text-[11px] text-muted-foreground"
            role="status"
          >
            {copyStatus}
          </span>
        </>
      ) : error ? (
        <>
          {hasPartialText && (
            <div className="rukh-answer-text text-[14px] leading-[1.85] break-words whitespace-pre-wrap">
              <MarkdownMessage content={reply.text} />
            </div>
          )}
          <p className={cwErrorClass} role="alert">
            {error}
          </p>
          <Button
            type="button"
            className={`${cwTextBtnClass} min-h-[44px]`}
            aria-label="Retry AI reply"
            disabled={retryDisabled}
            onClick={retry}
          >
            Check reply again
          </Button>
        </>
      ) : hasPartialText ? (
        <>
          <div className="rukh-answer-text text-[14px] leading-[1.85] break-words whitespace-pre-wrap">
            <MarkdownMessage content={reply.text} />
          </div>
          {reply.context_truncated && (
            <p className={`${cwMutedClass} mt-2`}>
              This answer is using the most recent messages that fit in the
              conversation context.
            </p>
          )}
          <p className="m-0 mt-2 text-muted-foreground" role="status">
            <span className="tracking-[3px] text-primary" aria-hidden="true">
              •••
            </span>{" "}
            Rukh is replying…
          </p>
        </>
      ) : pending || generating ? (
        <p className="m-0 text-muted-foreground" role="status">
          <span className="tracking-[3px] text-primary" aria-hidden="true">
            •••
          </span>{" "}
          Rukh is replying…
        </p>
      ) : (
        <p className={cwErrorClass} role="alert">
          {reply?.error ??
            "This reply could not be completed. Send a new message to try again."}
        </p>
      )}
    </section>
  );
}
