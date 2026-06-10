import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

// Self-hosted fonts (no external runtime requests)
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/700.css";

import "./styles/theme.css";
import App from "./App";
import { SecretsProvider } from "./secrets/SecretsProvider";

// A little something for the developers who open the console.
console.log(
  "%c👋 a developer who checks the console — I like you already.",
  "color:#2dd4bf;font-size:13px;font-weight:bold",
);
console.log(
  "%cThere’s a page I left out of the nav on purpose: %c/top-secret%c\nAnd try %c⌘K%c for the command palette.",
  "color:#8b949e",
  "color:#2dd4bf;font-weight:bold",
  "color:#8b949e",
  "color:#2dd4bf;font-weight:bold",
  "color:#8b949e",
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <SecretsProvider>
        <App />
      </SecretsProvider>
    </BrowserRouter>
  </StrictMode>,
);
