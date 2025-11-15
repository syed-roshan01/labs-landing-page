import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { SyntelliteLabs } from "./screens/SyntelliteLabs";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <SyntelliteLabs />
  </StrictMode>,
);
