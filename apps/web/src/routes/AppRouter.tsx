import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import {
  AlignRouterWithWindow,
  AppRouteOwner,
  CoworkerHistoryBridge,
  WEB_APP_PATHS,
} from "@rukh/coworker-ui/router";
import { providerCallbackCaptured } from "@rukh/coworker-ui/oauth-callbacks";
import RukhHome from "@/RukhHome";
import "@rukh/coworker-ui/workspace.css";
import "@rukh/coworker-ui/coworker-entry.css";
import "@rukh/coworker-ui/standalone.css";
import "@rukh/coworker-ui/approved-design.css";

const CoworkerStandalone = lazy(() => import("@rukh/coworker-ui"));
const WritingStandalone = lazy(() => import("@rukh/writing-editor"));
const DevFormFixture = import.meta.env.DEV
  ? lazy(() => import("../FormFixture"))
  : null;

function Loading({ label }: { label: string }) {
  return (
    <p
      className="cw-loading grid min-h-dvh place-items-center p-6 text-sm text-muted-foreground"
      role="status"
    >
      {label}
    </p>
  );
}

function CoworkerRoute() {
  return (
    <Suspense fallback={<Loading label="Opening Rukh AI Coworker…" />}>
      <CoworkerStandalone />
    </Suspense>
  );
}

function WritingRoute() {
  return (
    <Suspense fallback={<Loading label="Opening Rukh AI Writing Assistant…" />}>
      <WritingStandalone />
    </Suspense>
  );
}

export function AppRoutes({ coworkerEnabled }: { coworkerEnabled: boolean }) {
  const openCoworker = coworkerEnabled || providerCallbackCaptured();
  return (
    <Routes>
      <Route
        path="/"
        element={
          openCoworker ? (
            <CoworkerRoute />
          ) : (
            <RukhHome coworkerEnabled={false} />
          )
        }
      />
      <Route
        path="/workspaces/*"
        element={<RukhHome coworkerEnabled={coworkerEnabled} />}
      />
      <Route path="/writing" element={<WritingRoute />} />
      <Route path="/coworker" element={<CoworkerRoute />} />
      <Route path="/coworker/*" element={<CoworkerRoute />} />
      <Route path="/fly" element={<CoworkerRoute />} />
      <Route path="/oauth/google/callback" element={<CoworkerRoute />} />
      <Route path="/oauth/microsoft/callback" element={<CoworkerRoute />} />
      <Route path="/oauth/linkedin/callback" element={<CoworkerRoute />} />
      {DevFormFixture ? (
        <Route
          path="/form-fixture"
          element={
            <Suspense fallback={<Loading label="Opening form fixture…" />}>
              <DevFormFixture />
            </Suspense>
          }
        />
      ) : null}
      <Route
        path="*"
        element={<RukhHome coworkerEnabled={coworkerEnabled} />}
      />
    </Routes>
  );
}

export default function AppRouter() {
  const coworkerEnabled = import.meta.env.VITE_COWORKER_ENABLED !== "false";
  return (
    <BrowserRouter>
      <AppRouteOwner paths={WEB_APP_PATHS}>
        <CoworkerHistoryBridge />
        <AlignRouterWithWindow />
        <AppRoutes coworkerEnabled={coworkerEnabled} />
      </AppRouteOwner>
    </BrowserRouter>
  );
}
