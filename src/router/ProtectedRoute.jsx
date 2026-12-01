import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../hooks/userAuth";

export const ProtectedRoute = ({ isAuthenticated }) => {
  const location = useLocation();
  const { authMessage } = useAuth();

  const message =
    authMessage || "Você precisa estar logado para acessar esta página";

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/auth/login"
        replace
        state={{
          from: location.pathname,
          message,
        }}
      />
    );
  }
  return <Outlet />;
};
