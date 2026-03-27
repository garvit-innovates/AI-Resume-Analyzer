import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import api from "../api/axios";
import AppShell from "../components/AppShell";
import Card from "../components/Card";
import { SimplePieChart } from "../components/Charts";
import ProgressBar from "../components/ProgressBar";
import ScoreCircle from "../components/ScoreCircle";
import SectionHeader from "../components/SectionHeader";
import { Grid, Section } from "../components/Layout";
import { formatDate, getScoreClasses, getStatusClasses } from "../utils/report";

function ExpandableCategory({ section, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Card className="p-4">
      <button onClick={() => setOpen((current) => !current)} className="flex w-full items-start justify-between gap-4 text-left">
        <div>
          <p className="text-lg font-semibold text-white">{section.title}</p>
          <p className="mt-2 text-sm leading-7 text-[#94A3B8]">{section.summary}</p>
        </div>
        <div className="text-right">
          <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStatusClasses(section.status)}`}>{section.status}</span>
          <p className={`mt-3 rounded-full border px-4 py-2 text-sm ${getScoreClasses(section.score)}`}>{section.score}/100</p>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <Grid className="mt-5 grid-cols-1 gap-4 lg:grid-cols-3">
              <Card className="p-4" hover={false}>
                <p className="text-xs uppercase tracking-[0.32em] text-[#22D3EE]">Good</p>
                <div className="mt-4 space-y-3">
                  {(section.suggestions || []).slice(0, 2).map((item) => (
                    <div key={item} className="rounded-2xl border border-[#22D3EE]/15 bg-[#0e1826] px-4 py-3 text-sm text-[#cbd5e1]">
                      {item}
                    </div>
                  ))}
                </div>
              </Card>
              <Card className="p-4" hover={false}>
                <p className="text-xs uppercase tracking-[0.32em] text-[#8B5CF6]">Issues</p>
                <div className="mt-4 space-y-3">
                  {section.issues?.length ? (
                    section.issues.map((issue) => (
                      <div key={issue} className="rounded-2xl border border-[#8B5CF6]/18 bg-[#151126] px-4 py-3 text-sm text-[#ddd6fe]">
                        {issue}
                      </div>
                    ))
                  ) : (
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-[#94A3B8]">No major issues flagged.</div>
                  )}
                </div>
              </Card>
              <Card className="p-4" hover={false}>
                <p className="text-xs uppercase tracking-[0.32em] text-[#22D3EE]">Before / After</p>
                <div className="mt-4 space-y-3">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-[#94A3B8]">{section.before}</div>
                  <div className="rounded-2xl border border-[#22D3EE]/20 bg-[#0e1826] px-4 py-3 text-sm text-white">{section.after}</div>
                </div>
              </Card>
            </Grid>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </Card>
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
      } catch {
        setError("Unable to load this report.");
      } finally {
        setLoading(false);
      }
    }

    loadReport();
  }, [id]);

  const sectionList = report
    ? [
        report.sections?.skills,
        report.sections?.experience,
        report.sections?.projects,
        report.sections?.keywordOptimization,
        report.sections?.formattingPresentation,
      ].filter(Boolean)
    : [];

  const chartSections = report?.visualInsights?.sectionScores || [];

  return (
    <AppShell
      active="history"
      eyebrow="Analysis Report"
      title={report ? report.fileName : "Resume report"}
      description={report ? `Analyzed on ${formatDate(report.createdAt)} for ${report.role}. Explore score drivers, gaps, and high-impact improvements.` : "Loading detailed report."}
      actions={
        <>
          <Link to="/history" className="rounded-[22px] border border-white/10 px-5 py-3 text-sm text-[#cbd5e1] transition hover:border-white/20 hover:bg-white/[0.04]">
            Back to History
          </Link>
          <Link to={report ? `/suggestions/${report._id}` : "/suggestions"} className="rounded-[22px] border border-[#22D3EE]/25 bg-[#0e1826] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#142239]">
            AI Suggestions
          </Link>
        </>
      }
    >
      {loading ? <div className="py-20 text-center text-[#94A3B8]">Loading report...</div> : null}
      {error && !loading ? <Card className="p-4 text-sm text-white">{error}</Card> : null}
      {report && !loading ? (
        <>
          <Grid className="grid-cols-1 xl:grid-cols-[0.84fr_1.16fr]">
            <ScoreCircle
              value={report.overallScore}
              label="Resume score"
              caption={report.summary}
            />

            <Card className="p-4">
              <SectionHeader eyebrow="Visual Analytics" title="Immediate clarity" description="Read the score, status, and contact/keyword quality at a glance." />
              <Grid className="mt-5 grid-cols-1 gap-4 lg:grid-cols-[1.15fr_0.85fr]">
                <div className="space-y-4">
                  {chartSections.map((item, index) => (
                    <ProgressBar
                      key={item.name}
                      label={item.name}
                      hint={`${item.score}`}
                      value={item.score}
                      tone={index % 3 === 0 ? "cyan" : index % 3 === 1 ? "purple" : "subtle"}
                    />
                  ))}
                </div>
                <Card className="p-4" hover={false}>
                  <SimplePieChart
                    matched={report.visualInsights?.keywordMatch?.matched || 0}
                    missing={report.visualInsights?.keywordMatch?.missing || 0}
                  />
                </Card>
              </Grid>
            </Card>
          </Grid>

          <Section className="mt-4">
            <SectionHeader eyebrow="Category Grid" title="Core report sections" description="Show less by default, reveal the detailed guidance only when needed." />
            <Grid className="grid-cols-1 xl:grid-cols-2">
              {sectionList.map((section, index) => (
                <ExpandableCategory key={section.title} section={section} defaultOpen={index === 0} />
              ))}
            </Grid>
          </Section>

          <Section className="mt-4">
            <SectionHeader eyebrow="Supporting Signals" title="Strengths, warnings, and extracted details" />
            <Grid className="grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
              <Card className="p-4">
                <p className="text-sm font-medium text-white">Strengths</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {(report.strengths || []).map((item) => (
                    <span key={item} className="rounded-full border border-[#22D3EE]/20 bg-[#0e1826] px-3 py-1.5 text-xs text-[#67e8f9]">
                      {item}
                    </span>
                  ))}
                </div>
              </Card>
              <Card className="p-4">
                <p className="text-sm font-medium text-white">Weaknesses</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {(report.weaknesses || []).map((item) => (
                    <span key={item} className="rounded-full border border-[#8B5CF6]/18 bg-[#151126] px-3 py-1.5 text-xs text-[#ddd6fe]">
                      {item}
                    </span>
                  ))}
                </div>
              </Card>
              <Card className="p-4">
                <p className="text-sm font-medium text-white">Smart warnings</p>
                <div className="mt-4 space-y-3">
                  {(report.smartWarnings || []).map((warning) => (
                    <div key={warning} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-[#cbd5e1]">
                      {warning}
                    </div>
                  ))}
                </div>
              </Card>
              <Card className="p-4">
                <p className="text-sm font-medium text-white">Contact details</p>
                <div className="mt-4 space-y-3 text-sm text-[#cbd5e1]">
                  <p>{report.extractedData?.email || "Email missing"}</p>
                  <p>{report.extractedData?.phone || "Phone missing"}</p>
                  <p>{report.extractedData?.linkedin || "LinkedIn missing"}</p>
                  <p>{report.extractedData?.portfolio || "Portfolio missing"}</p>
                </div>
              </Card>
            </Grid>
          </Section>
        </>
      ) : null}
    </AppShell>
  );
}
