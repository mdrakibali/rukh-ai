import React from "react";
import ReactDOM from "react-dom/client";
import "./globals.css";
import "@rukh/writing-editor/writing.css";
import "@rukh/writing-editor/workspace.css";
import WorkspaceShell from "@/WorkspaceShell";
import { ErrorBoundary } from "@rukh/design-system";
import { initializeRukhTheme } from "@rukh/design-system";
import {
  captureProviderCallback,
  isProviderCallbackPath,
} from "@rukh/coworker-ui/oauth-callbacks";

initializeRukhTheme();

function renderShell() {
  ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <ErrorBoundary>
        <WorkspaceShell />
      </ErrorBoundary>
    </React.StrictMode>,
  );
}

if (isProviderCallbackPath(window.location.pathname)) {
  void captureProviderCallback().then(renderShell);
} else {
  renderShell();
}
