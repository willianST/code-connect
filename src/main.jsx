import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
// import AboutPage from "./pages/about-us/AboutPage";

import ProfilePage from "./pages/profile/ProfilePage";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ProfilePage />
  </StrictMode>,
);
