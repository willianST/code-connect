import { BrowserRouter, Route, Routes } from "react-router";
import LoginPage from "../pages/login/LoginPage";
import RegisterPage from "../pages/register/RegisterPage";
import PublishPage from "../pages/publish/PublishPage";
import ProfilePage from "../pages/profile/ProfilePage";
import AboutPage from "../pages/about-us/AboutPage";
import FeedPage from "../pages/feed/FeedPage";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth">
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
        </Route>

        <Route path="/" element={<FeedPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/publish" element={<PublishPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
