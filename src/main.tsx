import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// After a new deploy, an open tab may ask for page files that no longer exist. Reload once to get the new ones.
window.addEventListener("vite:preloadError", () => {
  const last = Number(sessionStorage.getItem("chunk-reload") ?? 0);
  if (Date.now() - last < 10_000) return;
  sessionStorage.setItem("chunk-reload", String(Date.now()));
  window.location.reload();
});

createRoot(document.getElementById("root")!).render(<App />);
