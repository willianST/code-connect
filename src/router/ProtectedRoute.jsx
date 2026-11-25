import { Navigate, Outlet, useLocation } from "react-router";

export const ProtectedRoute = ({ isAuthenticated }) => {
  const location = useLocation();

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/auth/login"
        replace
        state={{
          from: location.pathname,
          message: "Você precisa estar logado para acessar esta página",
        }}
      />
    );
  }
  return <Outlet />;
};
