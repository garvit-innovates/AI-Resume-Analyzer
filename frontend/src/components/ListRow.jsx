import { motion } from "framer-motion";

export default function ListRow({ leading, columns = [], action, className = "" }) {
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className={`grid items-center gap-4 rounded-[28px] border border-white/10 bg-white/[0.03] px-4 py-4 transition hover:border-[#22D3EE]/25 hover:bg-white/[0.04] lg:grid-cols-[90px_1.25fr_0.9fr_1fr_190px] ${className}`}
    >
      <div className="flex justify-center">{leading}</div>
      {columns.map((column, index) => (
        <div key={index}>{column}</div>
      ))}
      <div className="flex justify-start lg:justify-end">{action}</div>
    </motion.div>
  );
}
