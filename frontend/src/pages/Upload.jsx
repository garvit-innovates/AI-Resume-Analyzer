import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../api/axios";
import AppShell from "../components/AppShell";
import GlassCard from "../components/GlassCard";

export default function Upload() {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [role, setRole] = useState("Full Stack Developer");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!loading) {
      setProgress(0);
      return undefined;
    }

    const timer = setInterval(() => {
      setProgress((current) => (current >= 92 ? current : current + 8));
    }, 220);

    return () => clearInterval(timer);
  }, [loading]);

  async function handleAnalyze() {
    if (!file) {
      setError("Upload a PDF, DOCX, or TXT resume first.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("role", role);

      const response = await api.post("/upload/analyze", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setProgress(100);
      localStorage.setItem("latestAnalysisId", response.data._id || response.data.analysisId);
      navigate(`/report/${response.data._id || response.data.analysisId}`);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to analyze the uploaded resume.");
      setLoading(false);
    }
  }

  function onFilePicked(selectedFile) {
    if (!selectedFile) return;
    setFile(selectedFile);
    setError("");
  }

  return (
    <AppShell
      active="upload"
      eyebrow="Upload Resume"
      title="Drop in a resume and aim the analysis at a role"
      description="The analyzer accepts PDF, DOCX, and TXT files, then generates ATS scoring, visual insights, warnings, and rewrite guidance."
      actions={
        <button
          onClick={handleAnalyze}
          disabled={!file || loading}
          className="rounded-2xl border border-cyan-400/30 bg-cyan-400/15 px-5 py-3 text-sm font-medium text-white transition hover:bg-cyan-300/20 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>
      }
    >
      <div className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
        <GlassCard className="p-6 sm:p-8">
          <div
            onDragOver={(event) => {
              event.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => {
              event.preventDefault();
              setDragging(false);
              onFilePicked(event.dataTransfer.files?.[0]);
            }}
            onClick={() => inputRef.current?.click()}
            className={`flex min-h-[360px] cursor-pointer flex-col items-center justify-center rounded-[32px] border-2 border-dashed px-8 text-center transition ${
              dragging ? "border-cyan-300/70 bg-cyan-400/10 shadow-[0_0_50px_rgba(34,211,238,0.18)]" : "border-white/10 bg-white/[0.03] hover:border-cyan-400/30 hover:bg-white/[0.05]"
            }`}
          >
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,.docx,.txt"
              className="hidden"
              onChange={(event) => onFilePicked(event.target.files?.[0])}
            />
            <div className="flex h-20 w-20 items-center justify-center rounded-[28px] border border-cyan-400/25 bg-cyan-400/10 text-3xl text-cyan-100 shadow-[0_0_30px_rgba(34,211,238,0.16)]">
              AI
            </div>
            <h3 className="mt-8 text-2xl font-semibold">Drag and drop your resume</h3>
            <p className="mt-4 max-w-lg text-sm leading-7 text-slate-400">
              Use a clean ATS version. The system extracts text, scores key sections, and maps gaps against your target role.
            </p>
            <div className="mt-8 rounded-full border border-white/10 px-5 py-2 text-sm text-slate-300">
              {file ? `${file.name} · ${(file.size / 1024).toFixed(0)} KB` : "PDF / DOCX / TXT"}
            </div>
          </div>
        </GlassCard>

        <div className="space-y-5">
          <GlassCard className="p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Target role</p>
            <input
              value={role}
              onChange={(event) => setRole(event.target.value)}
              className="mt-4 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400/35"
              placeholder="Full Stack Developer"
            />
            <p className="mt-3 text-sm leading-7 text-slate-400">Examples: Frontend Developer, Product Manager, Data Analyst, Backend Developer.</p>
          </GlassCard>
          <GlassCard className="p-6">
            <p className="text-sm font-medium text-white">What you will get</p>
            <div className="mt-5 space-y-3">
              {[
                "Weighted ATS score from 0 to 100",
                "Section-by-section report with status, issues, and examples",
                "Charts for score distribution, keyword match, and skills alignment",
                "AI suggestions for experience, skills, and rewrites",
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300">
                  {item}
                </div>
              ))}
            </div>
          </GlassCard>
          {(loading || progress > 0) && (
            <GlassCard className="p-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-white">Analysis progress</span>
                <span className="text-slate-400">{progress}%</span>
              </div>
              <div className="mt-4 h-3 rounded-full bg-white/8">
                <div className="h-3 rounded-full bg-[linear-gradient(90deg,#38bdf8,#a855f7,#f59e0b)] transition-all" style={{ width: `${progress}%` }} />
              </div>
              <p className="mt-4 text-sm text-slate-400">Parsing your file, checking section quality, and generating structured guidance.</p>
            </GlassCard>
          )}
          {error ? <GlassCard className="p-6 text-sm text-rose-100">{error}</GlassCard> : null}
        </div>
      </div>
    </AppShell>
  );
}
