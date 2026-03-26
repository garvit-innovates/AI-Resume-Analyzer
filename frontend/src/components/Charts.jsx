export function ScoreRing({ value = 0, label = "Score" }) {
  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, value));
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="flex items-center justify-center">
      <svg width="240" height="240" viewBox="0 0 240 240" className="-rotate-90">
        <defs>
          <linearGradient id="score-ring-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="55%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
        <circle cx="120" cy="120" r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="18" />
        <circle
          cx="120"
          cy="120"
          r={radius}
          fill="none"
          stroke="url(#score-ring-gradient)"
          strokeWidth="18"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="pointer-events-none absolute text-center">
        <p className="text-5xl font-semibold text-white">{clamped}</p>
        <p className="mt-2 text-sm text-slate-400">{label}</p>
      </div>
    </div>
  );
}

export function SimpleBarChart({ data = [] }) {
  const maxValue = Math.max(...data.map((item) => item.score || 0), 100);
  const colors = ["#38bdf8", "#818cf8", "#c084fc", "#f59e0b", "#22c55e", "#fb7185", "#67e8f9"];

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
                background: colors[index % colors.length],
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
          background: `conic-gradient(#38bdf8 0deg ${matchedAngle}deg, #fb7185 ${matchedAngle}deg 360deg)`,
        }}
      >
        <div className="m-[22px] flex h-[132px] w-[132px] items-center justify-center rounded-full bg-slate-950 text-center">
          <div>
            <p className="text-3xl font-semibold text-white">{Math.round((matched / total) * 100)}%</p>
            <p className="mt-1 text-xs uppercase tracking-[0.3em] text-slate-500">Coverage</p>
          </div>
        </div>
      </div>
      <div className="mt-5 flex gap-4 text-sm">
        <div className="flex items-center gap-2 text-slate-300">
          <span className="h-3 w-3 rounded-full bg-cyan-400" />
          Matched: {matched}
        </div>
        <div className="flex items-center gap-2 text-slate-300">
          <span className="h-3 w-3 rounded-full bg-rose-400" />
          Missing: {missing}
        </div>
      </div>
    </div>
  );
}
