import { useState } from "react";

export default function PasswordField({ label = "Password", value, onChange, placeholder }) {
  const [visible, setVisible] = useState(false);

  return (
    <label className="block">
      <span className="text-xs uppercase tracking-[0.34em] text-[#a1a1a1]">{label}</span>
      <div className="relative mt-3">
        <input
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          className="w-full rounded-[26px] border border-white/10 bg-[#111827]/75 px-4 py-4 pr-14 text-white outline-none transition placeholder:text-[#64748B] focus:border-[#22D3EE]/45"
          placeholder={placeholder}
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute inset-y-0 right-3 flex items-center justify-center text-[#64748B] transition hover:text-[#22D3EE]"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {visible ? (
              <>
                <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z" />
                <circle cx="12" cy="12" r="3" />
              </>
            ) : (
              <>
                <path d="m3 3 18 18" />
                <path d="M10.58 10.58A2 2 0 0 0 13.42 13.42" />
                <path d="M9.88 5.09A10.94 10.94 0 0 1 12 5c6.4 0 10 7 10 7a13.16 13.16 0 0 1-2.16 2.73" />
                <path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3.6 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
              </>
            )}
          </svg>
        </button>
      </div>
    </label>
  );
}
