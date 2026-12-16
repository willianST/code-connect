/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useState } from "react";
import { API_BASE_URL } from "../config/api";

export const AuthContext = createContext(null);

function getStorageUser() {
  const holdUser =
    localStorage.getItem("auth_user") || sessionStorage.getItem("auth_user");
  if (!holdUser) return null;
  try {
    return JSON.parse(holdUser);
  } catch (error) {
    console.error("Erro ao carregar usuário", error);
    clearStorage();
    return null;
  }
}

function clearStorage() {
  localStorage.removeItem("auth_user");
  localStorage.removeItem("access_token");
  sessionStorage.removeItem("auth_user");
  sessionStorage.removeItem("access_token");
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getStorageUser);
  const [authMessage, setAuthMessage] = useState(null);

  const register = async (email, password, name, rememberMe = false) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password, name }),
      });

      if (!response.ok) {
        throw new Error("Erro ao registrar usuário");
      }

      const data = await response.json();

      clearStorage();
      const storageType = rememberMe ? localStorage : sessionStorage;
      storageType.setItem("auth_user", JSON.stringify(data.user));
      storageType.setItem("access_token", data.access_token);
      setUser(data.user);

      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const login = async (email, password, rememberMe = false) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error("Email ou Senha incorretas");
      }

      const data = await response.json();

      clearStorage();
      setAuthMessage(null);
      const storageType = rememberMe ? localStorage : sessionStorage;
      storageType.setItem("auth_user", JSON.stringify(data.user));
      storageType.setItem("access_token", data.access_token);
      setUser(data.user);

      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = useCallback((message = null) => {
    clearStorage();
    setUser(null);
    setAuthMessage(message);
  }, []);

  const clearAuthMessage = useCallback(() => {
    setAuthMessage(null);
  }, []);

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider
      value={{
        user,
        register,
        login,
        logout,
        authMessage,
        clearAuthMessage,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
