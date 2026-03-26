import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import api from "../api/axios";
import AppShell from "../components/AppShell";
import GlassCard from "../components/GlassCard";

function AccordionItem({ title, items, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <GlassCard className="overflow-hidden">
      <button
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-center justify-between px-6 py-5 text-left"
      >
        <div>
          <p className="text-sm font-medium text-white">{title}</p>
          <p className="mt-1 text-sm text-slate-400">{items.length} suggestions</p>
        </div>
        <span className="text-sm text-slate-400">{open ? "Close" : "Open"}</span>
      </button>
      {open ? (
        <div className="space-y-3 border-t border-white/10 px-6 py-5">
          {items.map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm leading-7 text-slate-300">
              {item}
            </div>
          ))}
        </div>
      ) : null}
    </GlassCard>
  );
}

export default function Suggestions() {
  const { id } = useParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadSuggestions() {
      try {
        setLoading(true);
        const reportId = id || localStorage.getItem("latestAnalysisId");

        if (reportId) {
          const response = await api.get(`/analysis/${reportId}`);
          setReport(response.data);
        } else {
          const dashboard = await api.get("/analysis/dashboard");
          setReport(dashboard.data.latest);
        }
      } catch (requestError) {
        setError("No suggestion set is available yet. Analyze a resume first.");
      } finally {
        setLoading(false);
      }
    }

    loadSuggestions();
  }, [id]);

  return (
    <AppShell
      active="suggestions"
      eyebrow="AI Suggestions"
      title="Rewrite guidance that goes beyond generic advice"
      description="Use these recommendations to tighten experience bullets, plug skill gaps, and rewrite weak phrasing with stronger ATS language."
      actions={
        <Link
          to={report ? `/report/${report._id}` : "/upload"}
          className="rounded-2xl border border-cyan-400/30 bg-cyan-400/15 px-5 py-3 text-sm font-medium text-white transition hover:bg-cyan-300/20"
        >
          {report ? "Open Detailed Report" : "Analyze Resume"}
        </Link>
      }
    >
      {loading ? <div className="py-20 text-center text-slate-400">Loading suggestions...</div> : null}
      {error && !loading ? <GlassCard className="p-6 text-sm text-rose-100">{error}</GlassCard> : null}
      {report && !loading ? (
        <div className="space-y-5">
          <div className="grid gap-5 lg:grid-cols-3">
            <GlassCard className="p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Target Role</p>
              <p className="mt-4 text-2xl font-semibold">{report.role}</p>
            </GlassCard>
            <GlassCard className="p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Overall Score</p>
              <p className="mt-4 text-2xl font-semibold">{report.overallScore}/100</p>
            </GlassCard>
            <GlassCard className="p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Focus Area</p>
              <p className="mt-4 text-2xl font-semibold">{report.sections?.experience?.status || "Improve"}</p>
            </GlassCard>
          </div>
          <AccordionItem title="Experience improvements" items={report.aiSuggestions?.experience || report.sections?.experience?.suggestions || []} defaultOpen />
          <AccordionItem title="Skills suggestions" items={report.aiSuggestions?.skills || report.sections?.skills?.suggestions || []} />
          <AccordionItem title="Resume rewrite suggestions" items={report.aiSuggestions?.rewrite || report.suggestions || []} />
        </div>
      ) : null}
    </AppShell>
  );
}
