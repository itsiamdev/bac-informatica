import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/global.css";

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    if (import.meta.env.DEV) {
      navigator.serviceWorker
        .getRegistrations()
        .then((registrations) => {
          if (registrations.length > 0) {
            return Promise.all(
              registrations.map((registration) => registration.unregister()),
            ).then(() => window.location.reload());
          }
        })
        .catch((error: unknown) => {
          console.error("Nu s-au putut dezînregistra service worker-ele locale.", error);
        });
      return;
    }

    navigator.serviceWorker
      .register("./service-worker.js")
      .catch((error: unknown) => {
        console.error("Nu s-a putut înregistra aplicația offline.", error);
      });
  });
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
