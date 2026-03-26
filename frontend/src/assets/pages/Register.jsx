import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../../api/axios'

function Register() {
  const [name, setName]         = useState('')
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')

  const navigate = useNavigate()

async function handleSubmit(e) {
  e.preventDefault()
  setError('')

  if (!name) return setError('Please enter your name')
  if (!email || !password) return setError('Please fill all fields')
  if (password.length < 6) return setError('Password min 6 characters')

  try {
    const res = await api.post('/auth/register', { name, email, password })
    console.log('Registered:', res.data)
    navigate('/login')   // go to login after register
  } catch (err) {
    setError(err.response?.data?.message || 'Something went wrong')
  }
}

  return (
    <div className="min-h-screen bg-black flex flex-col">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-10 py-4 border-b border-white/10">
        <span className="text-white font-bold text-lg tracking-tight">ResumeAI</span>
        <Link to="/login" className="text-white/50 hover:text-white text-sm transition-colors">
          Login
        </Link>
      </nav>

      {/* Main */}
      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">

          <p className="text-white/40 text-xs tracking-[0.2em] uppercase mb-4">
            Get started free
          </p>
          <h1 className="text-white font-black text-5xl leading-[1.05] tracking-tight mb-3">
            Build Your<br />AI Profile
          </h1>
          <p className="text-white/40 text-sm mb-8">
            Join thousands getting hired faster with AI resume insights.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            <div className="flex flex-col gap-2">
              <label className="text-white/50 text-xs uppercase tracking-widest">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Smith"
                className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder:text-white/20 outline-none focus:border-white/30 transition-colors"
              />
            </div>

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
              <label className="text-white/50 text-xs uppercase tracking-widest">Password</label>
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
              Get Started →
            </button>

          </form>

          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-white/20 text-xs">or</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          <p className="text-white/40 text-sm text-center">
            Already have an account?{' '}
            <Link to="/login" className="text-white hover:text-white/70 font-medium transition-colors">
              Login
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

export default Register