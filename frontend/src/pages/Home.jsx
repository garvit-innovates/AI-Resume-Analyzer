import { Link } from "react-router-dom";

const features = [
  {
    title: "ATS score that feels real",
    copy: "Weighted scoring across keywords, skills, experience, projects, and formatting. No vague feedback loops.",
  },
  {
    title: "Detailed section diagnostics",
    copy: "Each category includes issues, suggestions, and a before-versus-after improvement example.",
  },
  {
    title: "Visual insights dashboard",
    copy: "Interactive charts spotlight gaps, missing skills, keyword coverage, and section-level performance.",
  },
];

const steps = [
  "Upload a PDF or DOCX and choose the target role.",
  "The analyzer parses sections, measures ATS compatibility, and detects missing keywords.",
  "Review your dashboard, report, and AI rewrite ideas to ship a stronger resume.",
];

export default function Home() {
  const isAuthed = Boolean(localStorage.getItem("token"));
  const primaryHref = isAuthed ? "/upload" : "/register";
  const primaryLabel = isAuthed ? "Upload Resume" : "Start Free";

  return (
    <div className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.22),_transparent_24%),radial-gradient(circle_at_80%_20%,_rgba(168,85,247,0.14),_transparent_20%),radial-gradient(circle_at_bottom_left,_rgba(234,179,8,0.14),_transparent_25%),linear-gradient(180deg,_#050814_0%,_#03050a_45%,_#010103_100%)] text-white">
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-6 sm:px-8 lg:px-10">
        <nav className="flex items-center justify-between rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 backdrop-blur-xl">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/70">Resume Forge</p>
            <p className="text-sm text-slate-300">AI Resume Analyzer SaaS</p>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Link to="/login" className="hidden text-slate-300 transition hover:text-white sm:inline-flex">
              Login
            </Link>
            <Link
              to={primaryHref}
              className="rounded-full border border-cyan-400/30 bg-cyan-400/15 px-5 py-2.5 font-medium text-white shadow-[0_0_30px_rgba(34,211,238,0.15)] transition hover:border-cyan-300/50 hover:bg-cyan-300/20"
            >
              {primaryLabel}
            </Link>
          </div>
        </nav>

        <section className="relative pt-20 sm:pt-28">
          <div className="max-w-4xl">
            <p className="inline-flex rounded-full border border-amber-400/25 bg-amber-400/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-amber-100">
              Premium dark SaaS experience
            </p>
            <h1 className="mt-8 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl">
              Optimize Your Resume with AI
              <span className="block bg-[linear-gradient(90deg,#67e8f9,#c084fc,#fbbf24)] bg-clip-text text-transparent">
                and understand why it scores.
              </span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
              A futuristic, free-to-use resume analyzer that turns ATS scoring into a clear product workflow:
              upload, inspect weak points, and improve with category-wise guidance.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to={primaryHref}
                className="rounded-full border border-cyan-400/30 bg-cyan-400/15 px-6 py-3 font-medium text-white shadow-[0_0_40px_rgba(34,211,238,0.18)] transition hover:-translate-y-0.5 hover:bg-cyan-300/20"
              >
                {primaryLabel}
              </Link>
              <a
                href="#features"
                className="rounded-full border border-white/10 px-6 py-3 text-slate-200 transition hover:border-white/20 hover:bg-white/[0.04]"
              >
                Explore Features
              </a>
            </div>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-[1.3fr_0.9fr]">
            <div className="rounded-[34px] border border-white/10 bg-white/[0.05] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.35)] backdrop-blur-xl">
              <div className="grid gap-5 sm:grid-cols-3">
                <div className="rounded-[26px] border border-cyan-400/20 bg-slate-950/70 p-5">
                  <p className="text-sm text-slate-400">ATS score</p>
                  <p className="mt-4 text-6xl font-semibold text-cyan-200">91</p>
                  <div className="mt-5 h-2 rounded-full bg-white/8">
                    <div className="h-2 w-[91%] rounded-full bg-[linear-gradient(90deg,#38bdf8,#a855f7)]" />
                  </div>
                </div>
                <div className="rounded-[26px] border border-white/10 bg-slate-950/50 p-5">
                  <p className="text-sm text-slate-400">Missing skills</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {["GraphQL", "AWS", "Testing"].map((item) => (
                      <span key={item} className="rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1 text-xs text-amber-100">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="rounded-[26px] border border-white/10 bg-slate-950/50 p-5">
                  <p className="text-sm text-slate-400">Strong signal</p>
                  <p className="mt-5 text-xl font-medium">Quantified impact in 4 bullets</p>
                  <p className="mt-3 text-sm text-slate-400">Action verbs and metrics are helping this resume surface above average.</p>
                </div>
              </div>
            </div>

            <div className="rounded-[34px] border border-white/10 bg-[linear-gradient(180deg,rgba(6,15,34,0.9),rgba(6,8,18,0.9))] p-6 backdrop-blur-xl">
              <p className="text-xs uppercase tracking-[0.3em] text-violet-200/70">Live preview</p>
              <div className="mt-6 space-y-4">
                <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-300">Keyword match</p>
                    <p className="text-sm text-cyan-200">72%</p>
                  </div>
                  <div className="mt-4 h-2 rounded-full bg-white/8">
                    <div className="h-2 w-[72%] rounded-full bg-[linear-gradient(90deg,#38bdf8,#f59e0b)]" />
                  </div>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-sm text-slate-300">Top fix</p>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    Rewrite experience bullets to lead with impact: action, scope, metric, then tools.
                  </p>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-sm text-slate-300">Before vs after</p>
                  <p className="mt-3 text-xs uppercase tracking-[0.3em] text-slate-500">Before</p>
                  <p className="mt-2 text-sm text-slate-400">Worked on dashboards and APIs.</p>
                  <p className="mt-4 text-xs uppercase tracking-[0.3em] text-slate-500">After</p>
                  <p className="mt-2 text-sm text-white">Built analytics dashboards and APIs that cut reporting time by 42% for internal teams.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="mt-28">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/70">Features</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">Built like a sharp SaaS product, not a toy demo.</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-400">
              The experience is free, but the polish is premium: glow effects, glassmorphism cards, visual charts, and deep analysis modules.
            </p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="rounded-[30px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-400/25"
              >
                <p className="text-sm text-slate-500">0{index + 1}</p>
                <h3 className="mt-6 text-2xl font-medium">{feature.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-400">{feature.copy}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-28 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[34px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.35em] text-amber-100/70">How It Works</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">Three steps from upload to optimized resume.</h2>
            <div className="mt-8 space-y-6">
              {steps.map((step, index) => (
                <div key={step} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/25 bg-cyan-400/10 text-sm text-cyan-100">
                    0{index + 1}
                  </div>
                  <p className="pt-2 text-sm leading-7 text-slate-300">{step}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[34px] border border-white/10 bg-[linear-gradient(135deg,rgba(10,16,34,0.92),rgba(7,8,12,0.92))] p-7">
            <p className="text-xs uppercase tracking-[0.35em] text-violet-200/70">Dashboard Preview</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5">
                <p className="text-sm text-slate-400">Section scores</p>
                <div className="mt-5 space-y-3">
                  {[
                    ["Skills", "84%"],
                    ["Experience", "67%"],
                    ["Projects", "59%"],
                    ["Formatting", "76%"],
                  ].map(([name, value]) => (
                    <div key={name}>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="text-slate-300">{name}</span>
                        <span className="text-slate-500">{value}</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/8">
                        <div className="h-2 rounded-full bg-[linear-gradient(90deg,#38bdf8,#a855f7)]" style={{ width: value }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5">
                <p className="text-sm text-slate-400">Smart warnings</p>
                <div className="mt-5 space-y-3">
                  {[
                    "No metrics found in 3 experience bullets.",
                    "Target role mentions GraphQL and AWS, but your resume does not.",
                    "Portfolio link missing from header.",
                  ].map((item) => (
                    <div key={item} className="rounded-2xl border border-rose-400/20 bg-rose-400/8 px-4 py-3 text-sm text-rose-100">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-28 rounded-[38px] border border-white/10 bg-[linear-gradient(135deg,rgba(10,23,48,0.85),rgba(11,9,15,0.9))] px-8 py-12 text-center shadow-[0_30px_100px_rgba(0,0,0,0.35)]">
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-100/70">Completely Free</p>
          <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">Premium experience, zero payment wall.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300">
            Sign up, upload a resume, and get ATS scoring, charts, structured feedback, and AI suggestions without checkout friction.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to={primaryHref}
              className="rounded-full border border-cyan-400/30 bg-cyan-400/15 px-6 py-3 font-medium text-white shadow-[0_0_40px_rgba(34,211,238,0.18)] transition hover:-translate-y-0.5 hover:bg-cyan-300/20"
            >
              {primaryLabel}
            </Link>
            <Link to="/login" className="rounded-full border border-white/10 px-6 py-3 text-slate-200 transition hover:border-white/20 hover:bg-white/[0.04]">
              I already have an account
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
