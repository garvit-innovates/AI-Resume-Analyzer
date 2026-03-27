import { motion } from "framer-motion";

export default function Logo({ size = "md", animated = true, className = "" }) {
  const styles = {
    sm: {
      box: "h-10 w-10 rounded-xl",
      line: "h-[2px] w-6",
      text: "text-lg",
      gap: "gap-3",
      sub: "text-[10px]",
    },
    md: {
      box: "h-12 w-12 rounded-2xl",
      line: "h-[2.5px] w-7",
      text: "text-2xl",
      gap: "gap-4",
      sub: "text-[11px]",
    },
    lg: {
      box: "h-16 w-16 rounded-[20px]",
      line: "h-[3px] w-9",
      text: "text-4xl",
      gap: "gap-5",
      sub: "text-xs",
    },
  }[size] || {
    box: "h-12 w-12 rounded-2xl",
    line: "h-[2.5px] w-7",
    text: "text-2xl",
    gap: "gap-4",
    sub: "text-[11px]",
  };

  const Wrapper = animated ? motion.div : "div";

  return (
    <Wrapper
      initial={animated ? { opacity: 0, scale: 0.94, y: 6 } : undefined}
      animate={animated ? { opacity: 1, scale: 1, y: 0 } : undefined}
      transition={{ duration: 0.55, ease: "easeOut" }}
      whileHover={animated ? { scale: 1.03 } : undefined}
      className={`inline-flex items-center ${styles.gap} ${className}`}
    >
      <motion.div
        animate={
          animated
            ? {
                boxShadow: [
                  "0 0 0 rgba(34,211,238,0.10)",
                  "0 0 24px rgba(34,211,238,0.22)",
                  "0 0 0 rgba(34,211,238,0.10)",
                ],
              }
            : undefined
        }
        transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        className={`relative flex items-center justify-center border border-[#22D3EE]/35 bg-[#111827] ${styles.box}`}
      >
        <motion.span
          animate={animated ? { rotate: [0, 4, 0, -4, 0] } : undefined}
          transition={{ duration: 5.2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className={`absolute ${styles.line} rotate-45 rounded-full bg-[#22D3EE]`}
        />
        <motion.span
          animate={animated ? { rotate: [0, -4, 0, 4, 0] } : undefined}
          transition={{ duration: 5.2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className={`absolute ${styles.line} -rotate-45 rounded-full bg-[#8B5CF6]`}
        />
      </motion.div>
      <div>
        <motion.p
          initial={animated ? { opacity: 0, y: 8 } : undefined}
          animate={animated ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.45, delay: 0.08 }}
        className={`${styles.text} font-semibold tracking-tight text-white`}
      >
          Resume<span className="text-[#22D3EE]">X</span>.ai
        </motion.p>
        <p className={`${styles.sub} uppercase tracking-[0.38em] text-[#a1a1a1]`}>AI Resume Intelligence</p>
      </div>
    </Wrapper>
  );
}
