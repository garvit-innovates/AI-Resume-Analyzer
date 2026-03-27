import { motion } from "framer-motion";

export default function Card({ className = "", children, hover = true }) {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.01 } : undefined}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={`relative overflow-hidden rounded-[28px] border border-white/10 bg-[rgba(255,255,255,0.03)] shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),transparent_26%),radial-gradient(circle_at_top,rgba(34,211,238,0.08),transparent_20%),radial-gradient(circle_at_right,rgba(139,92,246,0.08),transparent_20%)]" />
      <div className="relative">{children}</div>
    </motion.div>
  );
}
