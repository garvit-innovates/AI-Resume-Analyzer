import { Link, useNavigate } from 'react-router-dom'

function Dashboard() {
  const navigate  = useNavigate()

  // Get user from localStorage
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  function handleLogout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-black text-white flex">

      {/* ── SIDEBAR ── */}
      <aside className="w-60 border-r border-white/10 flex flex-col px-4 py-6 fixed h-full">

        {/* Logo */}
        <div className="mb-10 px-2">
          <span className="font-bold text-lg tracking-tight">ResumeAI</span>
        </div>

        {/* Nav links */}
        <nav className="flex flex-col gap-1 flex-1">
          <Link
            to="/dashboard"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/10 text-white text-sm font-medium"
          >
            <span>⊞</span> Dashboard
          </Link>
          <Link
            to="/upload"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/50 hover:text-white hover:bg-white/5 text-sm transition-colors"
          >
            <span>↑</span> Upload Resume
          </Link>
          <Link
            to="/history"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/50 hover:text-white hover:bg-white/5 text-sm transition-colors"
          >
            <span>☰</span> History
          </Link>
        </nav>

        {/* User + Logout at bottom */}
        <div className="border-t border-white/10 pt-4 mt-4">
          <p className="text-white/50 text-xs px-3 mb-1 truncate">{user.email}</p>
          <button
            onClick={handleLogout}
            className="w-full text-left px-3 py-2.5 text-white/30 hover:text-red-400 text-sm rounded-xl hover:bg-white/5 transition-colors"
          >
            ✕ Logout
          </button>
        </div>

      </aside>

      {/* ── MAIN CONTENT ── */}
      <main className="flex-1 ml-60 px-10 py-10">

        {/* Header */}
        <div className="mb-10">
          <p className="text-white/30 text-xs tracking-widest uppercase mb-2">Dashboard</p>
          <h1 className="font-black text-4xl tracking-tight">
            Welcome back, {user.name || 'there'} 👋
          </h1>
          <p className="text-white/40 text-sm mt-2">
            Here's an overview of your resume performance.
          </p>
        </div>

        {/* ── STATS CARDS ── */}
        <div className="grid grid-cols-3 gap-4 mb-10">

          <div className="border border-white/10 rounded-2xl p-5">
            <p className="text-white/30 text-xs uppercase tracking-widest mb-3">Resumes Analyzed</p>
            <p className="text-4xl font-black">0</p>
            <p className="text-white/30 text-xs mt-2">Upload your first resume</p>
          </div>

          <div className="border border-white/10 rounded-2xl p-5">
            <p className="text-white/30 text-xs uppercase tracking-widest mb-3">Best ATS Score</p>
            <p className="text-4xl font-black">—</p>
            <p className="text-white/30 text-xs mt-2">No data yet</p>
          </div>

          <div className="border border-white/10 rounded-2xl p-5">
            <p className="text-white/30 text-xs uppercase tracking-widest mb-3">Missing Skills</p>
            <p className="text-4xl font-black">—</p>
            <p className="text-white/30 text-xs mt-2">Analyze a resume to see</p>
          </div>

        </div>

        {/* ── QUICK ACTION ── */}
        <div className="border border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center text-center min-h-52 mb-10">
          <p className="text-white/30 text-xs tracking-widest uppercase mb-3">Get Started</p>
          <h2 className="font-black text-3xl tracking-tight mb-3">
            Upload Your Resume
          </h2>
          <p className="text-white/40 text-sm mb-6 max-w-sm">
            Upload your resume and get an instant ATS score, missing skills,
            and personalized feedback in seconds.
          </p>
          <Link
            to="/upload"
            className="px-6 py-3 bg-white text-black font-bold text-sm rounded-xl hover:bg-white/90 transition-colors"
          >
            Upload Now →
          </Link>
        </div>

        {/* ── RECENT HISTORY ── */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <p className="text-white/50 text-sm font-medium">Recent Resumes</p>
            <Link to="/history" className="text-white/30 text-xs hover:text-white transition-colors">
              View all →
            </Link>
          </div>

          {/* Empty state */}
          <div className="border border-white/10 border-dashed rounded-2xl p-10 text-center">
            <p className="text-white/20 text-sm">No resumes analyzed yet</p>
            <p className="text-white/10 text-xs mt-1">
              Your history will appear here after your first upload
            </p>
          </div>
        </div>

      </main>
    </div>
  )
}

export default Dashboard