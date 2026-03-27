export function getScoreTone(score = 0) {
  if (score >= 80) return "good";
  if (score >= 55) return "improve";
  return "critical";
}

export function getScoreClasses(score = 0) {
  const tone = getScoreTone(score);
  if (tone === "good") return "text-[#67e8f9] border-[#22D3EE]/20 bg-[#0e1826]";
  if (tone === "improve") return "text-[#cbd5e1] border-[#8B5CF6]/20 bg-[#151126]";
  return "text-white border-white/10 bg-[#141414]";
}

export function getStatusClasses(status = "") {
  if (status === "Good") return "bg-[#0e1826] text-[#67e8f9] ring-1 ring-inset ring-[#22D3EE]/20";
  if (status === "Improve") return "bg-[#151126] text-[#ddd6fe] ring-1 ring-inset ring-[#8B5CF6]/20";
  return "bg-[#141414] text-white ring-1 ring-inset ring-white/10";
}

export function formatDate(value) {
  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function shorten(text = "", limit = 140) {
  if (text.length <= limit) return text;
  return `${text.slice(0, limit).trim()}...`;
}
