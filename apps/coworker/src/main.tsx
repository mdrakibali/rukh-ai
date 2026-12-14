import React from "react";
import { createRoot } from "react-dom/client";
import "./globals.css";
import "@rukh/coworker-ui/workspace.css";
import "@rukh/coworker-ui/coworker-entry.css";
import "@rukh/coworker-ui/standalone.css";
import App from "@/App";
import { initializeRukhTheme } from "@rukh/design-system";
import { BrowserRouter, Route, Routes } from "react-router";
import {
  AlignRouterWithWindow,
  AppRouteOwner,
  CoworkerHistoryBridge,
  COWORKER_APP_PATHS,
} from "@rukh/coworker-ui/router";

import "@rukh/coworker-ui/approved-design.css";

initializeRukhTheme();

const root = document.getElementById("root");
if (!root) throw new Error("Rukh AI Coworker root element is missing.");
createRoot(root).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppRouteOwner paths={COWORKER_APP_PATHS}>
        <CoworkerHistoryBridge />
        <AlignRouterWithWindow />
        <Routes>
          <Route path="*" element={<App />} />
        </Routes>
      </AppRouteOwner>
    </BrowserRouter>
  </React.StrictMode>,
);
