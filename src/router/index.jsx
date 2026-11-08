import { BrowserRouter, Route, Routes } from "react-router";
import AboutPage from "../pages/about-us/AboutPage";
import ProfilePage from "../pages/profile/ProfilePage";
import PublishPage from "../pages/publish";
import Login from "../pages/login";
import Register from "../pages/register";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<AboutPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/publish" element={<PublishPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
