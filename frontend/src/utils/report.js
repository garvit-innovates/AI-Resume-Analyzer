export function getScoreTone(score = 0) {
  if (score >= 80) return "good";
  if (score >= 55) return "improve";
  return "critical";
}

export function getScoreClasses(score = 0) {
  const tone = getScoreTone(score);
  if (tone === "good") return "text-emerald-300 border-emerald-400/30 bg-emerald-400/10";
  if (tone === "improve") return "text-amber-200 border-amber-400/30 bg-amber-400/10";
  return "text-rose-200 border-rose-400/30 bg-rose-400/10";
}

export function getStatusClasses(status = "") {
  if (status === "Good") return "bg-emerald-400/15 text-emerald-200 ring-1 ring-inset ring-emerald-400/30";
  if (status === "Improve") return "bg-amber-400/15 text-amber-100 ring-1 ring-inset ring-amber-400/30";
  return "bg-rose-400/15 text-rose-100 ring-1 ring-inset ring-rose-400/30";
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
