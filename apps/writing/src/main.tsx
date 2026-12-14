import React from "react";
import { createRoot } from "react-dom/client";
import "./globals.css";
import "@rukh/writing-editor/writing.css";
import "@rukh/writing-editor/workspace.css";
import "@rukh/coworker-ui/approved-design.css";
import App from "@/App";
import { initializeRukhTheme } from "@rukh/design-system";
import { BrowserRouter, Route, Routes } from "react-router";
import {
  AlignRouterWithWindow,
  AppRouteOwner,
  CoworkerHistoryBridge,
  WRITING_APP_PATHS,
} from "@rukh/coworker-ui/router";

initializeRukhTheme();

const root = document.getElementById("root");
if (!root) throw new Error("Rukh Editor root element is missing.");
createRoot(root).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppRouteOwner paths={WRITING_APP_PATHS}>
        <CoworkerHistoryBridge />
        <AlignRouterWithWindow />
        <Routes>
          <Route path="*" element={<App />} />
        </Routes>
      </AppRouteOwner>
    </BrowserRouter>
  </React.StrictMode>,
);
