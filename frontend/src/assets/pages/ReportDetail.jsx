import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import api from '../../api/axios'

function ReportDetail() {
  const { id }                  = useParams()
  const [report, setReport]     = useState(null)
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState('')

  useEffect(() => {
    fetchReport()
  }, [id])

  async function fetchReport() {
    try {
      const res = await api.get(`/resume/${id}`)
      setReport(res.data)
    } catch (err) {
      setError('Failed to load report')
    } finally {
      setLoading(false)
    }
  }

  function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
      day: 'numeric', month: 'short', year: 'numeric'
    })
  }

  function scoreColor(score) {
    if (score >= 75) return 'text-green-400'
    if (score >= 50) return 'text-yellow-400'
    return 'text-red-400'
  }

  return (
    <div className="min-h-screen bg-black text-white flex">

      {/* ── SIDEBAR ── */}
      <aside className="w-60 border-r border-white/10 flex flex-col px-4 py-6 fixed h-full">
        <div className="mb-10 px-2">
          <span className="font-bold text-lg tracking-tight">ResumeAI</span>
        </div>
        <nav className="flex flex-col gap-1 flex-1">
          <Link to="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/50 hover:text-white hover:bg-white/5 text-sm transition-colors">
            <span>⊞</span> Dashboard
          </Link>
          <Link to="/upload" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/50 hover:text-white hover:bg-white/5 text-sm transition-colors">
            <span>↑</span> Upload Resume
          </Link>
          <Link to="/history" className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/10 text-white text-sm font-medium">
            <span>☰</span> History
          </Link>
        </nav>
        <div className="border-t border-white/10 pt-4">
          <Link to="/history" className="block px-3 py-2.5 text-white/30 hover:text-white text-sm rounded-xl hover:bg-white/5 transition-colors">
            ← Back to History
          </Link>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <main className="flex-1 ml-60 px-10 py-10">

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center py-24">
            <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="text-center py-24">
            <p className="text-red-400 text-sm mb-4">{error}</p>
            <Link to="/history" className="text-white/40 text-xs hover:text-white">
              ← Back to history
            </Link>
          </div>
        )}

        {/* Report */}
        {report && !loading && (
          <div className="max-w-3xl">

            {/* Header */}
            <div className="mb-10">
              <p className="text-white/30 text-xs tracking-widest uppercase mb-2">Report</p>
              <h1 className="font-black text-4xl tracking-tight mb-1">
                {report.fileName || 'Resume Report'}
              </h1>
              <p className="text-white/30 text-xs">
                Analyzed on {formatDate(report.createdAt)}
              </p>
            </div>

            {/* ATS Score */}
            <div className="border border-white/10 rounded-2xl p-8 mb-4 flex items-center justify-between">
              <div>
                <p className="text-white/30 text-xs uppercase tracking-widest mb-2">ATS Score</p>
                <p className={`font-black text-7xl ${scoreColor(report.atsScore)}`}>
                  {report.atsScore ?? '—'}
                </p>
                <p className="text-white/30 text-sm mt-2">out of 100</p>
              </div>
              <div className="text-right">
                <p className={`text-lg font-bold ${scoreColor(report.atsScore)}`}>
                  {report.atsScore >= 75 ? 'Strong'
                    : report.atsScore >= 50 ? 'Needs Work'
                    : 'Weak'}
                </p>
                <p className="text-white/30 text-xs mt-1">Overall rating</p>
              </div>
            </div>

            {/* Feedback */}
            {report.feedback && (
              <div className="border border-white/10 rounded-2xl p-6 mb-4">
                <p className="text-white/30 text-xs uppercase tracking-widest mb-3">Feedback</p>
                <p className="text-white/70 text-sm leading-relaxed">{report.feedback}</p>
              </div>
            )}

            {/* 2 columns */}
            <div className="grid grid-cols-2 gap-4 mb-4">

              {report.missingSkills?.length > 0 && (
                <div className="border border-white/10 rounded-2xl p-6">
                  <p className="text-white/30 text-xs uppercase tracking-widest mb-4">Missing Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {report.missingSkills.map((skill, i) => (
                      <span key={i} className="px-3 py-1 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {report.suggestions?.length > 0 && (
                <div className="border border-white/10 rounded-2xl p-6">
                  <p className="text-white/30 text-xs uppercase tracking-widest mb-4">Suggestions</p>
                  <ul className="space-y-2">
                    {report.suggestions.map((s, i) => (
                      <li key={i} className="text-white/60 text-xs flex gap-2">
                        <span className="text-white/20">→</span> {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            </div>

            {/* Strengths */}
            {report.strengths?.length > 0 && (
              <div className="border border-white/10 rounded-2xl p-6 mb-8">
                <p className="text-white/30 text-xs uppercase tracking-widest mb-4">Strengths</p>
                <div className="flex flex-wrap gap-2">
                  {report.strengths.map((s, i) => (
                    <span key={i} className="px-3 py-1 bg-green-500/10 border border-green-500/20 text-green-400 text-xs rounded-full">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center gap-4">
              <Link to="/upload" className="px-6 py-3 bg-white text-black font-bold text-sm rounded-xl hover:bg-white/90 transition-colors">
                ↑ Analyze Another
              </Link>
              <Link to="/history" className="px-6 py-3 border border-white/10 text-white/50 hover:text-white hover:border-white/30 text-sm rounded-xl transition-colors">
                ← All History
              </Link>
            </div>

          </div>
        )}

      </main>
    </div>
  )
}

export default ReportDetail