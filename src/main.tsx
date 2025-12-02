import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import FaceEmotions from "./FaceEmotions";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FaceEmotions />
  </StrictMode>
);
