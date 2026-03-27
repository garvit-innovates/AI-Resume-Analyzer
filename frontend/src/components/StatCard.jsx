import Card from "./Card";

export default function StatCard({ label, value, hint }) {
  return (
    <Card className="p-4">
      <p className="text-xs uppercase tracking-[0.32em] text-[#94A3B8]">{label}</p>
      <p className="mt-4 text-4xl font-semibold tracking-tight text-white">{value}</p>
      {hint ? <p className="mt-2 text-sm text-[#94A3B8]">{hint}</p> : null}
    </Card>
  );
}
