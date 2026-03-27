import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../api/axios";
import OtpInput from "../components/OtpInput";
import PasswordField from "../components/PasswordField";
import PasswordStrengthMeter from "../components/PasswordStrengthMeter";
import { useToast } from "../components/ToastProvider";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const toast = useToast();
  const [step, setStep] = useState(1);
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
      await api.post("/auth/forgot-password", { email });
      setStep(2);
      startCooldown();
      toast.success("OTP sent", "Check your email for the reset code.");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to send OTP.");
    } finally {
      setLoading(false);
    }
  }

  async function verifyOtp() {
    setError("");
    setLoading(true);
    try {
      await api.post("/auth/verify-otp", { email, otp, purpose: "forgot-password" });
      setStep(3);
      toast.success("OTP verified", "Set your new password.");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "OTP verification failed.");
    } finally {
      setLoading(false);
    }
  }

  async function resetPassword(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("/auth/reset-password", { email, password });
      toast.success("Password updated", "You can login with your new password.");
      navigate("/login");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to reset password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050505] px-5 text-white">
      <div className="w-full max-w-xl rounded-[36px] border border-white/10 bg-[#0B1120]/92 p-8 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-10">
        <p className="text-sm text-[#a1a1a1]">Reset access</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">Forgot password</h1>

        {step === 1 ? (
          <div className="mt-8 space-y-5">
            <label className="block">
              <span className="text-xs uppercase tracking-[0.34em] text-[#a1a1a1]">Email</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-3 w-full rounded-[26px] border border-white/10 bg-[#111827]/75 px-4 py-4 text-white outline-none transition placeholder:text-[#64748B] focus:border-[#22D3EE]/45"
                placeholder="you@example.com"
              />
            </label>
            {error ? <div className="rounded-[24px] border border-red-500/20 bg-[#190d0d] px-4 py-3 text-sm text-white">{error}</div> : null}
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
            {error ? <div className="rounded-[24px] border border-red-500/20 bg-[#190d0d] px-4 py-3 text-sm text-white">{error}</div> : null}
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
          <form onSubmit={resetPassword} className="mt-8 space-y-5">
            <PasswordField value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Set a strong password" />
            <PasswordStrengthMeter password={password} />
            {error ? <div className="rounded-[24px] border border-red-500/20 bg-[#190d0d] px-4 py-3 text-sm text-white">{error}</div> : null}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-[26px] border border-[#22D3EE]/25 bg-[#0e1826] px-5 py-4 font-medium text-white transition hover:bg-[#142239] disabled:opacity-60"
            >
              {loading ? "Updating..." : "Reset Password"}
            </button>
          </form>
        ) : null}

        <p className="mt-6 text-sm text-[#a1a1a1]">
          Back to{" "}
          <Link to="/login" className="text-white transition hover:text-[#22D3EE]">
            login
          </Link>
        </p>
      </div>
    </div>
  );
}
