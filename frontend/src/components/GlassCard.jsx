export default function GlassCard({ className = "", children }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl transition hover:border-[#D4AF37]/20 ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),transparent_26%),radial-gradient(circle_at_top,rgba(212,175,55,0.05),transparent_22%)]" />
      <div className="relative">{children}</div>
    </div>
  );
}
