import { useEffect, useMemo, useRef, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { getRukhAuthClient } from "@rukh/auth";
import { CoworkerClient } from "@rukh/coworker-client";

type EditorOwner = { userId: string | null; controller: AbortController };
const restoreError =
  "Your sign-in session could not be restored. Open Coworker and sign in again.";

export function useEditorAccount(
  enabled: boolean,
  onOwnerChange: (previous: EditorOwner) => void,
) {
  const auth = useMemo(
    () =>
      enabled
        ? getRukhAuthClient(
            import.meta.env.VITE_SUPABASE_URL,
            import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
          )
        : null,
    [enabled],
  );
  const [owner, setOwner] = useState<EditorOwner>(() => ({
    userId: null,
    controller: new AbortController(),
  }));
  const activeOwner = useRef(owner);
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(Boolean(auth));
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    if (!auth) return;
    let alive = true;
    let observedAuthEvent = false;
    const update = (next: Session | null, error = "") => {
      const previous = activeOwner.current;
      const userId = next?.user.id ?? null;
      if (previous.userId !== userId) {
        const nextOwner = { userId, controller: new AbortController() };
        activeOwner.current = nextOwner;
        previous.controller.abort();
        onOwnerChange(previous);
        setOwner(nextOwner);
      }
      setSession(next);
      setAuthLoading(false);
      setAuthError(error);
    };
    auth.auth
      .getSession()
      .then(({ data, error }) => {
        if (alive && !observedAuthEvent)
          update(data.session, error ? restoreError : "");
      })
      .catch(() => {
        if (alive && !observedAuthEvent) update(null, restoreError);
      });
    const { data } = auth.auth.onAuthStateChange((_event, next) => {
      if (!alive) return;
      observedAuthEvent = true;
      update(next);
    });
    return () => {
      alive = false;
      // In-flight requests must lose ownership even when this view is unmounted.
      activeOwner.current.controller.abort();
      activeOwner.current = { userId: null, controller: new AbortController() };
      data.subscription.unsubscribe();
    };
  }, [auth, onOwnerChange]);

  const client = useMemo(
    () =>
      auth && owner.userId
        ? new CoworkerClient(
            import.meta.env.VITE_COWORKER_API_BASE_URL ??
              (import.meta.env.DEV ? "http://127.0.0.1:8000" : "/backend"),
            async () => {
              if (activeOwner.current !== owner) return null;
              const current = (await auth.auth.getSession()).data.session;
              return activeOwner.current === owner &&
                current?.user.id === owner.userId
                ? current.access_token
                : null;
            },
          )
        : null,
    [auth, owner],
  );

  return {
    authConfigured: Boolean(auth),
    session,
    owner,
    activeOwner,
    authLoading,
    authError,
    client,
  };
}
