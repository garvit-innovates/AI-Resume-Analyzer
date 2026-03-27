import { motion } from "framer-motion";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import Logo from "./Logo";

const WELCOME_DURATION_MS = 3800;

export default function WelcomeScreen() {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      window.sessionStorage.removeItem("postAuthRedirect");
      navigate(user?.role === "admin" ? "/admin/users" : "/dashboard", { replace: true });
    }, WELCOME_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [navigate, user]);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050505] px-6 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.12),transparent_26%),radial-gradient(circle_at_bottom,rgba(139,92,246,0.08),transparent_22%)]" />
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="relative mx-auto w-full max-w-2xl text-center">
        <div className="flex justify-center">
          <Logo size="lg" />
        </div>
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }} className="mt-8 text-4xl font-semibold tracking-tight sm:text-6xl">
          Welcome to ResumeX.ai
        </motion.p>
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32 }} className="mt-4 text-lg text-[#a1a1a1]">
          Analyze. Improve. Get Hired.
        </motion.p>
        <div className="mx-auto mt-10 max-w-lg rounded-full border border-white/10 bg-[#111111] p-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: WELCOME_DURATION_MS / 1000, ease: "linear" }}
            className="h-2 rounded-full bg-gradient-to-r from-[#22D3EE] via-[#3B82F6] to-[#8B5CF6]"
          />
        </div>
      </motion.div>
    </div>
  );
}
