import { createRoot } from "react-dom/client";
import App, { preloadRoute } from "./App";
import { prerenderBoot } from "./lib/prerenderBoot";
import "./index.css";

const container = document.getElementById("root")!;

async function start() {
  // The production build ships each public page as finished HTML. Keep it on
  // screen until this route's code is ready, then render over it.
  if (container.hasChildNodes()) {
    prerenderBoot.active = true;
    const base = import.meta.env.BASE_URL.replace(/\/$/, "");
    const path = window.location.pathname.slice(base.length).replace(/(.)\/$/, "$1");
    await preloadRoute(path).catch(() => {});
    // React re-creates these from each page's own metadata.
    document.head.querySelectorAll("[data-prerender]").forEach((tag) => tag.remove());
  }
  createRoot(container).render(<App />);
  if (prerenderBoot.active) {
    window.setTimeout(() => {
      prerenderBoot.active = false;
    }, 500);
  }
}

void start();
