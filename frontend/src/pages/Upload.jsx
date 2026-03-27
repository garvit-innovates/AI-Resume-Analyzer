import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../api/axios";
import AppShell from "../components/AppShell";
import Card from "../components/Card";
import { Grid, Section } from "../components/Layout";
import SectionHeader from "../components/SectionHeader";
import { useToast } from "../components/ToastProvider";

const PROCESSING_MIN_MS = 8500;

export default function Upload() {
  const navigate = useNavigate();
  const toast = useToast();
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!loading) {
      setProgress(0);
      return undefined;
    }

    const timer = setInterval(() => {
      setProgress((current) => (current >= 92 ? current : current + 7));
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

      const [response] = await Promise.all([
        api.post("/upload/analyze", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        }),
        new Promise((resolve) => window.setTimeout(resolve, PROCESSING_MIN_MS)),
      ]);

      setProgress(100);
      localStorage.setItem("latestAnalysisId", response.data._id || response.data.analysisId);
      toast.success("Analysis complete", "Your resume report is ready.");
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
      eyebrow="Resume Upload"
      title="Upload and launch the analysis pipeline"
      description="Drop in your resume, set the target role, and launch a focused ATS review with instant visual feedback."
      actions={
        <button
          onClick={handleAnalyze}
          disabled={!file || loading}
          className="rounded-[22px] border border-[#22D3EE]/25 bg-[#0e1826] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#142239] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>
      }
    >
      {loading ? (
        <Card className="mb-4 px-6 py-8 text-center" hover={false}>
          <p className="text-xs uppercase tracking-[0.4em] text-[#22D3EE]">System Boot</p>
          <h3 className="mt-3 text-3xl font-semibold">Analyzing your resume...</h3>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#94A3B8]">
            Parsing structure, measuring keyword alignment, and building your report in real time.
          </p>
          <div className="mx-auto mt-8 grid max-w-xl items-center gap-4 sm:grid-cols-4">
            <div className="rounded-[24px] border border-white/10 bg-[#111111] px-4 py-5">Resume</div>
            <div className="rounded-[24px] border border-white/10 bg-[#111111] px-4 py-5">Parsing</div>
            <div className="rounded-[24px] border border-white/10 bg-[#111111] px-4 py-5">AI</div>
            <div className="rounded-[24px] border border-white/10 bg-[#111111] px-4 py-5">Score</div>
          </div>
          <div className="mx-auto mt-8 max-w-xl rounded-full border border-white/10 bg-[#111111] p-2">
            <motion.div
              className="h-2 rounded-full bg-gradient-to-r from-[#22D3EE] via-[#3B82F6] to-[#8B5CF6]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
            />
          </div>
        </Card>
      ) : null}

      <Grid className="grid-cols-1 xl:grid-cols-[1.05fr_0.95fr]">
        <Card className="p-6 sm:p-8">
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
              dragging
                ? "border-[#22D3EE]/70 bg-[#0e1826] shadow-[0_0_50px_rgba(34,211,238,0.18)]"
                : "border-white/10 bg-white/[0.03] hover:border-[#22D3EE]/30 hover:bg-white/[0.05]"
            }`}
          >
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,.docx,.txt"
              className="hidden"
              onChange={(event) => onFilePicked(event.target.files?.[0])}
            />
            <div className="flex h-20 w-20 items-center justify-center rounded-[28px] border border-[#22D3EE]/25 bg-[#0e1826] text-3xl text-[#67e8f9] shadow-[0_0_30px_rgba(34,211,238,0.16)]">
              AI
            </div>
            <h3 className="mt-8 text-2xl font-semibold">Drag and drop your resume</h3>
            <p className="mt-4 max-w-lg text-sm leading-7 text-[#94A3B8]">
              Use a clean ATS version. The system extracts text, scores key sections, and maps gaps against your target role.
            </p>
            <div className="mt-8 rounded-full border border-white/10 px-5 py-2 text-sm text-[#cbd5e1]">
              {file ? `${file.name} - ${(file.size / 1024).toFixed(0)} KB` : "PDF / DOCX / TXT"}
            </div>
          </div>
        </Card>

        <Section>
          <Card className="p-6">
            <SectionHeader eyebrow="Target Role" title="Guide the analysis" description="Tell the model which role you want this resume judged against." />
            <input
              value={role}
              onChange={(event) => setRole(event.target.value)}
              className="mt-4 w-full rounded-[24px] border border-white/10 bg-white/[0.04] px-4 py-3.5 text-white outline-none transition placeholder:text-[#64748B] focus:border-[#22D3EE]/35"
              placeholder="Frontend Engineer"
            />
            <p className="mt-3 text-sm leading-7 text-[#94A3B8]">Examples: Frontend Developer, Product Manager, Data Analyst, Backend Developer.</p>
          </Card>

          <Card className="p-6">
            <SectionHeader eyebrow="Output" title="What you will get" />
            <div className="mt-5 space-y-3">
              {[
                "Weighted ATS score from 0 to 100",
                "Section-by-section report with status, issues, and examples",
                "Charts for score distribution, keyword match, and skills alignment",
                "AI suggestions for experience, skills, and rewrites",
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-[#cbd5e1]">
                  {item}
                </div>
              ))}
            </div>
          </Card>

          {(loading || progress > 0) && (
            <Card className="p-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-white">Analysis progress</span>
                <span className="text-[#94A3B8]">{loading ? "Pipeline active" : "Ready"}</span>
              </div>
              <div className="mt-4 h-3 rounded-full bg-white/8">
                <div className="h-3 rounded-full bg-gradient-to-r from-[#22D3EE] via-[#3B82F6] to-[#8B5CF6] transition-all" style={{ width: `${progress}%` }} />
              </div>
              <p className="mt-4 text-sm text-[#94A3B8]">Parsing your file, checking section quality, and generating structured guidance.</p>
            </Card>
          )}

          {error ? <Card className="p-6 text-sm text-white">{error}</Card> : null}
        </Section>
      </Grid>
    </AppShell>
  );
}
