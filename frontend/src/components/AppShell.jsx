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
  const navItems =
    user?.role === "admin"
      ? [{ to: "/admin/users", label: "All Users", key: "admin-users", icon: "users" }]
      : [
          { to: "/dashboard", label: "Dashboard", key: "dashboard", icon: "dashboard" },
          { to: "/upload", label: "Upload Resume", key: "upload", icon: "upload" },
          { to: "/history", label: "Previous Scans", key: "history", icon: "history" },
          { to: "/suggestions", label: "AI Suggestions", key: "suggestions", icon: "suggestions" },
        ];

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#050816] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.10),transparent_22%),radial-gradient(circle_at_right,rgba(139,92,246,0.10),transparent_20%),linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:auto,auto,72px_72px,72px_72px] opacity-20" />
      <Container className="relative min-h-screen max-w-[1600px] lg:pl-[228px] xl:pl-[244px]">
        <aside className="hidden h-screen overflow-y-auto border-r border-white/10 bg-[#0B1120]/92 px-3 py-4 backdrop-blur-xl lg:fixed lg:inset-y-0 lg:left-0 lg:z-20 lg:flex lg:w-[228px] lg:flex-col xl:w-[244px] xl:px-4 xl:py-5">
          <button className="text-left" onClick={() => navigate("/")}>
            <Logo size="sm" animated={false} />
          </button>

          <nav className="mt-6 space-y-1.5">
            {navItems.map((item) => (
              <SidebarItem key={item.key} to={item.to} label={item.label} icon={item.icon} active={active === item.key} />
            ))}
          </nav>

          <div className="mt-5 rounded-[22px] border border-white/10 bg-white/[0.03] p-3.5 lg:mt-auto">
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#94A3B8]">Account</p>
            <div className="mt-3 space-y-1.5">
              <p className="truncate text-[15px] font-semibold text-white">{user?.name || "ResumeX.ai"}</p>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#22D3EE]">Workspace active</p>
              <p className="break-words text-xs leading-5 text-[#94A3B8]">{user?.email || "Sign in to save reports"}</p>
            </div>
            <button
              onClick={handleLogout}
              className="mt-3.5 w-full rounded-[16px] border border-white/10 px-4 py-2 text-sm text-[#cbd5e1] transition hover:border-[#22D3EE]/25 hover:bg-[#0e1826] hover:text-white"
            >
              Logout
            </button>
          </div>
        </aside>

        <main className="relative min-w-0 flex-1 px-4 py-4 sm:px-5 sm:py-5 lg:px-6 lg:py-5">
          <div className="mb-4 rounded-[28px] border border-white/10 bg-[#0B1120]/80 p-3 backdrop-blur-xl lg:hidden">
            <div className="flex items-center justify-between gap-3">
              <button className="min-w-0 text-left" onClick={() => navigate("/")}>
                <Logo size="sm" animated={false} className="min-w-0" />
              </button>
              <button
                onClick={handleLogout}
                className="shrink-0 rounded-full border border-white/10 px-3 py-2 text-xs font-medium text-[#cbd5e1] transition hover:border-[#22D3EE]/25 hover:bg-[#0e1826] hover:text-white"
              >
                Logout
              </button>
            </div>

            <nav className="mt-4 flex flex-wrap gap-2">
              {navItems.map((item) => (
                <SidebarItem key={item.key} to={item.to} label={item.label} icon={item.icon} active={active === item.key} compact />
              ))}
            </nav>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-[#0B1120]/78 p-4 shadow-[0_30px_100px_rgba(0,0,0,0.38)] backdrop-blur-xl sm:p-5 lg:p-6">
            <div className="border-b border-white/10 pb-4">
              <SectionHeader eyebrow={eyebrow} title={title} description={description} action={actions} />
            </div>
            <div className="pt-4">{children}</div>
          </div>
        </main>
      </Container>
    </div>
  );
}
