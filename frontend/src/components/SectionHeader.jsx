export default function SectionHeader({ eyebrow, title, description, action }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow ? <p className="text-xs uppercase tracking-[0.38em] text-[#22D3EE]">{eyebrow}</p> : null}
        <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">{title}</h3>
        {description ? <p className="mt-2 max-w-2xl text-sm leading-7 text-[#94A3B8]">{description}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
