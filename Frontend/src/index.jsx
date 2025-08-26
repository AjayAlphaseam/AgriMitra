import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HomeScreen } from "./screens/HomeScreen/HomeScreen";

createRoot(document.getElementById("app")).render(
  <StrictMode>
    <HomeScreen />
  </StrictMode>,
);
