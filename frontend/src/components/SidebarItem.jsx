import { NavLink } from "react-router-dom";

export default function SidebarItem({ to, label, active }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `group flex items-center gap-3 rounded-[22px] px-4 py-3 text-sm transition ${
          isActive || active
            ? "border border-[#22D3EE]/25 bg-[#0e1826] text-white shadow-[0_0_30px_rgba(34,211,238,0.12)]"
            : "border border-transparent text-[#cbd5e1] hover:border-white/10 hover:bg-white/[0.03] hover:text-white"
        }`
      }
    >
      <span className={`h-2.5 w-2.5 rounded-full ${(active ? "bg-[#22D3EE]" : "bg-white/35")} transition group-hover:bg-[#22D3EE]`} />
      <span>{label}</span>
    </NavLink>
  );
}
