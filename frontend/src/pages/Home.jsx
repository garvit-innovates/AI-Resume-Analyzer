import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import { ScoreRing, SimpleBarChart, SimplePieChart } from "../components/Charts";
import Footer from "../components/Footer";
import Logo from "../components/Logo";
import PreviewFrame from "../components/PreviewFrame";
import { useAuth } from "../context/AuthContext";

const thoughtLines = ["Analyze. Improve. Get Hired.", "Your Resume, Upgraded by AI.", "From Resume to Real Opportunities."];

const sectionScores = [
  { name: "Skills", score: 88 },
  { name: "Experience", score: 81 },
  { name: "Projects", score: 74 },
  { name: "Formatting", score: 92 },
];

const flowSteps = [
  { title: "Upload Resume", subtitle: "Secure drag-and-drop parsing" },
  { title: "AI Review", subtitle: "Structure, impact, and keyword scan" },
  { title: "ATS Score", subtitle: "Instant recruiter-readiness signal" },
  { title: "Actionable Insights", subtitle: "Rewrite ideas and missing skills" },
];

const features = [
  {
    label: "Resume Analysis",
    title: "See how strong your resume really is",
    description: "ATS scoring, formatting health, and section-level quality checks in a single cinematic workspace.",
  },
  {
    label: "Smart Insights",
    title: "Fix weak points with AI guidance",
    description: "Get warnings, rewrite suggestions, and relevance tips tuned for modern hiring workflows.",
  },
  {
    label: "Skill Breakdown",
    title: "Understand what recruiters notice first",
    description: "Spot strengths, gaps, and keyword opportunities with clean visual analytics.",
  },
];

const insightItems = [
  { title: "Missing measurable impact", tone: "warning" },
  { title: "Add role-specific keywords", tone: "info" },
  { title: "Summary reads too generic", tone: "warning" },
];

const comparisonScores = [
  { label: "Before AI", value: 58 },
  { label: "After ResumeX", value: 91 },
];

function SectionHeading({ eyebrow, title, body, centered = false }) {
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <p className="text-xs uppercase tracking-[0.42em] text-[#22D3EE]">{eyebrow}</p>
      <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">{title}</h2>
      <p className="mt-4 text-base leading-8 text-[#94A3B8]">{body}</p>
    </div>
  );
}

function GradientOrb({ className }) {
  return (
    <motion.div
      animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.7, 0.45] }}
      transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      className={`pointer-events-none absolute rounded-full blur-3xl ${className}`}
    />
  );
}

