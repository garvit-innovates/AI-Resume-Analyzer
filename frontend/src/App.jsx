import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";

import ProtectedRoute from "./components/ProtectedRoute";
import WelcomeScreen from "./components/WelcomeScreen";
import { useAuth } from "./context/AuthContext";

const AdminUsers = lazy(() => import("./pages/AdminUsers"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const History = lazy(() => import("./pages/History"));
const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const ReportDetail = lazy(() => import("./pages/ReportDetail"));
const Suggestions = lazy(() => import("./pages/Suggestions"));
const Upload = lazy(() => import("./pages/Upload"));

function PublicRoute({ children }) {
  const { isAuthenticated, user } = useAuth();
  const welcomePending = window.sessionStorage.getItem("postAuthRedirect") === "welcome";

  if (isAuthenticated) {
    if (welcomePending) {
      return <Navigate to="/welcome" replace />;
    }

    return <Navigate to={user?.role === "admin" ? "/admin/users" : "/dashboard"} replace />;
  }

  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Analytics />
      <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-[#050816] text-[#94A3B8]">Loading experience...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
          <Route path="/forgot-password" element={<PublicRoute><ForgotPassword /></PublicRoute>} />
          <Route
            path="/welcome"
            element={
              <ProtectedRoute>
                <WelcomeScreen />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute adminOnly>
                <AdminUsers />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/upload"
            element={
              <ProtectedRoute>
                <Upload />
              </ProtectedRoute>
            }
          />
          <Route
            path="/history"
            element={
              <ProtectedRoute>
                <History />
              </ProtectedRoute>
            }
          />
          <Route
            path="/report/:id"
            element={
              <ProtectedRoute>
                <ReportDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/suggestions"
            element={
              <ProtectedRoute>
                <Suggestions />
              </ProtectedRoute>
            }
          />
          <Route
            path="/suggestions/:id"
            element={
              <ProtectedRoute>
                <Suggestions />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
