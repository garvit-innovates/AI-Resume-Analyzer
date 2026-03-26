import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../../api/axios'

function Login() {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')

  const navigate = useNavigate()

  async function handleSubmit(e) {
  e.preventDefault()
  setError('')

  if (!email || !password) return setError('Please fill all fields')

  try {
    const res = await api.post('/auth/login', { email, password })

    // Save token and user to localStorage
    localStorage.setItem('token', res.data.token)
    localStorage.setItem('user', JSON.stringify(res.data.user))

    navigate('/dashboard')   // go to dashboard after login
  } catch (err) {
    setError(err.response?.data?.message || 'Invalid email or password')
  }
}

  return (
    <div className="min-h-screen bg-black flex flex-col">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-10 py-4 border-b border-white/10">
        <span className="text-white font-bold text-lg tracking-tight">ResumeAI</span>
        <Link to="/register" className="text-white/50 hover:text-white text-sm transition-colors">
          Sign Up
        </Link>
      </nav>

      {/* Main */}
      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">

          <p className="text-white/40 text-xs tracking-[0.2em] uppercase mb-4">
            Welcome back
          </p>
          <h1 className="text-white font-black text-5xl leading-[1.05] tracking-tight mb-3">
            Analyze<br />Your Resume
          </h1>
          <p className="text-white/40 text-sm mb-8">
            AI-powered resume analysis, job matching and career coaching.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            <div className="flex flex-col gap-2">
              <label className="text-white/50 text-xs uppercase tracking-widest">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder:text-white/20 outline-none focus:border-white/30 transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label className="text-white/50 text-xs uppercase tracking-widest">Password</label>
                <span className="text-white/40 text-xs hover:text-white cursor-pointer transition-colors">
                  Forgot password?
                </span>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder:text-white/20 outline-none focus:border-white/30 transition-colors"
              />
            </div>

            {error && <p className="text-red-400 text-xs">{error}</p>}

            <button
              type="submit"
              className="w-full py-3.5 bg-white text-black font-bold text-sm rounded-xl hover:bg-white/90 transition-colors mt-2"
            >
              Login →
            </button>

          </form>

          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-white/20 text-xs">or</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          <p className="text-white/40 text-sm text-center">
            Don't have an account?{' '}
            <Link to="/register" className="text-white hover:text-white/70 font-medium transition-colors">
              Create new
            </Link>
          </p>

        </div>
      </div>

      <div className="px-8 py-4 border-t border-white/10 flex justify-between">
        <span className="text-white/20 text-xs">© 2026 ResumeAI</span>
        <span className="text-white/20 text-xs">AI-powered career growth</span>
      </div>

    </div>
  )
}

export default Login