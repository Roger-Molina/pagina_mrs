import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Tipografías autoalojadas (sin CDN, sin peticiones a terceros).
import "@fontsource-variable/space-grotesk/wght.css";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/jetbrains-mono/wght.css";

// Los tokens deben cargarse antes de la base y de los módulos CSS.
import "./styles/tokens.css";
import "./styles/base.css";

import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
