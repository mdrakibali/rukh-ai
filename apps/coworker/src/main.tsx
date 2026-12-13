import React from "react";
import { createRoot } from "react-dom/client";
import "@rukh/design-system/tokens.css";
import "@rukh/coworker-ui/workspace.css";
import "@rukh/coworker-ui/coworker-entry.css";
import "@rukh/coworker-ui/standalone.css";
import App from "./App";
import { initializeRukhTheme } from "@rukh/design-system";

import "@rukh/coworker-ui/approved-design.css";

initializeRukhTheme();

const root = document.getElementById("root");
if (!root) throw new Error("Rukh AI Coworker root element is missing.");
createRoot(root).render(<React.StrictMode><App /></React.StrictMode>);
