import { useCallback, useRef } from "react";
import type { CoworkerClient } from "@rukh/coworker-client";
import {
  handoffEditorCopy,
  saveEditorCopy,
  type EditorOrigin,
  type HandoffAttempt,
  type SaveAttempt,
} from "../../handoff";
import {
  readEditorOperation,
  writeEditorOperation,
  type SavedEditorCopy,
} from "../../persistence.mjs";

interface DraftCopySnapshot {
  userId: string;
  text: string;
  filename: string;
  origin: EditorOrigin;
  openedArtifactId: string;
  saved?: SavedEditorCopy;
  assertCurrent: () => void;
}

export function useEditorCopyAttempts() {
  const saveAttempt = useRef<SaveAttempt | null>(null);
  const handoffAttempt = useRef<HandoffAttempt | null>(null);
  const clearCopyAttempts = useCallback(() => {
    saveAttempt.current = null;
    handoffAttempt.current = null;
  }, []);

  function prepare<T extends SaveAttempt>(
    kind: "save" | "handoff",
    snapshot: DraftCopySnapshot,
    previous: { current: T | null },
    create: (fingerprint: string) => T,
  ) {
    const { userId, text, filename, origin, openedArtifactId, assertCurrent } =
      snapshot;
    assertCurrent();
    const fingerprint = JSON.stringify({
      userId,
      text,
      filename,
      origin,
      openedArtifactId,
    });
    if (previous.current?.fingerprint !== fingerprint) {
      previous.current =
        readEditorOperation<T>(
          window.sessionStorage,
          userId,
          kind,
          fingerprint,
        ) ?? create(fingerprint);
    }
    const attempt = previous.current;
    const checkpoint = () => {
      assertCurrent();
      writeEditorOperation(window.sessionStorage, userId, kind, attempt);
    };
    checkpoint();
    return { attempt, checkpoint };
  }

  return {
    clearCopyAttempts,
    saveCopy(client: CoworkerClient, snapshot: DraftCopySnapshot) {
      const { attempt, checkpoint } = prepare(
        "save",
        snapshot,
        saveAttempt,
        (fingerprint) => ({ fingerprint, uploadKey: crypto.randomUUID() }),
      );
      return saveEditorCopy(
        client,
        snapshot,
        attempt,
        checkpoint,
        snapshot.assertCurrent,
      );
    },
    handoffCopy(client: CoworkerClient, snapshot: DraftCopySnapshot) {
      const { attempt, checkpoint } = prepare(
        "handoff",
        snapshot,
        handoffAttempt,
        (fingerprint) => ({
          fingerprint,
          uploadKey: crypto.randomUUID(),
          createKey: crypto.randomUUID(),
          messageKey: crypto.randomUUID(),
        }),
      );
      return handoffEditorCopy(
        client,
        snapshot,
        attempt,
        checkpoint,
        snapshot.assertCurrent,
      );
    },
  };
}
