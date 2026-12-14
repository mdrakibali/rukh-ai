import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { Button } from "@rukh/design-system";
import {
  createBrowserSpeechRecognition,
  hasBrowserSpeechRecognition,
  resolveSpeechLanguage,
  type BrowserSpeechRecognition,
  type SpeechLanguageChoice,
  type SpeechRecognitionHost,
} from "./speech";
function browserSpeechHost(): SpeechRecognitionHost | undefined {
  if (typeof window === "undefined") return undefined;
  return window as unknown as SpeechRecognitionHost;
}

function deviceLanguage(): string {
  return typeof navigator !== "undefined" && navigator.language
    ? navigator.language
    : "en-US";
}

function MicrophoneIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <rect
        x="9"
        y="3"
        width="6"
        height="12"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3m-3 0h6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function VoiceDictation({
  draft,
  onDraftChange,
  onListeningChange,
  disabled,
  compact = false,
}: {
  compact?: boolean;
  draft: string;
  onDraftChange: (value: string) => void;
  onListeningChange?: (listening: boolean) => void;
  disabled: boolean;
}) {
  const [language, setLanguage] = useState<SpeechLanguageChoice>("device");
  const [listening, setListening] = useState(false);
  const [status, setStatus] = useState("");
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const draftRef = useRef(draft);
  const stopReasonRef = useRef<"user" | "error" | null>(null);
  const host = browserSpeechHost();
  const supported = hasBrowserSpeechRecognition(host);

  useEffect(() => {
    draftRef.current = draft;
  }, [draft]);
  useEffect(() => {
    onListeningChange?.(listening);
  }, [listening, onListeningChange]);

  function stopRecognition() {
    const recognition = recognitionRef.current;
    if (!recognition || stopReasonRef.current === "user") return;
    stopReasonRef.current = "user";
    setStatus("Stopping dictation…");
    try {
      // Keep the instance active until onend: stop() may still emit one final
      // result event, and that transcript must be appended to the draft.
      recognition.stop();
    } catch {
      try {
        recognition.abort();
      } catch {
        /* Browser already stopped. */
      }
      if (recognitionRef.current === recognition) recognitionRef.current = null;
      stopReasonRef.current = null;
      setListening(false);
      setStatus("Dictation stopped.");
    }
  }

  useEffect(() => {
    if (disabled && recognitionRef.current) stopRecognition();
  }, [disabled]);

  useEffect(
    () => () => {
      const recognition = recognitionRef.current;
      recognitionRef.current = null;
      if (recognition) {
        recognition.onresult = null;
        recognition.onerror = null;
        recognition.onend = null;
        try {
          recognition.abort();
        } catch {
          /* Browser already stopped. */
        }
      }
      onListeningChange?.(false);
    },
    [onListeningChange],
  );

  function startRecognition() {
    if (!host) {
      setStatus("Voice dictation is not available in this browser.");
      return;
    }
    let recognition: BrowserSpeechRecognition | null = null;
    try {
      recognition = createBrowserSpeechRecognition(
        host,
        resolveSpeechLanguage(language, deviceLanguage()),
        {
          onTranscript: (segment) => {
            if (!recognition || recognitionRef.current !== recognition) return;
            const current = draftRef.current;
            const separator = current && !/\s$/.test(current) ? " " : "";
            const next = current + separator + segment;
            draftRef.current = next;
            onDraftChange(next);
          },
          onError: (message) => {
            if (!recognition || recognitionRef.current !== recognition) return;
            stopReasonRef.current = "error";
            recognitionRef.current = null;
            setListening(false);
            setStatus(message);
          },
          onEnd: () => {
            if (!recognition || recognitionRef.current !== recognition) return;
            recognitionRef.current = null;
            setListening(false);
            setStatus(
              stopReasonRef.current === "user"
                ? "Dictation stopped."
                : "Dictation finished.",
            );
            stopReasonRef.current = null;
          },
        },
      );
    } catch {
      setStatus(
        "Browser speech recognition could not start. Check microphone permission and try again.",
      );
      return;
    }
    if (!recognition) {
      setStatus(
        "Voice dictation is not supported in this browser. You can continue typing.",
      );
      return;
    }

    recognitionRef.current = recognition;
    stopReasonRef.current = null;
    setListening(true);
    setStatus(
      "Listening. Your browser may process microphone audio; only the transcript enters this draft until you send it.",
    );
    try {
      recognition.start();
    } catch {
      recognitionRef.current = null;
      stopReasonRef.current = "error";
      try {
        recognition.abort();
      } catch {
        /* Browser already stopped. */
      }
      setListening(false);
      setStatus(
        "Microphone could not start. Check browser permission and try again.",
      );
    }
  }

  function changeLanguage(event: ChangeEvent<HTMLSelectElement>) {
    setLanguage(event.target.value as SpeechLanguageChoice);
    setStatus("");
  }

  const selectClasses = compact
    ? "absolute bottom-12 right-0 z-[24] min-h-[44px] min-w-[112px] max-w-[136px] rounded-full border border-border bg-card px-2.5 text-[11px] text-foreground disabled:cursor-not-allowed disabled:opacity-55 max-[720px]:text-[16px]"
    : "min-h-[44px] min-w-[112px] max-w-[136px] rounded-full border border-border bg-card px-2.5 text-[11px] text-foreground disabled:cursor-not-allowed disabled:opacity-55 max-[720px]:max-w-[124px] max-[720px]:text-[16px]";
  const btnClasses = compact
    ? "inline-flex size-10 min-h-[40px] items-center justify-center border-0 bg-transparent p-2.5 text-muted-foreground cursor-pointer hover:text-foreground disabled:cursor-not-allowed disabled:opacity-55 [&_svg]:size-4 [&_svg]:shrink-0 [&_span]:sr-only"
    : "inline-flex min-h-[44px] items-center justify-center gap-[7px] rounded-full border border-border bg-card px-[13px] text-[11px] text-foreground cursor-pointer aria-[pressed=true]:border-primary aria-[pressed=true]:bg-primary-soft disabled:cursor-not-allowed disabled:opacity-55 [&_svg]:size-4 [&_svg]:shrink-0";
  const statusClasses = compact
    ? "absolute bottom-12 right-0 z-[25] w-[240px] rounded-[10px] border border-border bg-card p-2.5 text-[11px] leading-[1.45] text-muted-foreground break-words shadow-md"
    : "flex-[1_0_100%] min-w-0 text-[11px] leading-[1.45] text-muted-foreground break-words";

  return (
    <div
      className={
        compact
          ? "gap-0 min-w-0 relative flex flex-nowrap items-center"
          : "min-w-0 max-[720px]:gap-1.5 flex flex-wrap items-center gap-[7px]"
      }
    >
      {compact ? (
        <details>
          <summary
            className="p-2 cursor-pointer list-none text-muted-foreground [&::-webkit-details-marker]:hidden"
            aria-label="Dictation language options"
          >
            ⌄
          </summary>{" "}
          <label className="sr-only" htmlFor="cw-dictation-language">
            Dictation language
          </label>
          <select
            id="cw-dictation-language"
            className={selectClasses}
            aria-label="Dictation language"
            value={language}
            disabled={disabled || listening}
            onChange={changeLanguage}
          >
            <option value="device">Device language</option>
            <option value="bn-BD">বাংলা</option>
            <option value="en-US">English</option>
          </select>
        </details>
      ) : (
        <>
          {" "}
          <label className="sr-only" htmlFor="cw-dictation-language">
            Dictation language
          </label>
          <select
            id="cw-dictation-language"
            className={selectClasses}
            aria-label="Dictation language"
            value={language}
            disabled={disabled || listening}
            onChange={changeLanguage}
          >
            <option value="device">Device language</option>
            <option value="bn-BD">বাংলা</option>
            <option value="en-US">English</option>
          </select>
        </>
      )}
      <Button
        type="button"
        className={btnClasses}
        aria-label={
          listening ? "Stop voice dictation" : "Start voice dictation"
        }
        aria-pressed={listening}
        disabled={disabled || !supported}
        title={
          supported
            ? listening
              ? "Stop dictation"
              : "Dictate. Your browser may process microphone audio."
            : "Voice dictation is not supported in this browser"
        }
        onClick={() => {
          if (listening) stopRecognition();
          else startRecognition();
        }}
      >
        <MicrophoneIcon />
        <span>{listening ? "Stop" : "Dictate"}</span>
      </Button>
      {status ? (
        <span className={statusClasses} role="status" aria-live="polite">
          {status}
        </span>
      ) : !supported && !compact ? (
        <span className={statusClasses} role="status">
          Voice dictation is not supported in this browser.
        </span>
      ) : null}
    </div>
  );
}
