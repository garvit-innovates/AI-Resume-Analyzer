import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../../api/axios'

function History() {
  const [resumes, setResumes]   = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState('')

  // Fetch history from backend when page loads
  useEffect(() => {
    fetchHistory()
  }, [])

  async function fetchHistory() {
    try {
      setLoading(true)
      const res = await api.get('/resume/history')
      setResumes(res.data)
    } catch (err) {
      setError('Failed to load history')
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(id) {
    try {
      await api.delete(`/resume/${id}`)
      // Remove from list without refetching
      setResumes(resumes.filter(r => r._id !== id))
    } catch (err) {
      alert('Failed to delete')
    }
  }

  // Format date nicely
  function formatDate(dateString) {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      day:   'numeric',
      month: 'short',
      year:  'numeric'
    })
  }

  // Color based on score
  function scoreColor(score) {
    if (score >= 75) return 'text-green-400'
    if (score >= 50) return 'text-yellow-400'
    return 'text-red-400'
  }

  function scoreBg(score) {
    if (score >= 75) return 'bg-green-500/10 border-green-500/20'
    if (score >= 50) return 'bg-yellow-500/10 border-yellow-500/20'
    return 'bg-red-500/10 border-red-500/20'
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
          <Link to="/dashboard" className="block px-3 py-2.5 text-white/30 hover:text-white text-sm rounded-xl hover:bg-white/5 transition-colors">
            ← Back
          </Link>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <main className="flex-1 ml-60 px-10 py-10">

        {/* Header */}
        <div className="flex items-start justify-between mb-10">
          <div>
            <p className="text-white/30 text-xs tracking-widest uppercase mb-2">History</p>
            <h1 className="font-black text-4xl tracking-tight">Resume History</h1>
            <p className="text-white/40 text-sm mt-2">
              All your past resume analyses in one place.
            </p>
          </div>
          <Link
            to="/upload"
            className="px-5 py-2.5 bg-white text-black font-bold text-sm rounded-xl hover:bg-white/90 transition-colors"
          >
            ↑ Upload New
          </Link>
        </div>

        {/* Loading state */}
        {loading && (
          <div className="flex items-center justify-center py-24">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              <p className="text-white/30 text-sm">Loading history...</p>
            </div>
          </div>
        )}

        {/* Error state */}
        {error && !loading && (
          <div className="border border-red-500/20 bg-red-500/5 rounded-2xl p-6 text-center">
            <p className="text-red-400 text-sm">{error}</p>
            <button
              onClick={fetchHistory}
              className="mt-3 text-white/40 text-xs hover:text-white transition-colors"
            >
              Try again →
            </button>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && resumes.length === 0 && (
          <div className="border border-white/10 border-dashed rounded-2xl p-16 text-center">
            <p className="text-4xl mb-4">📄</p>
            <p className="text-white font-medium mb-2">No resumes yet</p>
            <p className="text-white/30 text-sm mb-6">
              Upload your first resume to see your analysis history here.
            </p>
            <Link
              to="/upload"
              className="inline-block px-6 py-3 bg-white text-black font-bold text-sm rounded-xl hover:bg-white/90 transition-colors"
            >
              Upload Resume →
            </Link>
          </div>
        )}

        {/* Resume list */}
        {!loading && !error && resumes.length > 0 && (
          <div className="flex flex-col gap-3">

            {/* Count */}
            <p className="text-white/30 text-xs mb-2">
              {resumes.length} resume{resumes.length > 1 ? 's' : ''} analyzed
            </p>

            {resumes.map((resume) => (
              <div
                key={resume._id}
                className="border border-white/10 rounded-2xl p-5 flex items-center justify-between hover:border-white/20 transition-colors group"
              >
                {/* Left - file info */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-lg flex-shrink-0">
                    📄
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">
                      {resume.fileName || 'Resume'}
                    </p>
                    <p className="text-white/30 text-xs mt-0.5">
                      {formatDate(resume.createdAt)}
                    </p>
                  </div>
                </div>

                {/* Middle - ATS score badge */}
                <div className={`px-3 py-1.5 rounded-xl border text-xs font-bold ${scoreBg(resume.atsScore)}`}>
                  <span className={scoreColor(resume.atsScore)}>
                    {resume.atsScore ?? '—'} / 100
                  </span>
                </div>

                {/* Right - actions */}
                <div className="flex items-center gap-3">
                  <Link
                    to={`/history/${resume._id}`}
                    className="px-4 py-2 border border-white/10 text-white/50 hover:text-white hover:border-white/30 text-xs rounded-lg transition-colors"
                  >
                    View Report →
                  </Link>
                  <button
                    onClick={() => handleDelete(resume._id)}
                    className="px-3 py-2 text-white/20 hover:text-red-400 text-xs rounded-lg hover:bg-red-500/5 transition-colors"
                  >
                    ✕
                  </button>
                </div>

              </div>
            ))}

          </div>
        )}

      </main>
    </div>
  )
}

export default History