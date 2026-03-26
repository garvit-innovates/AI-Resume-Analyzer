import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import api from "../api/axios";
import AppShell from "../components/AppShell";
import { SimpleBarChart, SimplePieChart } from "../components/Charts";
import GlassCard from "../components/GlassCard";
import { formatDate, getScoreClasses, getStatusClasses } from "../utils/report";

function SectionCard({ section }) {
  return (
    <GlassCard className="p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xl font-semibold text-white">{section.title}</p>
          <p className="mt-2 text-sm leading-7 text-slate-400">{section.summary}</p>
        </div>
        <div className="text-right">
          <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStatusClasses(section.status)}`}>
            {section.status}
          </span>
          <p className={`mt-3 rounded-full border px-4 py-2 text-sm ${getScoreClasses(section.score)}`}>{section.score}/100</p>
        </div>
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Issues found</p>
          <div className="mt-4 space-y-3">
            {section.issues?.length ? section.issues.map((issue) => (
              <div key={issue} className="rounded-2xl border border-rose-400/20 bg-rose-400/8 px-4 py-3 text-sm text-rose-100">
                {issue}
              </div>
            )) : <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/8 px-4 py-3 text-sm text-emerald-100">No major issues flagged.</div>}
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">AI suggestions</p>
          <div className="mt-4 space-y-3">
            {(section.suggestions || []).map((suggestion) => (
              <div key={suggestion} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300">
                {suggestion}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Before</p>
          <p className="mt-3 text-sm leading-7 text-slate-300">{section.before}</p>
        </div>
        <div className="rounded-[24px] border border-cyan-400/20 bg-cyan-400/[0.08] p-5">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">After</p>
          <p className="mt-3 text-sm leading-7 text-white">{section.after}</p>
        </div>
      </div>
    </GlassCard>
  );
}

export default function ReportDetail() {
  const { id } = useParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadReport() {
      try {
        const response = await api.get(`/analysis/${id}`);
        setReport(response.data);
        localStorage.setItem("latestAnalysisId", response.data._id);
      } catch (requestError) {
        setError("Unable to load this report.");
      } finally {
        setLoading(false);
      }
    }

    loadReport();
  }, [id]);

  const keywordChart = report
    ? [
        { name: "Matched", value: report.visualInsights?.keywordMatch?.matched || 0 },
        { name: "Missing", value: report.visualInsights?.keywordMatch?.missing || 0 },
      ]
    : [];

  const sectionList = report
    ? [
        report.sections?.overview,
        report.sections?.contactDetails,
        report.sections?.skills,
        report.sections?.experience,
        report.sections?.education,
        report.sections?.projects,
        report.sections?.keywordOptimization,
        report.sections?.formattingPresentation,
      ].filter(Boolean)
    : [];

  return (
    <AppShell
      active="history"
      eyebrow="Detailed Report"
      title={report ? report.fileName : "Resume report"}
      description={report ? `Analyzed on ${formatDate(report.createdAt)} for ${report.role}. Explore every section, issue, and rewrite example.` : "Loading detailed report."}
      actions={
        <>
          <Link to="/history" className="rounded-2xl border border-white/10 px-5 py-3 text-sm text-slate-200 transition hover:border-white/20 hover:bg-white/[0.04]">
            Back to History
          </Link>
          <Link to={report ? `/suggestions/${report._id}` : "/suggestions"} className="rounded-2xl border border-cyan-400/30 bg-cyan-400/15 px-5 py-3 text-sm font-medium text-white transition hover:bg-cyan-300/20">
            AI Suggestions
          </Link>
        </>
      }
    >
      {loading ? <div className="py-20 text-center text-slate-400">Loading report...</div> : null}
      {error && !loading ? <GlassCard className="p-6 text-sm text-rose-100">{error}</GlassCard> : null}
      {report && !loading ? (
        <>
          <div className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
            <GlassCard className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">ATS score overview</p>
                  <h3 className="mt-3 text-5xl font-semibold tracking-tight text-white">{report.overallScore}/100</h3>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">{report.summary}</p>
                </div>
                <span className={`rounded-full border px-4 py-2 text-sm ${getScoreClasses(report.overallScore)}`}>{report.overallScore >= 80 ? "Strong" : report.overallScore >= 55 ? "Improve" : "Critical"}</span>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Contact details</p>
                  <div className="mt-4 space-y-2 text-sm text-slate-300">
                    <p>{report.extractedData?.email || "Email missing"}</p>
                    <p>{report.extractedData?.phone || "Phone missing"}</p>
                    <p>{report.extractedData?.linkedin || "LinkedIn missing"}</p>
                    <p>{report.extractedData?.portfolio || "Portfolio missing"}</p>
                  </div>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Smart warnings</p>
                  <div className="mt-4 space-y-2">
                    {(report.smartWarnings || []).map((warning) => (
                      <div key={warning} className="rounded-2xl border border-rose-400/20 bg-rose-400/8 px-3 py-2 text-sm text-rose-100">
                        {warning}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>

            <div className="grid gap-5 lg:grid-cols-2">
              <GlassCard className="p-6">
                <p className="text-sm font-medium text-white">Section-wise score</p>
                <div className="mt-5">
                  <SimpleBarChart data={report.visualInsights?.sectionScores || []} />
                </div>
              </GlassCard>
              <GlassCard className="p-6">
                <p className="text-sm font-medium text-white">Keyword match</p>
                <div className="mt-5">
                  <SimplePieChart
                    matched={keywordChart[0]?.value || 0}
                    missing={keywordChart[1]?.value || 0}
                  />
                </div>
                <div className="space-y-3">
                  {(report.extractedData?.missingKeywords || []).slice(0, 6).map((keyword) => (
                    <span key={keyword} className="mr-2 inline-flex rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1.5 text-xs text-amber-100">
                      {keyword}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </div>
          </div>

          <div className="mt-5 grid gap-5 xl:grid-cols-3">
            <GlassCard className="p-6 xl:col-span-1">
              <p className="text-sm font-medium text-white">Strengths</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {(report.strengths || []).map((item) => (
                  <span key={item} className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-xs text-emerald-100">
                    {item}
                  </span>
                ))}
              </div>
            </GlassCard>
            <GlassCard className="p-6 xl:col-span-1">
              <p className="text-sm font-medium text-white">Weaknesses</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {(report.weaknesses || []).map((item) => (
                  <span key={item} className="rounded-full border border-rose-400/25 bg-rose-400/10 px-3 py-1.5 text-xs text-rose-100">
                    {item}
                  </span>
                ))}
              </div>
            </GlassCard>
            <GlassCard className="p-6 xl:col-span-1">
              <p className="text-sm font-medium text-white">General suggestions</p>
              <div className="mt-5 space-y-3">
                {(report.suggestions || []).map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300">
                    {item}
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          <div className="mt-5 space-y-5">
            {sectionList.map((section) => (
              <SectionCard key={section.title} section={section} />
            ))}
          </div>
        </>
      ) : null}
    </AppShell>
  );
}
