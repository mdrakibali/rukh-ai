import React from "react";
import ReactDOM from "react-dom/client";
import "./globals.css";
import "@rukh/writing-editor/writing.css";
import "@rukh/writing-editor/workspace.css";
import WorkspaceShell from "@/WorkspaceShell";
import { ErrorBoundary } from "@rukh/design-system";
import { initializeRukhTheme } from "@rukh/design-system";

initializeRukhTheme();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <WorkspaceShell />
    </ErrorBoundary>
  </React.StrictMode>,
);
