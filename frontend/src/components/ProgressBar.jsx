import { motion } from "framer-motion";

export default function ProgressBar({
  value = 0,
  label,
  hint,
  tone = "cyan",
}) {
  const colors = {
    cyan: "from-[#22D3EE] to-[#3B82F6]",
    purple: "from-[#8B5CF6] to-[#22D3EE]",
    subtle: "from-white/70 to-white/30",
  };

  return (
    <div>
      {(label || hint) && (
        <div className="mb-2 flex items-center justify-between gap-3 text-sm">
          <span className="text-white">{label}</span>
          <span className="text-[#94A3B8]">{hint ?? `${value}%`}</span>
        </div>
      )}
      <div className="h-2.5 rounded-full bg-white/8">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.max(0, Math.min(100, value))}%` }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className={`h-2.5 rounded-full bg-gradient-to-r ${colors[tone] || colors.cyan}`}
        />
      </div>
    </div>
  );
}
