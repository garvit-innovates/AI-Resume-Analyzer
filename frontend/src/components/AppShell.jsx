import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { Container } from "./Layout";
import Logo from "./Logo";
import SectionHeader from "./SectionHeader";
import SidebarItem from "./SidebarItem";

export default function AppShell({
  active,
  eyebrow,
  title,
  description,
  actions,
  children,
}) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050816] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.10),transparent_22%),radial-gradient(circle_at_right,rgba(139,92,246,0.10),transparent_20%),linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:auto,auto,72px_72px,72px_72px] opacity-20" />
      <Container className="relative flex min-h-screen max-w-[1600px]">
        <aside className="hidden w-[282px] shrink-0 border-r border-white/10 bg-[#0B1120]/92 px-5 py-6 backdrop-blur-xl lg:flex lg:flex-col">
          <button className="text-left" onClick={() => navigate("/")}>
            <Logo size="sm" animated={false} />
            <p className="mt-3 text-xs uppercase tracking-[0.42em] text-[#94A3B8]">AI Resume Intelligence</p>
          </button>

          <nav className="mt-10 space-y-2">
            <SidebarItem to="/dashboard" label="Dashboard" active={active === "dashboard"} />
            <SidebarItem to="/upload" label="Upload Resume" active={active === "upload"} />
            <SidebarItem to="/history" label="Previous Scans" active={active === "history"} />
            <SidebarItem to="/suggestions" label="AI Suggestions" active={active === "suggestions"} />
            {user?.role === "admin" ? <SidebarItem to="/admin/users" label="All Users" active={active === "admin-users"} /> : null}
          </nav>

          <div className="mt-auto rounded-[28px] border border-white/10 bg-white/[0.03] p-5">
            <p className="text-xs uppercase tracking-[0.32em] text-[#94A3B8]">Account</p>
            <p className="mt-3 text-lg font-medium text-white">{user?.name || "ResumeX.ai"}</p>
            <p className="mt-1 break-words text-sm text-[#94A3B8]">{user?.email || "Sign in to save reports"}</p>
            <button
              onClick={handleLogout}
              className="mt-5 w-full rounded-[22px] border border-white/10 px-4 py-3 text-sm text-[#cbd5e1] transition hover:border-[#22D3EE]/25 hover:bg-[#0e1826] hover:text-white"
            >
              Logout
            </button>
          </div>
        </aside>

        <main className="relative flex-1 px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
          <div className="rounded-[32px] border border-white/10 bg-[#0B1120]/78 p-4 shadow-[0_30px_100px_rgba(0,0,0,0.38)] backdrop-blur-xl sm:p-6 lg:p-7">
            <div className="border-b border-white/10 pb-5">
              <SectionHeader eyebrow={eyebrow} title={title} description={description} action={actions} />
            </div>
            <div className="pt-5">{children}</div>
          </div>
        </main>
      </Container>
    </div>
  );
}
