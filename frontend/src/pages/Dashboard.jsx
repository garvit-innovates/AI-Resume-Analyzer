import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import api from "../api/axios";
import AppShell from "../components/AppShell";
import { ScoreRing, SimpleBarChart, SimplePieChart } from "../components/Charts";
import GlassCard from "../components/GlassCard";
import { formatDate, getScoreClasses, shorten } from "../utils/report";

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
      } catch (requestError) {
        setError("Unable to load dashboard data.");
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  const latest = dashboard?.latest;
  const metrics = dashboard?.metrics;
  const keywordChart = latest
    ? [
        { name: "Matched", value: latest.visualInsights?.keywordMatch?.matched || 0 },
        { name: "Missing", value: latest.visualInsights?.keywordMatch?.missing || 0 },
      ]
    : [];

  return (
    <AppShell
      active="dashboard"
      eyebrow="Command Center"
      title="Your resume intelligence dashboard"
      description="Track ATS readiness, visualize section performance, and jump into the detailed report or suggestion workflow."
      actions={
        <>
          <Link to="/history" className="rounded-2xl border border-white/10 px-5 py-3 text-sm text-slate-200 transition hover:border-white/20 hover:bg-white/[0.04]">
            View History
          </Link>
          <Link to="/upload" className="rounded-2xl border border-cyan-400/30 bg-cyan-400/15 px-5 py-3 text-sm font-medium text-white transition hover:bg-cyan-300/20">
            Upload Resume
          </Link>
        </>
      }
    >
      {loading ? <div className="py-20 text-center text-slate-400">Loading dashboard...</div> : null}
      {error && !loading ? <GlassCard className="p-6 text-sm text-rose-100">{error}</GlassCard> : null}
      {!loading && !error ? (
        <>
          <div className="grid gap-5 xl:grid-cols-4">
            {[
              ["Analyses", metrics?.totalAnalyses ?? 0],
              ["Average Score", metrics?.averageScore ? `${metrics.averageScore}/100` : "0/100"],
              ["Best Score", metrics?.bestScore ? `${metrics.bestScore}/100` : "0/100"],
              ["Missing Skills", metrics?.missingSkillsCount ?? 0],
            ].map(([label, value]) => (
              <GlassCard key={label} className="p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{label}</p>
                <p className="mt-4 text-4xl font-semibold tracking-tight">{value}</p>
              </GlassCard>
            ))}
          </div>

          {!latest ? (
            <GlassCard className="mt-5 p-10 text-center">
              <p className="text-xl font-medium">No resume analyzed yet.</p>
              <p className="mt-3 text-sm text-slate-400">Upload your first resume to unlock ATS score, charts, and detailed suggestions.</p>
              <Link to="/upload" className="mt-6 inline-flex rounded-2xl border border-cyan-400/30 bg-cyan-400/15 px-5 py-3 text-sm font-medium text-white transition hover:bg-cyan-300/20">
                Upload Now
              </Link>
            </GlassCard>
          ) : (
            <div className="mt-5 grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
              <GlassCard className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Latest ATS score</p>
                    <h3 className="mt-4 text-2xl font-semibold">{latest.fileName}</h3>
                    <p className="mt-2 text-sm text-slate-400">{formatDate(latest.createdAt)} for {latest.role}</p>
                  </div>
                  <Link to={`/report/${latest._id}`} className="rounded-2xl border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:border-white/20 hover:bg-white/[0.04]">
                    Open Report
                  </Link>
                </div>
                <div className="mt-6 h-[300px]">
                  <div className="relative flex h-full items-center justify-center">
                    <ScoreRing value={latest.overallScore} label="ATS score" />
                  </div>
                </div>
                <p className="text-sm leading-7 text-slate-300">{latest.summary}</p>
              </GlassCard>

              <div className="space-y-5">
                <GlassCard className="p-6">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-white">Section-wise score</p>
                    <span className="text-xs uppercase tracking-[0.3em] text-slate-500">Bar chart</span>
                  </div>
                  <div className="mt-5">
                    <SimpleBarChart data={latest.visualInsights?.sectionScores || []} />
                  </div>
                </GlassCard>

                <div className="grid gap-5 lg:grid-cols-2">
                  <GlassCard className="p-6">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-white">Keyword match</p>
                      <span className="text-xs uppercase tracking-[0.3em] text-slate-500">Pie chart</span>
                    </div>
                    <div className="mt-5">
                      <SimplePieChart
                        matched={keywordChart[0]?.value || 0}
                        missing={keywordChart[1]?.value || 0}
                      />
                    </div>
                  </GlassCard>

                  <GlassCard className="p-6">
                    <p className="text-sm font-medium text-white">Skills match</p>
                    <div className="mt-5 space-y-4">
                      {(latest.visualInsights?.skillsMatch || []).slice(0, 5).map((skill) => (
                        <div key={skill.name}>
                          <div className="mb-2 flex items-center justify-between text-sm">
                            <span className="text-slate-300">{skill.name}</span>
                            <span className="text-slate-500">{skill.matched ? "Matched" : "Missing"}</span>
                          </div>
                          <div className="h-2 rounded-full bg-white/8">
                            <div
                              className={`h-2 rounded-full ${skill.matched ? "bg-[linear-gradient(90deg,#22c55e,#38bdf8)]" : "bg-[linear-gradient(90deg,#f59e0b,#fb7185)]"}`}
                              style={{ width: `${skill.score}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </GlassCard>
                </div>
              </div>
            </div>
          )}

          {latest ? (
            <div className="mt-5 grid gap-5 xl:grid-cols-3">
              <GlassCard className="p-6">
                <p className="text-sm font-medium text-white">Strengths</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {(latest.strengths || []).map((item) => (
                    <span key={item} className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-xs text-emerald-100">
                      {item}
                    </span>
                  ))}
                </div>
              </GlassCard>
              <GlassCard className="p-6">
                <p className="text-sm font-medium text-white">Weaknesses</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {(latest.weaknesses || []).map((item) => (
                    <span key={item} className="rounded-full border border-rose-400/25 bg-rose-400/10 px-3 py-1.5 text-xs text-rose-100">
                      {item}
                    </span>
                  ))}
                </div>
              </GlassCard>
              <GlassCard className="p-6">
                <p className="text-sm font-medium text-white">Smart warnings</p>
                <div className="mt-5 space-y-3">
                  {(latest.smartWarnings || []).map((item) => (
                    <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm leading-7 text-slate-300">
                      {item}
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          ) : null}

          {dashboard?.recent?.length ? (
            <GlassCard className="mt-5 p-6">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-white">Recent analyses</p>
                <Link to="/history" className="text-sm text-slate-400 transition hover:text-white">
                  See all
                </Link>
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {dashboard.recent.map((item) => (
                  <div key={item._id} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-white">{item.fileName}</p>
                        <p className="mt-1 text-xs uppercase tracking-[0.25em] text-slate-500">{item.role}</p>
                      </div>
                      <span className={`rounded-full border px-3 py-1 text-xs ${getScoreClasses(item.overallScore)}`}>
                        {item.overallScore}/100
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-slate-400">{shorten(item.summary)}</p>
                    <div className="mt-5 flex items-center justify-between text-sm">
                      <span className="text-slate-500">{formatDate(item.createdAt)}</span>
                      <Link to={`/report/${item._id}`} className="text-cyan-200 transition hover:text-white">
                        Open
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          ) : null}
        </>
      ) : null}
    </AppShell>
  );
}
