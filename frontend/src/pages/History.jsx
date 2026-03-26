import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import api from "../api/axios";
import AppShell from "../components/AppShell";
import GlassCard from "../components/GlassCard";
import { formatDate, getScoreClasses, shorten } from "../utils/report";

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadHistory() {
      try {
        const response = await api.get("/analysis/history");
        setHistory(response.data);
      } catch (requestError) {
        setError("Unable to load resume history.");
      } finally {
        setLoading(false);
      }
    }

    loadHistory();
  }, []);

  async function handleDelete(id) {
    try {
      await api.delete(`/analysis/${id}`);
      setHistory((current) => current.filter((item) => item._id !== id));
      if (localStorage.getItem("latestAnalysisId") === id) {
        localStorage.removeItem("latestAnalysisId");
      }
    } catch (requestError) {
      setError("Delete failed. Please try again.");
    }
  }

  return (
    <AppShell
      active="history"
      eyebrow="Resume History"
      title="All previous analyses in one place"
      description="Compare scores over time, reopen detailed reports, and clear out weaker drafts when you no longer need them."
      actions={
        <Link to="/upload" className="rounded-2xl border border-cyan-400/30 bg-cyan-400/15 px-5 py-3 text-sm font-medium text-white transition hover:bg-cyan-300/20">
          Upload New Resume
        </Link>
      }
    >
      {loading ? <div className="py-20 text-center text-slate-400">Loading history...</div> : null}
      {error && !loading ? <GlassCard className="p-6 text-sm text-rose-100">{error}</GlassCard> : null}
      {!loading && !error && history.length === 0 ? (
        <GlassCard className="p-10 text-center">
          <p className="text-xl font-medium">No analyses saved yet.</p>
          <p className="mt-3 text-sm text-slate-400">Upload your first resume to start building history.</p>
        </GlassCard>
      ) : null}
      {!loading && history.length > 0 ? (
        <div className="grid gap-5 xl:grid-cols-2">
          {history.map((item) => (
            <GlassCard key={item._id} className="p-6">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="text-lg font-medium text-white">{item.fileName}</p>
                    <span className={`rounded-full border px-3 py-1 text-xs ${getScoreClasses(item.overallScore)}`}>
                      {item.overallScore}/100
                    </span>
                  </div>
                  <p className="mt-2 text-xs uppercase tracking-[0.3em] text-slate-500">{item.role}</p>
                  <p className="mt-4 text-sm leading-7 text-slate-400">{shorten(item.summary, 180)}</p>
                </div>
                <div className="min-w-[160px] text-sm text-slate-400">
                  <p>{formatDate(item.createdAt)}</p>
                  <p className="mt-2">{item.extractedData?.missingSkills?.length || 0} missing skills</p>
                  <p className="mt-2">{item.smartWarnings?.length || 0} warnings</p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to={`/report/${item._id}`} className="rounded-2xl border border-white/10 px-4 py-2.5 text-sm text-slate-200 transition hover:border-white/20 hover:bg-white/[0.04]">
                  View Report
                </Link>
                <Link to={`/suggestions/${item._id}`} className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-2.5 text-sm text-cyan-100 transition hover:bg-cyan-400/15">
                  Open Suggestions
                </Link>
                <button
                  onClick={() => handleDelete(item._id)}
                  className="rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-2.5 text-sm text-rose-100 transition hover:bg-rose-400/15"
                >
                  Delete
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      ) : null}
    </AppShell>
  );
}
