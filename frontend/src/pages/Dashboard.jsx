import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import api from "../api/axios";
import AppShell from "../components/AppShell";
import Card from "../components/Card";
import { SimplePieChart } from "../components/Charts";
import { Grid, Section } from "../components/Layout";
import ProgressBar from "../components/ProgressBar";
import ScoreCircle from "../components/ScoreCircle";
import SectionHeader from "../components/SectionHeader";
import StatCard from "../components/StatCard";
import { formatDate, getScoreClasses, shorten } from "../utils/report";

function DetailPreview({ title, items = [], empty }) {
  return (
    <Card className="p-4">
      <p className="text-sm font-medium text-white">{title}</p>
      <div className="mt-4 space-y-3">
        {items.length ? (
          items.slice(0, 3).map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm leading-7 text-[#cbd5e1]">
              {item}
            </div>
          ))
        ) : (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-[#94A3B8]">{empty}</div>
        )}
      </div>
    </Card>
  );
}

export default function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      try {
        const response = await api.get("/analysis/dashboard");
        setDashboard(response.data);
        if (response.data.latest?._id) {
          localStorage.setItem("latestAnalysisId", response.data.latest._id);
        }
      } catch {
        setError("Unable to load dashboard data.");
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  const latest = dashboard?.latest;
  const metrics = dashboard?.metrics || {
    totalAnalyses: 0,
    averageScore: 0,
    bestScore: 0,
    latestRole: "General",
    totalWarnings: 0,
    missingSkillsCount: 0,
  };
  const keywordMatched = latest?.visualInsights?.keywordMatch?.matched || 0;
  const keywordMissing = latest?.visualInsights?.keywordMatch?.missing || 0;
  const sectionScores = latest?.visualInsights?.sectionScores || [];
  const skillsMatch = latest?.visualInsights?.skillsMatch || [];

  return (
    <AppShell
      active="dashboard"
      eyebrow="Dashboard"
      title="Resume intelligence workspace"
      description="Track ATS performance, monitor section health, and reveal only the signals that matter most."
      actions={
        <>
          <Link to="/history" className="rounded-[22px] border border-white/10 px-5 py-3 text-sm text-[#cbd5e1] transition hover:border-white/20 hover:bg-white/[0.04]">
            Previous Scans
          </Link>
          <Link to="/upload" className="rounded-[22px] border border-[#22D3EE]/25 bg-[#0e1826] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#142239]">
            Upload Resume
          </Link>
        </>
      }
    >
      {loading ? <div className="py-20 text-center text-[#94A3B8]">Loading dashboard...</div> : null}
      {!loading ? (
        <>
          {error ? <Card className="mb-4 p-4 text-sm text-white">{error}</Card> : null}
          <Grid className="grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Analyses" value={metrics.totalAnalyses ?? 0} hint="Reports saved" />
            <StatCard label="Average Score" value={metrics.averageScore ? `${metrics.averageScore}/100` : "0/100"} hint="Recent performance" />
            <StatCard label="Best Score" value={metrics.bestScore ? `${metrics.bestScore}/100` : "0/100"} hint={metrics.latestRole || "Latest role"} />
            <StatCard label="Warnings" value={metrics.totalWarnings ?? 0} hint={`${metrics.missingSkillsCount ?? 0} missing skills`} />
          </Grid>

          {!latest ? (
            <Card className="mt-4 p-12 text-center" hover={false}>
              <p className="text-xs uppercase tracking-[0.4em] text-[#22D3EE]">{error ? "Dashboard Unavailable" : "Empty State"}</p>
              <h3 className="mt-4 text-3xl font-semibold text-white">{error ? "We could not load your latest dashboard data" : "Upload your resume to start analysis"}</h3>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#94A3B8]">
                {error
                  ? "Your workspace is still available. You can upload a resume, open history, or refresh once the API is back."
                  : "ResumeX.ai will parse your file, score ATS readiness, surface weak sections, and generate structured improvement guidance."}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link to="/upload" className="inline-flex rounded-[22px] border border-[#22D3EE]/25 bg-[#0e1826] px-6 py-3 font-medium text-white transition hover:bg-[#142239]">
                  Start with Upload
                </Link>
                <Link to="/history" className="inline-flex rounded-[22px] border border-white/10 px-6 py-3 font-medium text-[#cbd5e1] transition hover:border-white/20 hover:bg-white/[0.04]">
                  Open History
                </Link>
              </div>
            </Card>
          ) : (
            <>
              <Grid className="mt-4 grid-cols-1 xl:grid-cols-[0.86fr_1.14fr]">
                <ScoreCircle
                  value={latest.overallScore}
                  label="Resume score"
                  caption={`Latest scan: ${latest.fileName} - ${formatDate(latest.createdAt)} - ${latest.role}`}
                />

                <Card className="p-4">
                  <SectionHeader
                    eyebrow="Visual Analytics"
                    title="Section performance"
                    description="A compact, product-first snapshot of the areas shaping your score."
                    action={
                      <Link to={`/report/${latest._id}`} className="rounded-[18px] border border-white/10 px-4 py-2 text-sm text-[#cbd5e1] transition hover:border-white/20 hover:bg-white/[0.04]">
                        Open Report
                      </Link>
                    }
                  />
                  <div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="space-y-4">
                      {sectionScores.map((item, index) => (
                        <ProgressBar
                          key={item.name}
                          label={item.name}
                          hint={`${item.score}`}
                          value={item.score}
                          tone={index % 3 === 0 ? "cyan" : index % 3 === 1 ? "purple" : "subtle"}
                        />
                      ))}
                    </div>
                    <div className="rounded-[24px] border border-white/10 bg-white/[0.02] p-4">
                      <SimplePieChart matched={keywordMatched} missing={keywordMissing} />
                    </div>
                  </div>
                </Card>
              </Grid>

              <Section className="mt-4">
                <SectionHeader eyebrow="Latest Signals" title="Skills and suggestions preview" description={latest.summary} />
                <Grid className="grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
                  <Card className="p-4">
                    <p className="text-sm font-medium text-white">Skills match</p>
                    <div className="mt-4 space-y-4">
                      {skillsMatch.slice(0, 4).map((skill, index) => (
                        <ProgressBar
                          key={skill.name}
                          label={skill.name}
                          hint={skill.matched ? "Matched" : "Missing"}
                          value={skill.score}
                          tone={skill.matched ? (index % 2 === 0 ? "cyan" : "purple") : "subtle"}
                        />
                      ))}
                    </div>
                  </Card>
                  <DetailPreview title="Strengths" items={latest.strengths || []} empty="No strengths highlighted yet." />
                  <DetailPreview title="Weaknesses" items={latest.weaknesses || []} empty="No weaknesses highlighted yet." />
                  <DetailPreview title="Smart warnings" items={latest.smartWarnings || []} empty="No warnings flagged." />
                </Grid>
              </Section>

              {dashboard?.recent?.length ? (
                <Section className="mt-4">
                  <SectionHeader eyebrow="Recent Output" title="Generated sample reports" description="Quick access to the latest scanned resumes and their ATS performance." />
                  <Grid className="grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
                    {dashboard.recent.map((item, index) => (
                      <motion.div key={item._id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
                        <Card className="p-4">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="text-sm font-medium text-white">{item.fileName}</p>
                              <p className="mt-1 text-xs uppercase tracking-[0.25em] text-[#94A3B8]">{item.role}</p>
                            </div>
                            <span className={`rounded-full border px-3 py-1 text-xs ${getScoreClasses(item.overallScore)}`}>
                              {item.overallScore}/100
                            </span>
                          </div>
                          <p className="mt-4 text-sm leading-7 text-[#94A3B8]">{shorten(item.summary)}</p>
                          <div className="mt-5 flex items-center justify-between text-sm">
                            <span className="text-[#94A3B8]">{formatDate(item.createdAt)}</span>
                            <Link to={`/report/${item._id}`} className="text-[#22D3EE] transition hover:text-white">
                              Open
                            </Link>
                          </div>
                        </Card>
                      </motion.div>
                    ))}
                  </Grid>
                </Section>
              ) : null}
            </>
          )}
        </>
      ) : null}
    </AppShell>
  );
}
