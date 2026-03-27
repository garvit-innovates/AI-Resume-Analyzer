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
const ANALYSIS_STEPS = [
  {
    label: "Resume",
    threshold: 20,
    detail: "Reading the uploaded file and preparing it for extraction.",
  },
  {
    label: "Parsing",
    threshold: 45,
    detail: "Extracting sections, keywords, and structure from your resume.",
  },
  {
    label: "AI",
    threshold: 75,
    detail: "Generating ATS insights, issues, and rewrite recommendations.",
  },
  {
    label: "Score",
    threshold: 100,
    detail: "Finalizing scoring, charts, and the detailed analysis report.",
  },
];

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
  const analyzeDisabledReason = !file ? "Upload resume first" : !role.trim() ? "Fill role first" : "";
  const currentStepIndex = ANALYSIS_STEPS.findIndex((step) => progress <= step.threshold);
  const activeStepIndex = currentStepIndex === -1 ? ANALYSIS_STEPS.length - 1 : currentStepIndex;
  const activeStep = ANALYSIS_STEPS[activeStepIndex];
  const analysisComplete = loading && progress >= 100;

  useEffect(() => {
    if (!loading) {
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

    if (!role.trim()) {
      setError("Enter the target role before analyzing the resume.");
      return;
    }

    setError("");
    setProgress(0);
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("role", role.trim());

      const [response] = await Promise.all([
        api.post("/upload/analyze", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        }),
        new Promise((resolve) => window.setTimeout(resolve, PROCESSING_MIN_MS)),
      ]);

      setProgress(100);
      await new Promise((resolve) => window.setTimeout(resolve, 700));
      localStorage.setItem("latestAnalysisId", response.data._id || response.data.analysisId);
      toast.success("Analysis complete", "Your resume report is ready.");
      navigate(`/report/${response.data._id || response.data.analysisId}`);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to analyze the uploaded resume.");
      setProgress(0);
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
        <div className="group relative inline-flex">
          <button
            onClick={handleAnalyze}
            disabled={!file || !role.trim() || loading}
            className="rounded-[20px] border border-[#22D3EE]/25 bg-[#0e1826] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#142239] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Analyzing..." : "Analyze Resume"}
          </button>
          {analyzeDisabledReason && !loading ? (
            <div className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 -translate-x-1/2 whitespace-nowrap rounded-xl border border-white/10 bg-[#0B1120] px-3 py-2 text-xs text-[#cbd5e1] opacity-0 shadow-[0_12px_30px_rgba(0,0,0,0.35)] transition group-hover:opacity-100">
              {analyzeDisabledReason}
            </div>
          ) : null}
        </div>
      }
    >
      {loading ? (
        <Card className="mb-4 px-6 py-8 text-center" hover={false}>
          <p className="text-xs uppercase tracking-[0.4em] text-[#22D3EE]">System Boot</p>
          <h3 className="mt-3 text-3xl font-semibold">{analysisComplete ? "Analysis complete" : "Analyzing your resume..."}</h3>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#94A3B8]">
            {analysisComplete
              ? "Your score, recommendations, and section insights are ready. Opening the detailed report now."
              : activeStep?.detail || "Parsing structure, measuring keyword alignment, and building your report in real time."}
          </p>
          <div className="mx-auto mt-8 grid max-w-xl items-center gap-4 sm:grid-cols-4">
            {ANALYSIS_STEPS.map((step, index) => {
              const isDone = progress >= step.threshold;
              const isActive = !analysisComplete && index === activeStepIndex;

              return (
                <div
                  key={step.label}
                  className={`rounded-[24px] border px-4 py-5 transition ${
                    isDone || analysisComplete
                      ? "border-[#22D3EE]/30 bg-[#0e1826] text-white shadow-[0_0_24px_rgba(34,211,238,0.12)]"
                      : isActive
                        ? "border-white/20 bg-white/[0.06] text-white"
                        : "border-white/10 bg-[#111111] text-white"
                  }`}
                >
                  <p className="text-base font-medium">{step.label}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.24em] text-[#94A3B8]">
                    {analysisComplete ? "Done" : isDone ? "Done" : isActive ? "Active" : "Pending"}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="mx-auto mt-8 max-w-xl rounded-full border border-white/10 bg-[#111111] p-2">
            <motion.div
              className="h-2 rounded-full bg-gradient-to-r from-[#22D3EE] via-[#3B82F6] to-[#8B5CF6]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
            />
          </div>
          <div className="mx-auto mt-5 grid max-w-xl gap-3 text-left sm:grid-cols-2">
            <div className="rounded-[18px] border border-white/10 bg-white/[0.03] px-4 py-3">
              <p className="text-xs uppercase tracking-[0.24em] text-[#22D3EE]">Current Stage</p>
              <p className="mt-2 text-sm text-white">{analysisComplete ? "Report Ready" : activeStep?.label || "Preparing"}</p>
            </div>
            <div className="rounded-[18px] border border-white/10 bg-white/[0.03] px-4 py-3">
              <p className="text-xs uppercase tracking-[0.24em] text-[#22D3EE]">Details</p>
              <p className="mt-2 text-sm text-white">
                {analysisComplete
                  ? "Opening your detailed ATS report."
                  : file
                    ? `${file.name} for ${role.trim() || "General"} role`
                    : "Waiting for file details"}
              </p>
            </div>
          </div>
        </Card>
      ) : null}

      <Grid className="grid-cols-1 items-start gap-3 xl:grid-cols-[1.02fr_0.98fr]">
        <Card className="p-4 sm:p-5">
          <div className="flex min-h-0 flex-col">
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
              className={`flex min-h-[300px] cursor-pointer flex-col items-center justify-center rounded-[26px] border-2 border-dashed px-5 text-center transition ${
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
              <div className="flex h-14 w-14 items-center justify-center rounded-[20px] border border-[#22D3EE]/25 bg-[#0e1826] text-xl text-[#67e8f9] shadow-[0_0_24px_rgba(34,211,238,0.16)]">
                AI
              </div>
              <h3 className="mt-5 text-[1.55rem] font-semibold">Drag and drop your resume</h3>
              <p className="mt-3 max-w-lg text-sm leading-6 text-[#94A3B8]">
                Use a clean ATS version. The system extracts text, scores key sections, and maps gaps against your target role.
              </p>
              <div className="mt-5 rounded-full border border-white/10 px-4 py-1.5 text-sm text-[#cbd5e1]">
                {file ? `${file.name} - ${(file.size / 1024).toFixed(0)} KB` : "PDF / DOCX / TXT"}
              </div>
            </div>

            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <div className="rounded-[20px] border border-white/10 bg-white/[0.03] p-3.5">
                <p className="text-xs uppercase tracking-[0.28em] text-[#22D3EE]">Selected File</p>
                <p className="mt-2 text-base font-medium text-white">{file ? file.name : "No file selected yet"}</p>
                <p className="mt-2 text-sm leading-6 text-[#94A3B8]">
                  {file ? `${(file.size / 1024).toFixed(0)} KB uploaded and ready for ATS analysis.` : "Choose a PDF, DOCX, or TXT resume to start the analysis pipeline."}
                </p>
              </div>

              <div className="rounded-[20px] border border-white/10 bg-white/[0.03] p-3.5">
                <p className="text-xs uppercase tracking-[0.28em] text-[#22D3EE]">Best Results</p>
                <div className="mt-2 space-y-1.5">
                  {[
                    "Keep section headings simple and clearly labeled.",
                    "Use bullet points and quantified outcomes where possible.",
                    "Avoid tables, heavy icons, and multi-column ATS versions.",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-sm leading-6 text-[#cbd5e1]">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#22D3EE]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Section className="space-y-3">
          <Card className="p-4">
            <SectionHeader eyebrow="Target Role" title="Guide the analysis" description="Tell the model which role you want this resume judged against." />
            <input
              value={role}
              onChange={(event) => setRole(event.target.value)}
              className="mt-3 w-full rounded-[20px] border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-[#64748B] focus:border-[#22D3EE]/35"
              placeholder=""
            />
            <p className="mt-2 text-sm leading-6 text-[#94A3B8]">Examples: Frontend Developer, Product Manager, Data Analyst, Backend Developer.</p>
          </Card>

          <Card className="p-4">
            <SectionHeader eyebrow="Output" title="What you will get" />
            <div className="mt-3 space-y-2">
              {[
                "Weighted ATS score from 0 to 100",
                "Section-by-section report with status, issues, and examples",
                "Charts for score distribution, keyword match, and skills alignment",
                "AI suggestions for experience and rewrites",
              ].map((item) => (
                <div key={item} className="rounded-[16px] border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-[#cbd5e1]">
                  {item}
                </div>
              ))}
            </div>
          </Card>

          {(loading || progress > 0) && (
            <Card className="p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-white">Analysis progress</span>
                <span className="text-[#94A3B8]">{loading ? "Pipeline active" : "Ready"}</span>
              </div>
              <div className="mt-3 h-3 rounded-full bg-white/8">
                <div className="h-3 rounded-full bg-gradient-to-r from-[#22D3EE] via-[#3B82F6] to-[#8B5CF6] transition-all" style={{ width: `${progress}%` }} />
              </div>
              <p className="mt-3 text-sm text-[#94A3B8]">Parsing your file, checking section quality, and generating structured guidance.</p>
            </Card>
          )}

          {error ? <Card className="p-4 text-sm text-white">{error}</Card> : null}
        </Section>
      </Grid>
    </AppShell>
  );
}
