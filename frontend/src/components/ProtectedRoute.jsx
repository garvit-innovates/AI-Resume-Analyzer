import { Navigate, useLocation } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const location = useLocation();
  const { booting, isAuthenticated, user } = useAuth();

  if (booting) {
    return <div className="flex min-h-screen items-center justify-center bg-[#050505] text-[#a1a1a1]">Loading workspace...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname, message: "Please login first to continue." }} />;
  }

  if (adminOnly && user?.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
