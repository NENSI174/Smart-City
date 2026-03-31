import React from "react";
import { Navigate } from "react-router-dom";

const isValidToken = (): boolean => {
  try {
    const token = localStorage.getItem("token");

    if (!token || token === "null" || token === "undefined" || token.trim() === "") {
      return false;
    }

    // Check JWT expiry
    const payload = JSON.parse(atob(token.split(".")[1]));
    const isExpired = payload.exp * 1000 < Date.now();

    if (isExpired) {
      localStorage.removeItem("token");
      return false;
    }

    return true;
  } catch {
    localStorage.removeItem("token");
    return false;
  }
};

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  if (!isValidToken()) {
    return <Navigate to="/auth" replace />;
  }
  return <>{children}</>;
};

export default ProtectedRoute;