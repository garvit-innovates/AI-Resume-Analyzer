import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import api from "../api/axios";
import PasswordField from "../components/PasswordField";
import { useToast } from "../components/ToastProvider";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const location = useLocation();
  const navigate = useNavigate();
  const toast = useToast();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", form);
      login(response.data.token, response.data.user);
      window.sessionStorage.setItem("postAuthRedirect", "welcome");
      toast.success("Welcome back", "Your workspace is ready.");
      navigate("/welcome");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to login. Please check your details.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050505] px-5 text-white">
      <div className="grid w-full max-w-6xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[36px] border border-white/10 bg-[#0B1120]/88 p-8 backdrop-blur-xl sm:p-10">
          <p className="text-xs uppercase tracking-[0.35em] text-[#22D3EE]">ResumeX.ai</p>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl">Log back in and keep refining your resume.</h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-[#a1a1a1]">
            Continue from your saved history, revisit report details, and explore AI suggestions for the next version.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {["ATS score", "Keyword gap", "Rewrite ideas"].map((label, index) => (
              <div key={label} className="rounded-[24px] border border-white/10 bg-[#111827] p-5">
                <p className="text-sm text-[#94A3B8]">0{index + 1}</p>
                <p className="mt-4 text-lg font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[36px] border border-white/10 bg-[#0B1120]/92 p-8 shadow-[0_30px_100px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-10">
          <p className="text-sm text-[#a1a1a1]">Welcome back</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">Login</h2>
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <label className="block">
              <span className="text-xs uppercase tracking-[0.3em] text-[#a1a1a1]">Email</span>
              <input
                type="email"
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                className="mt-3 w-full rounded-[26px] border border-white/10 bg-[#111827]/75 px-4 py-4 text-white outline-none transition placeholder:text-[#64748B] focus:border-[#22D3EE]/45"
                placeholder="you@example.com"
              />
            </label>
            <PasswordField
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              placeholder="Enter your password"
            />
            {location.state?.message && !error ? <p className="rounded-[24px] border border-white/10 bg-[#171717] px-4 py-3 text-sm text-[#d4d4d4]">{location.state.message}</p> : null}
            {error ? <p className="rounded-[24px] border border-red-500/20 bg-[#190d0d] px-4 py-3 text-sm text-white">{error}</p> : null}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-[26px] border border-[#22D3EE]/25 bg-[#0e1826] px-5 py-4 font-medium text-white transition hover:bg-[#142239] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Logging in..." : "Access Dashboard"}
            </button>
          </form>
          <div className="mt-6 flex items-center justify-between text-sm text-[#a1a1a1]">
            <Link to="/forgot-password" className="transition hover:text-[#22D3EE]">
              Forgot password?
            </Link>
            <Link to="/register" className="transition hover:text-[#22D3EE]">
              Create account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
