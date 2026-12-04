import React from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, useLocation } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import App from "./App.jsx";
import "./styles.css";

// The app uses hash routes (/#/position/QB), which Vercel's automatic tracking would count as "/".
// Passing route + path sends a page view for each in-app page instead.
function PageAnalytics() {
  const { pathname } = useLocation();
  const route = pathname.startsWith("/position/") ? "/position/[pos]" : pathname;
  return <Analytics route={route} path={pathname} />;
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
      <PageAnalytics />
    </HashRouter>
  </React.StrictMode>
);
