import { lazy, Suspense } from "react";
import RukhHome from "./RukhHome";
import { getWorkspaceAppRoute } from "./appRoutes.mjs";
import "@rukh/coworker-ui/workspace.css";
import "@rukh/coworker-ui/coworker-entry.css";
import "@rukh/coworker-ui/standalone.css";

import "@rukh/coworker-ui/approved-design.css";

const CoworkerStandalone = lazy(() => import("@rukh/coworker-ui"));
const WritingStandalone = lazy(() => import("@rukh/writing-editor"));

export default function WorkspaceShell() {
  const coworkerEnabled = import.meta.env.VITE_COWORKER_ENABLED !== "false";
  const route = getWorkspaceAppRoute(
    typeof window === "undefined" ? "/" : window.location.pathname,
    coworkerEnabled,
  );

  if (route === "coworker") {
    return (
      <Suspense
        fallback={
          <p
            className="cw-loading grid min-h-dvh place-items-center p-6 text-sm text-muted-foreground"
            role="status"
          >
            Opening Rukh AI Coworker…
          </p>
        }
      >
        <CoworkerStandalone />
      </Suspense>
    );
  }

  if (route === "writing") {
    return (
      <Suspense
        fallback={
          <p
            className="cw-loading grid min-h-dvh place-items-center p-6 text-sm text-muted-foreground"
            role="status"
          >
            Opening Rukh AI Writing Assistant…
          </p>
        }
      >
        <WritingStandalone />
      </Suspense>
    );
  }

  return <RukhHome coworkerEnabled={coworkerEnabled} />;
}
