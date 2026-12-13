import React from "react";
import { createRoot } from "react-dom/client";
import "@rukh/design-system/tokens.css";
import "@rukh/writing-editor/writing.css";
import "@rukh/writing-editor/workspace.css";
import "@rukh/coworker-ui/approved-design.css";
import App from "./App";
import { initializeRukhTheme } from "@rukh/design-system";

initializeRukhTheme();

const root = document.getElementById("root");
if (!root) throw new Error("Rukh Editor root element is missing.");
createRoot(root).render(<React.StrictMode><App /></React.StrictMode>);
