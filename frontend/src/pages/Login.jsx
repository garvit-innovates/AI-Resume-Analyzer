import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../api/axios";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", form);
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      navigate("/dashboard");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to login. Please check your details.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.16),_transparent_24%),linear-gradient(180deg,_#07111f_0%,_#010103_100%)] px-5 text-white">
      <div className="grid w-full max-w-6xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[36px] border border-white/10 bg-white/[0.05] p-8 backdrop-blur-xl sm:p-10">
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/70">Resume Forge</p>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl">Log back in and keep refining your resume.</h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
            Continue from your saved history, revisit report details, and explore AI suggestions for the next version.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {["ATS score", "Keyword gap", "Rewrite ideas"].map((label, index) => (
              <div key={label} className="rounded-[24px] border border-white/10 bg-slate-950/60 p-5">
                <p className="text-sm text-slate-500">0{index + 1}</p>
                <p className="mt-4 text-lg font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[36px] border border-white/10 bg-slate-950/70 p-8 shadow-[0_30px_100px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-10">
          <p className="text-sm text-slate-400">Welcome back</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">Login</h2>
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <label className="block">
              <span className="text-xs uppercase tracking-[0.3em] text-slate-500">Email</span>
              <input
                type="email"
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                className="mt-3 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400/35"
                placeholder="you@example.com"
              />
            </label>
            <label className="block">
              <span className="text-xs uppercase tracking-[0.3em] text-slate-500">Password</span>
              <input
                type="password"
                value={form.password}
                onChange={(event) => setForm({ ...form, password: event.target.value })}
                className="mt-3 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400/35"
                placeholder="Enter your password"
              />
            </label>
            {error ? <p className="rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">{error}</p> : null}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl border border-cyan-400/30 bg-cyan-400/15 px-5 py-3.5 font-medium text-white shadow-[0_0_30px_rgba(34,211,238,0.12)] transition hover:bg-cyan-300/20 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Logging in..." : "Access Dashboard"}
            </button>
          </form>
          <p className="mt-6 text-sm text-slate-400">
            No account yet?{" "}
            <Link to="/register" className="text-white transition hover:text-cyan-200">
              Create one for free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
