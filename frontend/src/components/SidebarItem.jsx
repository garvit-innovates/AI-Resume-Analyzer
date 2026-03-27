import { NavLink } from "react-router-dom";

const icons = {
  dashboard: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="5" height="5" rx="1.4" fill="currentColor" />
      <rect x="9" y="2" width="5" height="3" rx="1.4" fill="currentColor" opacity="0.72" />
      <rect x="9" y="7" width="5" height="7" rx="1.4" fill="currentColor" />
      <rect x="2" y="9" width="5" height="5" rx="1.4" fill="currentColor" opacity="0.72" />
    </svg>
  ),
  upload: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 11V3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M5.2 5.8 8 3l2.8 2.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 13h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  history: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 4v4l2.8 1.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 8A5 5 0 1 1 11.5 4.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M10.9 2.4h2.2v2.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  suggestions: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 2.2a4.6 4.6 0 0 0-2.9 8.2v1.4h5.8v-1.4A4.6 4.6 0 0 0 8 2.2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M6 13h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  users: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="6" cy="5.3" r="2.2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M2.8 12.4c.6-2 2.1-3 3.2-3s2.6 1 3.2 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="11.6" cy="5.9" r="1.6" stroke="currentColor" strokeWidth="1.2" opacity="0.8" />
      <path d="M10.2 11.8c.3-1.3 1.3-2 2.1-2 .7 0 1.6.5 2 1.6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />
    </svg>
  ),
};

export default function SidebarItem({ to, label, active, icon = "dashboard", compact = false }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `group flex items-center gap-3 rounded-[18px] ${compact ? "px-3 py-2.5" : "px-3.5 py-2.5"} text-sm transition ${
          isActive || active
            ? "border border-[#22D3EE]/25 bg-[#0e1826] text-white shadow-[0_0_30px_rgba(34,211,238,0.12)]"
            : "border border-transparent text-[#cbd5e1] hover:border-white/10 hover:bg-white/[0.03] hover:text-white"
        }`
      }
    >
      <span className={`flex ${compact ? "h-7 w-7" : "h-9 w-9"} items-center justify-center rounded-[14px] border transition ${
        active ? "border-[#22D3EE]/25 bg-[#0e1826] text-[#67e8f9]" : "border-white/10 bg-white/[0.02] text-[#94A3B8] group-hover:border-[#22D3EE]/20 group-hover:text-[#67e8f9]"
      }`}>
        {icons[icon] || icons.dashboard}
      </span>
      <span className={compact ? "text-xs" : "font-medium"}>{label}</span>
    </NavLink>
  );
}
