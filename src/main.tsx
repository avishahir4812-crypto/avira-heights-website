import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { ErrorBoundary } from "@/components/ui";

const nav = navigator as Navigator & { hardwareConcurrency?: number; deviceMemory?: number };
const lowEndDevice =
  (nav.hardwareConcurrency ?? 8) <= 4 ||
  (nav.deviceMemory ?? 8) <= 4 ||
  window.matchMedia("(max-width: 767px)").matches;

if (lowEndDevice) {
  document.documentElement.classList.add("low-end-device");
}


createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>
);
