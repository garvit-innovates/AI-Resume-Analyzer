import { motion } from "framer-motion";

export function ScoreRing({ value = 0, label = "Score", size = 240, strokeWidth = 18 }) {
  const center = size / 2;
  const radius = (size - strokeWidth) / 2 - 6;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, value));
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="flex items-center justify-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle cx={center} cy={center} r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={strokeWidth} />
        <motion.circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="url(#scoreGradient)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        />
        <defs>
          <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="55%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="pointer-events-none absolute text-center">
        <p className="text-5xl font-semibold text-white sm:text-6xl">{clamped}</p>
        <p className="mt-2 text-sm uppercase tracking-[0.35em] text-[#a1a1a1]">{label}</p>
      </div>
    </div>
  );
}

export function SimpleBarChart({ data = [] }) {
  const maxValue = Math.max(...data.map((item) => item.score || 0), 100);

  return (
    <div className="space-y-4">
      {data.map((item, index) => (
        <div key={item.name}>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-slate-300">{item.name}</span>
            <span className="text-slate-500">{item.score}</span>
          </div>
          <div className="h-3 rounded-full bg-white/8">
            <div
              className="h-3 rounded-full"
              style={{
                width: `${((item.score || 0) / maxValue) * 100}%`,
                background:
                  index % 2 === 0
                    ? "linear-gradient(90deg, #22D3EE 0%, #3B82F6 55%, #8B5CF6 100%)"
                    : "rgba(255,255,255,0.72)",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function SimplePieChart({ matched = 0, missing = 0 }) {
  const total = matched + missing || 1;
  const matchedAngle = (matched / total) * 360;

  return (
    <div className="flex flex-col items-center">
      <div
        className="h-44 w-44 rounded-full"
        style={{
          background: `conic-gradient(#22D3EE 0deg, #3B82F6 ${matchedAngle * 0.6}deg, #8B5CF6 ${matchedAngle}deg, rgba(255,255,255,0.18) ${matchedAngle}deg 360deg)`,
        }}
      >
        <div className="m-[22px] flex h-[132px] w-[132px] items-center justify-center rounded-full bg-[#0f0f0f] text-center">
          <div>
            <p className="text-3xl font-semibold text-white">{Math.round((matched / total) * 100)}%</p>
            <p className="mt-1 text-xs uppercase tracking-[0.3em] text-[#7b7b7b]">Coverage</p>
          </div>
        </div>
      </div>
      <div className="mt-5 flex gap-4 text-sm">
        <div className="flex items-center gap-2 text-slate-300">
          <span className="h-3 w-3 rounded-full bg-[#22D3EE]" />
          Matched: {matched}
        </div>
        <div className="flex items-center gap-2 text-slate-300">
          <span className="h-3 w-3 rounded-full bg-white/30" />
          Missing: {missing}
        </div>
      </div>
    </div>
  );
}
