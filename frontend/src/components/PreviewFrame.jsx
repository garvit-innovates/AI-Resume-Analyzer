export default function PreviewFrame({ title = "ResumeX.ai", children, className = "" }) {
  return (
    <div className={`rounded-[32px] border border-white/10 bg-[#0f0f0f]/88 shadow-[0_30px_120px_rgba(0,0,0,0.45)] backdrop-blur-xl ${className}`}>
      <div className="flex items-center justify-between rounded-t-[32px] border-b border-white/10 bg-[#121212] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#22D3EE]/45" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#8B5CF6]/70" />
        </div>
        <p className="text-xs uppercase tracking-[0.35em] text-[#a1a1a1]">{title}</p>
        <div className="w-10" />
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}
