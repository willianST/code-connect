import { BrowserRouter, Route, Routes } from "react-router";
import { LoginPage } from "../pages/login/LoginPage";
import { RegisterPage } from "../pages/register/RegisterPage";
import { PublishPage } from "../pages/publish/PublishPage";
import { ProfilePage } from "../pages/profile/ProfilePage";
import { AboutPage } from "../pages/about-us/AboutPage";
import { FeedPage } from "../pages/feed/FeedPage";
import { ProtectedRoute } from "./ProtectedRoute";
import { useAuth } from "../hooks/userAuth";
import { DetailsPage } from "../pages/Details/DetailsPage";

export const AppRouter = () => {
  const { isAuthenticated } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth">
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
        </Route>

        <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/publish" element={<PublishPage />} />
          <Route path="/publish/:id" element={<PublishPage />} />
        </Route>

        <Route path="/details/:slug" element={<DetailsPage />} />
        <Route path="/" element={<FeedPage />} />

        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </BrowserRouter>
  );
};
