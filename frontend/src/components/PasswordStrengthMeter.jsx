const RULES = [
  { label: "8+ chars", test: (value) => value.length >= 8 },
  { label: "Uppercase", test: (value) => /[A-Z]/.test(value) },
  { label: "Lowercase", test: (value) => /[a-z]/.test(value) },
  { label: "Number", test: (value) => /\d/.test(value) },
  { label: "Special", test: (value) => /[^A-Za-z0-9]/.test(value) },
];

export default function PasswordStrengthMeter({ password = "" }) {
  const score = RULES.filter((rule) => rule.test(password)).length;

  return (
    <div className="mt-3">
      <div className="h-2 rounded-full bg-white/8">
        <div className="h-2 rounded-full bg-gradient-to-r from-[#22D3EE] via-[#3B82F6] to-[#8B5CF6] transition-all" style={{ width: `${(score / RULES.length) * 100}%` }} />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {RULES.map((rule) => {
          const active = rule.test(password);

          return (
            <span
              key={rule.label}
              className={`rounded-full border px-3 py-1 text-xs ${
                active ? "border-[#22D3EE]/25 bg-[#0e1826] text-[#67e8f9]" : "border-white/10 bg-white/[0.03] text-[#64748B]"
              }`}
            >
              {rule.label}
            </span>
          );
        })}
      </div>
    </div>
  );
}
