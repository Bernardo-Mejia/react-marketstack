import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { MarketApp } from "./MarketApp";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MarketApp />
  </StrictMode>,
);
