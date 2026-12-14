import { useEffect, useMemo, useState } from "react";
import type { BrowserSession, CoworkerClient } from "@rukh/coworker-client";

export function useBrowserTakeoverFrame(
  client: CoworkerClient,
  session: BrowserSession | null,
  onFailure: (error: unknown) => void,
) {
  const id = session?.id;
  const version = session?.execution.takeover_frame_version;
  const available = Boolean(
    session?.takeover_required && session.execution.takeover_frame_available,
  );
  const scope = useMemo(
    () => ({ id, version, available, client }),
    [id, version, available, client],
  );
  const [frame, setFrame] = useState<{
    scope: typeof scope;
    url: string;
  } | null>(null);

  useEffect(() => {
    if (!scope.id || !scope.available) return;
    const controller = new AbortController();
    let objectUrl = "";
    scope.client
      .browserTakeoverFrame(scope.id, controller.signal)
      .then((blob) => {
        if (controller.signal.aborted) return;
        objectUrl = URL.createObjectURL(blob);
        setFrame({ scope, url: objectUrl });
      })
      .catch((error) => {
        if (!controller.signal.aborted) onFailure(error);
      });
    return () => {
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [scope, onFailure]);

  return frame?.scope === scope ? frame.url : "";
}
