import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import api from '../../api/axios'

function Upload() {
  const [file, setFile]           = useState(null)
  const [dragging, setDragging]   = useState(false)
  const [loading, setLoading]     = useState(false)
  const [result, setResult]       = useState(null)
  const [error, setError]         = useState('')
  const inputRef                  = useRef()

  // When user picks a file from input
  function handleFileChange(e) {
    const picked = e.target.files[0]
    if (picked) setFile(picked)
  }

  // Drag over - highlight dropzone
  function handleDragOver(e) {
    e.preventDefault()
    setDragging(true)
  }

  // Drag leave - remove highlight
  function handleDragLeave() {
    setDragging(false)
  }

  // Drop file
  function handleDrop(e) {
    e.preventDefault()
    setDragging(false)
    const dropped = e.dataTransfer.files[0]
    if (dropped) setFile(dropped)
  }

  // Submit to backend
  async function handleAnalyze() {
    if (!file) return setError('Please select a resume file first')
    setError('')
    setLoading(true)
    setResult(null)

    try {
      const formData = new FormData()
      formData.append('resume', file)

      const res = await api.post('/resume/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })

      setResult(res.data)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to analyze resume')
    } finally {
      setLoading(false)
    }
  }

  // Reset everything
  function handleReset() {
    setFile(null)
    setResult(null)
    setError('')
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
          <Link to="/upload" className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/10 text-white text-sm font-medium">
            <span>↑</span> Upload Resume
          </Link>
          <Link to="/history" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/50 hover:text-white hover:bg-white/5 text-sm transition-colors">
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

        <div className="mb-10">
          <p className="text-white/30 text-xs tracking-widest uppercase mb-2">Analyzer</p>
          <h1 className="font-black text-4xl tracking-tight">Upload Resume</h1>
          <p className="text-white/40 text-sm mt-2">
            Upload your resume and get instant ATS score and feedback.
          </p>
        </div>

        {/* Show upload area only if no result yet */}
        {!result && (
          <div className="max-w-xl">

            {/* Dropzone */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => inputRef.current.click()}
              className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-colors mb-6
                ${dragging
                  ? 'border-white/50 bg-white/5'
                  : 'border-white/10 hover:border-white/30 hover:bg-white/3'
                }`}
            >
              <input
                ref={inputRef}
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                className="hidden"
              />

              {file ? (
                // File selected state
                <div>
                  <p className="text-2xl mb-2">📄</p>
                  <p className="text-white font-medium text-sm">{file.name}</p>
                  <p className="text-white/30 text-xs mt-1">
                    {(file.size / 1024).toFixed(0)} KB
                  </p>
                  <p className="text-white/20 text-xs mt-3">
                    Click to change file
                  </p>
                </div>
              ) : (
                // Empty state
                <div>
                  <p className="text-4xl mb-4">↑</p>
                  <p className="text-white font-medium text-sm mb-1">
                    Drop your resume here
                  </p>
                  <p className="text-white/30 text-xs">
                    or click to browse — PDF, DOC, DOCX
                  </p>
                </div>
              )}
            </div>

            {/* Error */}
            {error && (
              <p className="text-red-400 text-sm mb-4">{error}</p>
            )}

            {/* Analyze button */}
            <button
              onClick={handleAnalyze}
              disabled={!file || loading}
              className="w-full py-4 bg-white text-black font-bold text-sm rounded-xl hover:bg-white/90 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              {loading ? 'Analyzing...' : 'Analyze Resume →'}
            </button>

            {/* Loading state */}
            {loading && (
              <div className="mt-8 text-center">
                <div className="inline-flex flex-col items-center gap-3">
                  <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  <p className="text-white/40 text-sm">AI is reading your resume...</p>
                  <p className="text-white/20 text-xs">This takes 10–20 seconds</p>
                </div>
              </div>
            )}

          </div>
        )}

        {/* ── RESULT SECTION ── */}
        {result && (
          <div className="max-w-3xl">

            {/* Top bar */}
            <div className="flex items-center justify-between mb-8">
              <p className="text-white/40 text-sm">
                Analysis complete — <span className="text-white">{file?.name}</span>
              </p>
              <button
                onClick={handleReset}
                className="text-white/30 hover:text-white text-xs border border-white/10 px-3 py-1.5 rounded-lg transition-colors"
              >
                ↑ Upload New
              </button>
            </div>

            {/* ATS Score */}
            <div className="border border-white/10 rounded-2xl p-8 mb-4 flex items-center justify-between">
              <div>
                <p className="text-white/30 text-xs uppercase tracking-widest mb-2">ATS Score</p>
                <p className="font-black text-7xl">{result.atsScore ?? '—'}</p>
                <p className="text-white/30 text-sm mt-2">out of 100</p>
              </div>
              <div className="text-right">
                <p className={`text-lg font-bold ${
                  result.atsScore >= 75 ? 'text-green-400'
                  : result.atsScore >= 50 ? 'text-yellow-400'
                  : 'text-red-400'
                }`}>
                  {result.atsScore >= 75 ? 'Strong'
                    : result.atsScore >= 50 ? 'Needs Work'
                    : 'Weak'}
                </p>
                <p className="text-white/30 text-xs mt-1">Overall rating</p>
              </div>
            </div>

            {/* Feedback */}
            {result.feedback && (
              <div className="border border-white/10 rounded-2xl p-6 mb-4">
                <p className="text-white/30 text-xs uppercase tracking-widest mb-3">Feedback</p>
                <p className="text-white/70 text-sm leading-relaxed">{result.feedback}</p>
              </div>
            )}

            {/* Missing skills + suggestions in 2 columns */}
            <div className="grid grid-cols-2 gap-4 mb-4">

              {/* Missing Skills */}
              {result.missingSkills?.length > 0 && (
                <div className="border border-white/10 rounded-2xl p-6">
                  <p className="text-white/30 text-xs uppercase tracking-widest mb-4">Missing Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {result.missingSkills.map((skill, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Suggestions */}
              {result.suggestions?.length > 0 && (
                <div className="border border-white/10 rounded-2xl p-6">
                  <p className="text-white/30 text-xs uppercase tracking-widest mb-4">Suggestions</p>
                  <ul className="space-y-2">
                    {result.suggestions.map((s, i) => (
                      <li key={i} className="text-white/60 text-xs flex gap-2">
                        <span className="text-white/20 mt-0.5">→</span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            </div>

            {/* Strengths */}
            {result.strengths?.length > 0 && (
              <div className="border border-white/10 rounded-2xl p-6 mb-4">
                <p className="text-white/30 text-xs uppercase tracking-widest mb-4">Strengths</p>
                <div className="flex flex-wrap gap-2">
                  {result.strengths.map((s, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-green-500/10 border border-green-500/20 text-green-400 text-xs rounded-full"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* View in history */}
            <div className="text-center mt-8">
              <Link
                to="/history"
                className="text-white/30 text-xs hover:text-white transition-colors"
              >
                View in history →
              </Link>
            </div>

          </div>
        )}

      </main>
    </div>
  )
}

export default Upload