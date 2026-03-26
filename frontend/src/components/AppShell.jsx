import { NavLink, useNavigate } from "react-router-dom";

function navClasses(isActive) {
  return `group flex items-center justify-between rounded-2xl px-4 py-3 text-sm transition ${
    isActive
      ? "border border-cyan-400/30 bg-cyan-400/12 text-white shadow-[0_0_30px_rgba(34,211,238,0.12)]"
      : "border border-transparent text-slate-300 hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
  }`;
}

export default function AppShell({
  active,
  eyebrow,
  title,
  description,
  actions,
  children,
}) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("latestAnalysisId");
    navigate("/login");
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),_transparent_28%),radial-gradient(circle_at_right,_rgba(245,158,11,0.14),_transparent_24%),linear-gradient(180deg,_#07111f_0%,_#02040a_45%,_#010103_100%)] text-white">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:72px_72px] opacity-20" />
      <div className="relative mx-auto flex min-h-screen max-w-[1600px]">
        <aside className="hidden w-[290px] shrink-0 border-r border-white/10 bg-slate-950/60 px-6 py-8 backdrop-blur-xl lg:flex lg:flex-col">
          <button className="text-left" onClick={() => navigate("/")}>
            <p className="text-xs uppercase tracking-[0.4em] text-cyan-200/70">Neon ATS</p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight">Resume Forge</h1>
            <p className="mt-2 text-sm text-slate-400">Premium AI resume scoring with startup-grade polish.</p>
          </button>

          <nav className="mt-10 space-y-2">
            <NavLink to="/dashboard" className={({ isActive }) => navClasses(isActive || active === "dashboard")}>
              <span>Dashboard</span>
              <span className="text-xs text-slate-500">01</span>
            </NavLink>
            <NavLink to="/upload" className={({ isActive }) => navClasses(isActive || active === "upload")}>
              <span>Upload Resume</span>
              <span className="text-xs text-slate-500">02</span>
            </NavLink>
            <NavLink to="/history" className={({ isActive }) => navClasses(isActive || active === "history")}>
              <span>History</span>
              <span className="text-xs text-slate-500">03</span>
            </NavLink>
            <NavLink to="/suggestions" className={({ isActive }) => navClasses(isActive || active === "suggestions")}>
              <span>AI Suggestions</span>
              <span className="text-xs text-slate-500">04</span>
            </NavLink>
          </nav>

          <div className="mt-auto rounded-[28px] border border-white/10 bg-white/[0.04] p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Account</p>
            <p className="mt-3 text-lg font-medium text-white">{user.name || "Resume Builder"}</p>
            <p className="mt-1 text-sm text-slate-400">{user.email || "Sign in to save reports"}</p>
            <button
              onClick={handleLogout}
              className="mt-5 w-full rounded-2xl border border-white/10 px-4 py-3 text-sm text-slate-300 transition hover:border-rose-400/30 hover:bg-rose-400/10 hover:text-white"
            >
              Logout
            </button>
          </div>
        </aside>

        <main className="relative flex-1 px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
          <div className="rounded-[32px] border border-white/10 bg-slate-950/40 p-5 shadow-[0_30px_100px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-7 lg:p-8">
            <div className="mb-8 flex flex-col gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.45em] text-cyan-200/70">{eyebrow}</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">{description}</p>
              </div>
              {actions ? <div className="flex flex-wrap items-center gap-3">{actions}</div> : null}
            </div>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
