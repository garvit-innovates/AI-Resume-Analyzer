import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../api/axios";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    try {
      await api.post("/auth/register", form);
      navigate("/login");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to create your account.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_right,_rgba(245,158,11,0.18),_transparent_22%),radial-gradient(circle_at_left,_rgba(56,189,248,0.16),_transparent_24%),linear-gradient(180deg,_#07111f_0%,_#010103_100%)] px-5 text-white">
      <div className="grid w-full max-w-6xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[36px] border border-white/10 bg-slate-950/70 p-8 shadow-[0_30px_100px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-10">
          <p className="text-sm text-slate-400">Create your account</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">Start free</h2>
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <label className="block">
              <span className="text-xs uppercase tracking-[0.3em] text-slate-500">Full name</span>
              <input
                type="text"
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                className="mt-3 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400/35"
                placeholder="Garvit Chugh"
              />
            </label>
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
                placeholder="At least 6 characters"
              />
            </label>
            {error ? <p className="rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">{error}</p> : null}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl border border-cyan-400/30 bg-cyan-400/15 px-5 py-3.5 font-medium text-white shadow-[0_0_30px_rgba(34,211,238,0.12)] transition hover:bg-cyan-300/20 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>
          <p className="mt-6 text-sm text-slate-400">
            Already have an account?{" "}
            <Link to="/login" className="text-white transition hover:text-cyan-200">
              Login
            </Link>
          </p>
        </div>

        <div className="rounded-[36px] border border-white/10 bg-white/[0.05] p-8 backdrop-blur-xl sm:p-10">
          <p className="text-xs uppercase tracking-[0.35em] text-amber-100/70">Why it stands out</p>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl">A startup-style analyzer with no payment wall.</h1>
          <div className="mt-10 space-y-4">
            {[
              "Detailed ATS scoring with weighted category logic",
              "Role-aware keyword gap analysis and missing skills detection",
              "Dashboard charts, history, and AI suggestion workflows",
            ].map((item) => (
              <div key={item} className="rounded-[24px] border border-white/10 bg-slate-950/60 px-5 py-4 text-slate-200">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
