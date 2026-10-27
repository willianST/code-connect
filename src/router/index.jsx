import { BrowserRouter, Route, Routes } from "react-router";
import AboutPage from "../pages/about-us/AboutPage";
import ProfilePage from "../pages/profile/ProfilePage";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AboutPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
