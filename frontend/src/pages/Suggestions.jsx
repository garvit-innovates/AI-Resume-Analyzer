import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import api from "../api/axios";
import AppShell from "../components/AppShell";
import Card from "../components/Card";
import { Grid } from "../components/Layout";
import SectionHeader from "../components/SectionHeader";

function AccordionItem({ title, items, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Card className="overflow-hidden">
      <button
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-center justify-between px-6 py-5 text-left"
      >
        <div>
          <p className="text-sm font-medium text-white">{title}</p>
          <p className="mt-1 text-sm text-[#94A3B8]">{items.length} suggestions</p>
        </div>
        <span className="text-sm text-[#94A3B8]">{open ? "Close" : "Open"}</span>
      </button>
      {open ? (
        <div className="space-y-3 border-t border-white/10 px-6 py-5">
          {items.map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm leading-7 text-[#cbd5e1]">
              {item}
            </div>
          ))}
        </div>
      ) : null}
    </Card>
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
      } catch {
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
      title="Focused rewrite guidance"
      description="Use these recommendations to tighten experience bullets, plug skill gaps, and improve recruiter readability."
      actions={
        <Link
          to={report ? `/report/${report._id}` : "/upload"}
          className="rounded-[22px] border border-[#22D3EE]/25 bg-[#0e1826] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#142239]"
        >
          {report ? "Open Detailed Report" : "Analyze Resume"}
        </Link>
      }
    >
      {loading ? <div className="py-20 text-center text-[#94A3B8]">Loading suggestions...</div> : null}
      {!loading && error ? <Card className="mb-5 p-6 text-sm text-white">{error}</Card> : null}
      {!loading && !report ? (
        <Card className="p-10 text-center" hover={false}>
          <p className="text-xl font-medium">{error ? "Suggestions are not ready yet." : "No suggestion set available yet."}</p>
          <p className="mt-3 text-sm text-[#94A3B8]">
            Analyze a resume first to unlock AI rewrite guidance, skill suggestions, and focused improvement ideas.
          </p>
        </Card>
      ) : null}
      {report && !loading ? (
        <div className="space-y-5">
          <SectionHeader eyebrow="Suggestions Engine" title="Rewrite guidance that goes beyond generic advice" description="High-signal recommendations grouped by the areas that move ATS performance the most." />
          <Grid className="grid-cols-1 lg:grid-cols-3">
            <Card className="p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-[#94A3B8]">Target Role</p>
              <p className="mt-4 text-2xl font-semibold">{report.role}</p>
            </Card>
            <Card className="p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-[#94A3B8]">Overall Score</p>
              <p className="mt-4 text-2xl font-semibold">{report.overallScore}/100</p>
            </Card>
            <Card className="p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-[#94A3B8]">Focus Area</p>
              <p className="mt-4 text-2xl font-semibold">{report.sections?.experience?.status || "Improve"}</p>
            </Card>
          </Grid>
          <AccordionItem title="Experience improvements" items={report.aiSuggestions?.experience || report.sections?.experience?.suggestions || []} defaultOpen />
          <AccordionItem title="Skills suggestions" items={report.aiSuggestions?.skills || report.sections?.skills?.suggestions || []} />
          <AccordionItem title="Resume rewrite suggestions" items={report.aiSuggestions?.rewrite || report.suggestions || []} />
        </div>
      ) : null}
    </AppShell>
  );
}
