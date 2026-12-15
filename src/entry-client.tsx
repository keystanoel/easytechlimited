import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter, MemoryRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

const container = document.getElementById("root")!;
const Router = __PREVIEW__ ? MemoryRouter : BrowserRouter;
const app = (
  <StrictMode>
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </Router>
  </StrictMode>
);

// Pages are pre-rendered at build time; hydrate them so content shows before JavaScript loads.
if (container.firstElementChild) hydrateRoot(container, app);
else createRoot(container).render(app);
