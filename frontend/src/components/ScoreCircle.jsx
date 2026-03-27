import Card from "./Card";
import { ScoreRing } from "./Charts";

export default function ScoreCircle({ value, label = "Resume score", caption, className = "" }) {
  return (
    <Card className={`p-4 ${className}`}>
      <div className="flex flex-col items-center justify-center gap-4 py-2">
        <div className="relative">
          <ScoreRing value={value} label={label} />
        </div>
        {caption ? <p className="max-w-xs text-center text-sm leading-7 text-[#94A3B8]">{caption}</p> : null}
      </div>
    </Card>
  );
}
