import { useRef } from "react";

export default function OtpInput({ value, onChange }) {
  const refs = useRef([]);
  const digits = (value || "").padEnd(6, " ").slice(0, 6).split("");

  function setDigit(index, nextValue) {
    const clean = nextValue.replace(/\D/g, "").slice(-1);
    const nextDigits = [...digits];
    nextDigits[index] = clean || " ";
    onChange(nextDigits.join("").trim());

    if (clean && refs.current[index + 1]) {
      refs.current[index + 1].focus();
    }
  }

  function onKeyDown(index, event) {
    if (event.key === "Backspace" && !digits[index]?.trim() && refs.current[index - 1]) {
      refs.current[index - 1].focus();
    }
  }

  return (
    <div className="flex gap-3">
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(element) => {
            refs.current[index] = element;
          }}
          inputMode="numeric"
          maxLength={1}
          value={digit.trim()}
          onChange={(event) => setDigit(index, event.target.value)}
          onKeyDown={(event) => onKeyDown(index, event)}
          className="h-16 w-14 rounded-[22px] border border-white/10 bg-[#171717] text-center text-2xl font-semibold text-white outline-none transition focus:border-[#D4AF37]/55"
        />
      ))}
    </div>
  );
}
