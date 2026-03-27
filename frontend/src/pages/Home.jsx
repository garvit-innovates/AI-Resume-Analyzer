import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import { ScoreRing, SimpleBarChart } from "../components/Charts";
import Logo from "../components/Logo";
import PreviewFrame from "../components/PreviewFrame";

export default function Home() {
  const isAuthed = Boolean(localStorage.getItem("token"));
  const primaryHref = isAuthed ? "/upload" : "/register";
  const primaryLabel = isAuthed ? "Open Workspace" : "Get Started";

  return (
    <div className="min-h-screen overflow-hidden bg-[#050505] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.1),transparent_22%),radial-gradient(circle_at_right,rgba(139,92,246,0.1),transparent_20%),linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:auto,auto,72px_72px,72px_72px] opacity-20" />
      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-6 sm:px-8 lg:px-10">
        <nav className="flex items-center justify-between rounded-full border border-white/10 bg-[#121212]/92 px-5 py-3 backdrop-blur-xl">
          <Logo size="sm" animated={false} />
          <div className="flex items-center gap-3 text-sm">
            <Link to="/login" className="hidden text-[#d4d4d4] transition hover:text-white sm:inline-flex">
              Login
            </Link>
            <Link
              to={primaryHref}
              className="rounded-full border border-[#22D3EE]/25 bg-[#0e1826] px-5 py-2.5 font-medium text-white shadow-[0_0_30px_rgba(34,211,238,0.14)] transition hover:border-[#22D3EE]/45 hover:bg-[#142239]"
            >
              {primaryLabel}
            </Link>
          </div>
        </nav>

        <section className="grid min-h-[calc(100vh-120px)] items-center gap-10 py-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="max-w-2xl">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
              <p className="text-xs uppercase tracking-[0.48em] text-[#22D3EE]">ResumeX.ai</p>
              <h1 className="mt-6 text-6xl font-semibold leading-[0.95] tracking-tight sm:text-8xl">AI Resume Intelligence</h1>
              <p className="mt-6 max-w-xl text-xl leading-9 text-[#a1a1a1]">
                Luxury-grade ATS scoring, structure analysis, and rewrite guidance.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  to={primaryHref}
                  className="rounded-full border border-[#22D3EE]/25 bg-[#0e1826] px-8 py-3.5 font-medium text-white transition hover:scale-[1.02] hover:bg-[#142239]"
                >
                  {primaryLabel}
                </Link>
                <Link
                  to="/login"
                  className="rounded-full border border-white/10 px-8 py-3.5 text-[#d4d4d4] transition hover:scale-[1.02] hover:border-white/20 hover:bg-white/[0.03]"
                >
                  Login
                </Link>
              </div>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }} className="relative">
            <div className="absolute -left-8 top-12 hidden w-48 lg:block">
              <PreviewFrame title="Resume">
                <div className="space-y-3 rounded-[24px] bg-[#0c0c0c] p-4">
                  <div className="h-3 w-24 rounded-full bg-white/10" />
                  <div className="h-3 w-full rounded-full bg-white/10" />
                  <div className="h-3 w-3/4 rounded-full bg-white/10" />
                  <div className="mt-6 inline-flex rounded-full border border-[#D4AF37]/25 bg-[#1a1609] px-3 py-1 text-xs text-[#f5df95]">
                    Parsed for ATS
                  </div>
                </div>
              </PreviewFrame>
            </div>

            <PreviewFrame title="Live Preview" className="mx-auto max-w-xl">
              <div className="grid gap-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-[#22D3EE]">Resume Score</p>
                    <h2 className="mt-3 text-4xl font-semibold">Resume Intelligence</h2>
                  </div>
                  <span className="rounded-full border border-[#22D3EE]/20 bg-[#0e1826] px-4 py-2 text-sm text-[#67e8f9]">Premium</span>
                </div>
                <div className="grid gap-4 md:grid-cols-[0.9fr_1.1fr]">
                  <div className="rounded-[28px] border border-white/10 bg-[#111111] p-4">
                    <div className="flex items-center justify-center py-6">
                      <ScoreRing value={91} label="ATS score" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="rounded-[24px] border border-white/10 bg-[#111111] p-4">
                      <p className="text-xs uppercase tracking-[0.35em] text-[#22D3EE]">Resume Flow</p>
                      <p className="mt-4 text-2xl tracking-[0.2em] text-[#d4d4d4]">Resume - ATS - Insights</p>
                    </div>
                    <div className="rounded-[24px] border border-white/10 bg-[#111111] p-4">
                      <p className="text-xs uppercase tracking-[0.35em] text-[#22D3EE]">Signal Map</p>
                      <div className="mt-4">
                        <SimpleBarChart
                          data={[
                            { name: "Skills", score: 84 },
                            { name: "Experience", score: 72 },
                            { name: "Projects", score: 68 },
                            { name: "Keywords", score: 91 },
                          ]}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </PreviewFrame>

            <div className="absolute -right-10 top-20 hidden w-44 lg:block">
              <PreviewFrame title="Section Graph">
                <div className="space-y-4 rounded-[24px] bg-[#0c0c0c] p-4 text-sm">
                  {[
                    ["Skills", 84],
                    ["Experience", 72],
                    ["Projects", 68],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <div className="mb-2 flex items-center justify-between text-[#d4d4d4]">
                        <span>{label}</span>
                        <span>{value}</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/10">
                        <div className="h-2 rounded-full bg-gradient-to-r from-[#22D3EE] to-[#8B5CF6]" style={{ width: `${value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </PreviewFrame>
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
}