export default function Home() {
  const { isAuthenticated } = useAuth();
  const primaryHref = isAuthenticated ? "/upload" : "/register";
  const primaryLabel = isAuthenticated ? "Open Workspace" : "Get Started";

  return (
    <div className="min-h-screen overflow-hidden bg-[#050816] text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.14),transparent_22%),radial-gradient(circle_at_80%_10%,rgba(59,130,246,0.12),transparent_22%),radial-gradient(circle_at_50%_85%,rgba(139,92,246,0.12),transparent_20%),linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:auto,auto,auto,74px_74px,74px_74px]" />
      <GradientOrb className="-left-24 top-24 h-72 w-72 bg-[#22D3EE]/15" />
      <GradientOrb className="right-0 top-1/3 h-80 w-80 bg-[#8B5CF6]/15" />

      <div className="relative mx-auto max-w-[1380px] px-4 pb-12 pt-5 sm:px-6 lg:px-8">
        <motion.nav
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between rounded-full border border-white/10 bg-[#0B1120]/90 px-4 py-3 backdrop-blur-xl sm:px-5"
        >
          <Logo size="sm" animated={false} />
          <div className="hidden items-center gap-6 text-sm text-[#94A3B8] lg:flex">
            <a href="#demo" className="transition hover:text-white">
              Product
            </a>
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#analytics" className="transition hover:text-white">
              Analytics
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="hidden text-sm text-[#dbe6ff] transition hover:text-white sm:inline-flex">
              Login
            </Link>
            <Link
              to={primaryHref}
              className="rounded-full border border-[#22D3EE]/25 bg-[#0f1a2f] px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_25px_rgba(34,211,238,0.18)] transition hover:scale-[1.02] hover:border-[#22D3EE]/40 hover:bg-[#15233d]"
            >
              Open Workspace
            </Link>
          </div>
        </motion.nav>

        <section className="grid min-h-[calc(100vh-96px)] items-center gap-6 py-6 xl:grid-cols-[0.98fr_1.02fr] xl:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-[720px]"
          >
            <p className="text-xs uppercase tracking-[0.42em] text-[#22D3EE]">ResumeX.ai</p>
            <h1 className="mt-4 text-5xl font-semibold leading-[0.9] tracking-[-0.07em] text-white sm:text-6xl lg:text-[4.8rem] xl:text-[5.35rem]">
              Smarter Resume
              <br />
              Intelligence
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#94A3B8] sm:text-[1.02rem]">
              Turn your resume into a high-conviction job asset with AI-powered scoring, insights, and recruiter-ready improvements.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to={primaryHref}
                className="rounded-full border border-[#22D3EE]/25 bg-[#0f1a2f] px-7 py-3 font-medium text-white shadow-[0_0_28px_rgba(34,211,238,0.2)] transition hover:scale-[1.03] hover:bg-[#15233d]"
              >
                Open Workspace
              </Link>
              <Link
                to="/login"
                className="rounded-full border border-white/10 bg-white/[0.03] px-7 py-3 font-medium text-[#dce7fb] transition hover:scale-[1.03] hover:bg-white/[0.06]"
              >
                Login
              </Link>
            </div>

            <div className="mt-6 grid gap-2.5 text-sm text-[#c8d5ee] sm:max-w-xl">
              {thoughtLines.map((line, index) => (
                <motion.div
                  key={line}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, delay: 0.25 + index * 0.1 }}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 backdrop-blur-xl"
                >
                  {line}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mx-auto w-full max-w-[600px] xl:max-w-[640px]"
          >
            <PreviewFrame title="Live Resume Intelligence" className="mx-auto max-w-[590px]">
              <div className="grid gap-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.42em] text-[#22D3EE]">ATS Preview</p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-[-0.05em] text-white sm:text-3xl lg:text-[2rem]">Resume performance dashboard</h2>
                  </div>
                  <motion.div
                    animate={{
                      boxShadow: [
                        "0 0 0 rgba(34,211,238,0.12)",
                        "0 0 22px rgba(34,211,238,0.28)",
                        "0 0 0 rgba(34,211,238,0.12)",
                      ],
                    }}
                    transition={{ duration: 2.6, repeat: Number.POSITIVE_INFINITY }}
                    className="rounded-full border border-[#22D3EE]/30 bg-[#101a2d] px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-[#9ee8f6]"
                  >
                    Live score
                  </motion.div>
                </div>

                <div className="grid gap-4 md:grid-cols-[0.84fr_1.16fr]">
                  <div className="rounded-[28px] border border-white/10 bg-[#111827]/60 p-4">
                    <div className="flex min-h-[280px] items-center justify-center sm:min-h-[300px]">
                      <ScoreRing value={91} label="ATS score" size={220} strokeWidth={15} />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-[24px] border border-white/10 bg-[#111827]/60 p-4">
                      <p className="text-xs uppercase tracking-[0.35em] text-[#22D3EE]">Section health</p>
                      <div className="mt-4">
                        <SimpleBarChart data={sectionScores} />
                      </div>
                    </div>

                    <div className="rounded-[24px] border border-white/10 bg-[#111827]/60 p-4">
                      <p className="text-xs uppercase tracking-[0.35em] text-[#22D3EE]">AI summary</p>
                      <p className="mt-4 text-sm leading-7 text-[#c9d4ea]">
                        Strong skills coverage and formatting quality. Add measurable impact and target more role-specific keywords.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </PreviewFrame>

          </motion.div>
        </section>

        <section id="demo" className="py-12 sm:py-16">
          <SectionHeading
            eyebrow="Visual Demo"
            title="See the full path from resume upload to hiring insight."
            body="The product flow stays visual and fast: parse the file, analyze it with AI, generate ATS scoring, and surface practical next steps."
          />

          <div className="mt-10 grid gap-4 lg:grid-cols-4">
            {flowSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative rounded-[28px] border border-white/10 bg-[#0B1120]/78 p-6 backdrop-blur-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#22D3EE]/30 bg-[#101a2d] text-sm font-semibold text-[#9ee8f6]">
                    0{index + 1}
                  </div>
                  {index < flowSteps.length - 1 ? (
                    <div className="hidden h-px flex-1 bg-gradient-to-r from-[#22D3EE]/60 to-transparent lg:block" />
                  ) : null}
                </div>
                <h3 className="mt-6 text-2xl font-semibold tracking-[-0.04em] text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#94A3B8]">{step.subtitle}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="features" className="py-12 sm:py-16">
          <SectionHeading
            eyebrow="Features"
            title="Visual-first product sections that explain value at a glance."
            body="Every block balances a small amount of copy with a strong product preview so users understand the platform before they read deeply."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="rounded-[32px] border border-white/10 bg-[#0B1120]/85 p-5 backdrop-blur-xl"
            >
              <p className="text-xs uppercase tracking-[0.35em] text-[#22D3EE]">{features[0].label}</p>
              <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white">{features[0].title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#94A3B8]">{features[0].description}</p>
              <div className="mt-6">
                <PreviewFrame title="ATS Score">
                  <div className="rounded-[24px] border border-white/10 bg-[#0e1422] p-4">
                    <div className="flex min-h-[250px] items-center justify-center">
                      <ScoreRing value={91} label="overall" size={215} strokeWidth={15} />
                    </div>
                  </div>
                </PreviewFrame>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.08 }}
              className="rounded-[32px] border border-white/10 bg-[#0B1120]/85 p-5 backdrop-blur-xl"
            >
              <p className="text-xs uppercase tracking-[0.35em] text-[#22D3EE]">{features[1].label}</p>
              <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white">{features[1].title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#94A3B8]">{features[1].description}</p>
              <div className="mt-6">
                <PreviewFrame title="Suggestions">
                  <div className="space-y-3 rounded-[24px] border border-white/10 bg-[#0e1422] p-4">
                    {insightItems.map((item) => (
                      <div key={item.title} className="rounded-[18px] border border-white/10 bg-white/[0.03] px-4 py-3">
                        <div className="flex items-center gap-3">
                          <span
                            className={`h-2.5 w-2.5 rounded-full ${
                              item.tone === "warning" ? "bg-[#f59e0b]" : "bg-[#22D3EE]"
                            }`}
                          />
                          <span className="text-sm text-[#d8e3f7]">{item.title}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </PreviewFrame>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.16 }}
              className="rounded-[32px] border border-white/10 bg-[#0B1120]/85 p-5 backdrop-blur-xl"
            >
              <p className="text-xs uppercase tracking-[0.35em] text-[#22D3EE]">{features[2].label}</p>
              <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white">{features[2].title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#94A3B8]">{features[2].description}</p>
              <div className="mt-6">
                <PreviewFrame title="Breakdown">
                  <div className="rounded-[24px] border border-white/10 bg-[#0e1422] p-4">
                    <SimpleBarChart data={sectionScores.slice(0, 3)} />
                  </div>
                </PreviewFrame>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="analytics" className="py-12 sm:py-16">
          <SectionHeading
            eyebrow="Analytics Showcase"
            title="Clean metrics that make the improvement feel real."
            body="Keyword coverage, section progress, and before-versus-after scoring help users trust the system quickly."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <PreviewFrame title="Keyword Match">
              <div className="grid gap-5 rounded-[28px] border border-white/10 bg-[#0d1320] p-5 md:grid-cols-[0.9fr_1.1fr]">
                <div className="flex items-center justify-center">
                  <SimplePieChart matched={87} missing={13} />
                </div>
                <div className="space-y-4">
                  <div className="rounded-[20px] border border-white/10 bg-white/[0.03] p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-[#22D3EE]">Coverage insight</p>
                    <p className="mt-3 text-sm leading-7 text-[#d7e1f5]">
                      Most core keywords are present, but leadership and ownership language can be strengthened for higher relevance.
                    </p>
                  </div>
                  <div className="rounded-[20px] border border-white/10 bg-white/[0.03] p-4">
                    <SimpleBarChart data={sectionScores} />
                  </div>
                </div>
              </div>
            </PreviewFrame>

            <PreviewFrame title="Score Comparison">
              <div className="rounded-[28px] border border-white/10 bg-[#0d1320] p-5">
                <div className="grid gap-5 md:grid-cols-2">
                  {comparisonScores.map((item, index) => (
                    <div key={item.label} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
                      <p className="text-xs uppercase tracking-[0.3em] text-[#94A3B8]">{item.label}</p>
                      <p className="mt-4 text-5xl font-semibold tracking-[-0.05em] text-white">{item.value}</p>
                      <div className="mt-5 h-2 rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.value}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, delay: index * 0.12 }}
                          className={`h-2 rounded-full ${index === 0 ? "bg-[#64748B]" : "bg-gradient-to-r from-[#22D3EE] via-[#3B82F6] to-[#8B5CF6]"}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
                  <div className="rounded-[22px] border border-white/10 bg-white/[0.03] p-5">
                    <p className="text-xs uppercase tracking-[0.3em] text-[#22D3EE]">Improvement Note</p>
                    <p className="mt-4 text-lg leading-8 text-white">
                      Better structure, stronger keyword alignment, and clearer impact statements create a more interview-ready resume.
                    </p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                    {[
                      ["+33", "Score lift"],
                      ["87%", "Keyword match"],
                      ["Ready", "ATS status"],
                    ].map(([value, label]) => (
                      <div key={label} className="rounded-[20px] border border-white/10 bg-white/[0.03] px-4 py-4">
                        <p className="text-2xl font-semibold tracking-[-0.05em] text-white">{value}</p>
                        <p className="mt-1 text-xs uppercase tracking-[0.26em] text-[#94A3B8]">{label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </PreviewFrame>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <SectionHeading
            eyebrow="Upload Preview"
            title="Start with a single upload."
            body="Make the first action feel effortless with a glowing drag-and-drop area that keeps the landing page conversion-focused."
            centered
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="mx-auto mt-10 max-w-3xl rounded-[36px] border border-[#22D3EE]/20 bg-[linear-gradient(180deg,rgba(11,17,32,0.95),rgba(11,17,32,0.82))] p-8 shadow-[0_0_50px_rgba(34,211,238,0.08)]"
          >
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 0 rgba(34,211,238,0.08)",
                  "0 0 32px rgba(34,211,238,0.18)",
                  "0 0 0 rgba(34,211,238,0.08)",
                ],
              }}
              transition={{ duration: 2.8, repeat: Number.POSITIVE_INFINITY }}
              className="rounded-[28px] border border-dashed border-[#22D3EE]/35 bg-[#08111f] px-6 py-14 text-center"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#22D3EE]/25 bg-[#0f1a2f]">
                <span className="text-2xl text-[#22D3EE]">+</span>
              </div>
              <h3 className="mt-6 text-3xl font-semibold tracking-[-0.04em] text-white">Upload your resume</h3>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-[#94A3B8]">
                Drag and drop a PDF or DOCX to unlock ATS scoring, AI improvement guidance, and clear next-step recommendations.
              </p>
              <Link
                to={primaryHref}
                className="mt-8 inline-flex rounded-full border border-[#22D3EE]/25 bg-[#0f1a2f] px-7 py-3 text-sm font-medium text-white transition hover:scale-[1.03] hover:bg-[#15233d]"
              >
                {primaryLabel}
              </Link>
            </motion.div>
          </motion.div>
        </section>

        <section className="pb-16 pt-8 sm:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            className="rounded-[40px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.12),transparent_30%),linear-gradient(180deg,rgba(11,17,32,0.98),rgba(11,17,32,0.82))] px-6 py-16 text-center shadow-[0_30px_120px_rgba(0,0,0,0.35)] sm:px-10"
          >
            <p className="text-xs uppercase tracking-[0.42em] text-[#22D3EE]">Final CTA</p>
            <h2 className="mt-5 text-5xl font-semibold tracking-[-0.06em] text-white sm:text-7xl">Your next opportunity starts here.</h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#94A3B8]">
              Give your resume the intelligence, polish, and clarity it needs to compete like a top-tier professional profile.
            </p>
            <Link
              to={primaryHref}
              className="mt-8 inline-flex rounded-full border border-[#22D3EE]/25 bg-[#0f1a2f] px-8 py-3.5 font-medium text-white shadow-[0_0_28px_rgba(34,211,238,0.18)] transition hover:scale-[1.03] hover:bg-[#15233d]"
            >
              Get Started
            </Link>
          </motion.div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
