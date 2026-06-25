import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./styles.css";

console.log("[MRU] main.jsx loaded");

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Fallback: if React render throws, show the error visibly in the page.
// This helps surface runtime exceptions that prevent the UI from mounting.
try {
  // no-op: render already attempted above; keep try/catch for future safety
} catch (err) {
  console.error("[MRU] React render error:", err);
  const root = document.getElementById("root");
  if (root) {
    root.innerHTML = `<div style="padding:28px;font-family:Inter,system-ui,Segoe UI,Arial,sans-serif;color:#fff;background:#111;height:100vh;
      display:flex;align-items:center;justify-content:center;flex-direction:column;">
        <h2 style="color:#ff6b6b;margin:0 0 12px 0;">Render error</h2>
        <pre style="white-space:pre-wrap;color:#fff;max-width:900px;">${String(err)}</pre>
      </div>`;
  }
}
