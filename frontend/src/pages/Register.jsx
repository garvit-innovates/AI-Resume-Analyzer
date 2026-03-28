import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../api/axios";
import OtpInput from "../components/OtpInput";
import PasswordField from "../components/PasswordField";
import PasswordStrengthMeter from "../components/PasswordStrengthMeter";
import { useToast } from "../components/ToastProvider";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const navigate = useNavigate();
  const toast = useToast();
  const { login } = useAuth();
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  function startCooldown() {
    setCooldown(60);
    const interval = window.setInterval(() => {
      setCooldown((current) => {
        if (current <= 1) {
          window.clearInterval(interval);
          return 0;
        }

        return current - 1;
      });
    }, 1000);
  }

  async function sendOtp() {
    setError("");
    setLoading(true);
    try {
      await api.post("/auth/send-otp", { email, purpose: "register" });
      setStep(2);
      startCooldown();
      toast.success("OTP sent", "Check your email for the verification code.");
    } catch (requestError) {
      const message =
        requestError.code === "ECONNABORTED"
          ? "OTP request timed out. Please check the backend email settings and try again."
          : requestError.response?.data?.message || "Unable to send OTP.";

      setError(message);
    } finally {
      setLoading(false);
    }
  }

  async function verifyOtp() {
    setError("");
    setLoading(true);
    try {
      await api.post("/auth/verify-otp", { email, otp, purpose: "register" });
      setStep(3);
      toast.success("OTP verified", "Complete your account setup.");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "OTP verification failed.");
    } finally {
      setLoading(false);
    }
  }

  async function createAccount(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/set-password", { name, email, password, purpose: "register" });
      login(response.data.token, response.data.user);
      window.sessionStorage.setItem("postAuthRedirect", "welcome");
      toast.success("Account created", "Welcome to ResumeX.ai.");
      navigate("/welcome");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to create your account.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050505] px-5 text-white">
      <div className="grid w-full max-w-6xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[36px] border border-white/10 bg-[#0B1120]/92 p-8 shadow-[0_30px_100px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-10">
          <p className="text-sm text-[#a1a1a1]">Create your account</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">Start free</h2>

          {step === 1 ? (
            <div className="mt-8 space-y-5">
              <label className="block">
                <span className="text-xs uppercase tracking-[0.3em] text-[#a1a1a1]">Email</span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="mt-3 w-full rounded-[26px] border border-white/10 bg-[#111827]/75 px-4 py-4 text-white outline-none transition placeholder:text-[#64748B] focus:border-[#22D3EE]/45"
                  placeholder="you@example.com"
                />
              </label>
              {error ? <p className="rounded-[24px] border border-red-500/20 bg-[#190d0d] px-4 py-3 text-sm text-white">{error}</p> : null}
              <button
                type="button"
                onClick={sendOtp}
                disabled={loading}
                className="w-full rounded-[26px] border border-[#22D3EE]/25 bg-[#0e1826] px-5 py-4 font-medium text-white transition hover:bg-[#142239] disabled:opacity-60"
              >
                {loading ? "Sending OTP..." : "Send OTP"}
              </button>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="mt-8 space-y-5">
              <OtpInput value={otp} onChange={setOtp} />
              {error ? <p className="rounded-[24px] border border-red-500/20 bg-[#190d0d] px-4 py-3 text-sm text-white">{error}</p> : null}
              <button
                type="button"
                onClick={verifyOtp}
                disabled={loading || otp.length !== 6}
                className="w-full rounded-[26px] border border-[#22D3EE]/25 bg-[#0e1826] px-5 py-4 font-medium text-white transition hover:bg-[#142239] disabled:opacity-60"
              >
                {loading ? "Verifying..." : "Verify OTP"}
              </button>
              <button
                type="button"
                onClick={sendOtp}
                disabled={loading || cooldown > 0}
                className="text-sm text-[#a1a1a1] transition hover:text-[#22D3EE] disabled:opacity-50"
              >
                {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend OTP"}
              </button>
            </div>
          ) : null}

          {step === 3 ? (
            <form onSubmit={createAccount} className="mt-8 space-y-5">
              <label className="block">
                <span className="text-xs uppercase tracking-[0.3em] text-[#a1a1a1]">Full name</span>
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="mt-3 w-full rounded-[26px] border border-white/10 bg-[#111827]/75 px-4 py-4 text-white outline-none transition placeholder:text-[#64748B] focus:border-[#22D3EE]/45"
                  placeholder="Full name"
                />
              </label>
              <PasswordField value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" />
              <PasswordStrengthMeter password={password} />
              {error ? <p className="rounded-[24px] border border-red-500/20 bg-[#190d0d] px-4 py-3 text-sm text-white">{error}</p> : null}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-[26px] border border-[#22D3EE]/25 bg-[#0e1826] px-5 py-4 font-medium text-white transition hover:bg-[#142239] disabled:opacity-60"
              >
                {loading ? "Creating account..." : "Create Account"}
              </button>
            </form>
          ) : null}

          <p className="mt-6 text-sm text-[#a1a1a1]">
            Already have an account?{" "}
            <Link to="/login" className="text-white transition hover:text-[#22D3EE]">
              Login
            </Link>
          </p>
        </div>

        <div className="rounded-[36px] border border-white/10 bg-[#0B1120]/88 p-8 backdrop-blur-xl sm:p-10">
          <p className="text-xs uppercase tracking-[0.35em] text-[#22D3EE]">Why it stands out</p>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl">A startup-style analyzer with no payment wall.</h1>
          <div className="mt-10 space-y-4">
            {[
              "Detailed ATS scoring with weighted category logic",
              "Role-aware keyword gap analysis and missing skills detection",
              "Dashboard charts, history, and AI suggestion workflows",
            ].map((item) => (
              <div key={item} className="rounded-[24px] border border-white/10 bg-[#111827] px-5 py-4 text-slate-200">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
