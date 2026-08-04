if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .getRegistrations()
    .then((registrations) => {
      for (let registration of registrations) {
        registration.unregister(); // Unregister old SW to avoid serving old cached files
      }
    })
    .catch((err) => {
      console.error("Failed to unregister service workers:", err);
    });
}

// Force reload if an old chunk fails to load (with retry limit)
window.addEventListener("error", (e) => {
  const target = e.target || {};
  if (target.tagName === "SCRIPT" && target.src.includes("static")) {
    const reloadCount = parseInt(
      sessionStorage.getItem("chunkReloadCount") || "0",
      10
    );
    if (reloadCount >= 3) {
      console.error(
        "Failed to load chunk after multiple attempts. Please clear cache and reload."
      );
      return;
    }
    sessionStorage.setItem("chunkReloadCount", String(reloadCount + 1));
    console.warn("Detected stale JS chunk, reloading...");
    window.location.reload();
  }
});

window.addEventListener('vite:preloadError', (event) => {
  // This event is only triggered by Vite when a dynamically imported chunk fails to load (404 error)
  console.warn('Vite preload error detected. Forcing page reload to fetch latest assets.');
  if (event.type === 'vite:preloadError') {
    // Force a hard reload to get the latest files
    window.location.reload();
  }
});

import { createRoot } from "react-dom/client";
import App from "@/App";
import "./index.css";

createRoot(document.getElementById("root")).render(<App />);
