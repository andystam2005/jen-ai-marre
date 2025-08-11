import React from "react";
import { createRoot } from "react-dom/client";
import MagistralLandingNoirGold from "./site/MagistralLandingNoirGold";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <MagistralLandingNoirGold />
  </React.StrictMode>
);
