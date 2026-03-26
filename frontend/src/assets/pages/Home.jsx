import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="min-h-screen bg-black text-white">

      {/* ── NAVBAR ── */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-white/10">
        <span className="font-bold text-lg tracking-tight">ResumeAI</span>
        <div className="flex items-center gap-8 text-sm text-white/50">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#pricing"  className="hover:text-white transition-colors">Pricing</a>
          <Link to="/login"   className="hover:text-white transition-colors">Login</Link>
          <Link to="/register" className="px-4 py-2 bg-white text-black font-semibold rounded-lg hover:bg-white/90 transition-colors">
            Get Started
          </Link>
        </div>
      </nav>

      {/* ── HERO SECTION ── */}
      <section className="flex flex-col items-center justify-center text-center px-4 py-32 relative overflow-hidden">

        {/* Background glow */}
        <div className="absolute w-[600px] h-[600px] bg-white/3 rounded-full blur-3xl top-0 left-1/2 -translate-x-1/2 pointer-events-none" />

        {/* Label */}
        <p className="text-white/40 text-xs tracking-[0.3em] uppercase mb-6">
          Introducing ResumeAI
        </p>

        {/* Big heading */}
        <h1 className="font-black text-6xl md:text-8xl leading-[1.0] tracking-tight mb-6 max-w-4xl">
          Your Personal<br />Career Intelligence
        </h1>

        {/* Subtext */}
        <p className="text-white/40 text-lg max-w-xl mb-10 leading-relaxed">
          AI-powered resume analysis, job matching and career coaching —
          designed for focus and growth.
        </p>

        {/* CTA Buttons */}
        <div className="flex items-center gap-4">
          <Link to="/register" className="px-7 py-3.5 bg-white text-black font-bold text-sm rounded-xl hover:bg-white/90 transition-colors">
            Try It Now
          </Link>
          <a href="#features" className="px-7 py-3.5 border border-white/20 text-white text-sm font-medium rounded-xl hover:border-white/40 transition-colors">
            See Features
          </a>
        </div>

        {/* Stats row */}
        <div className="flex items-center gap-12 mt-20 text-center">
          <div>
            <p className="text-3xl font-black">98%</p>
            <p className="text-white/40 text-xs mt-1 tracking-wide">ATS Pass Rate</p>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div>
            <p className="text-3xl font-black">50K+</p>
            <p className="text-white/40 text-xs mt-1 tracking-wide">Resumes Analyzed</p>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div>
            <p className="text-3xl font-black">3x</p>
            <p className="text-white/40 text-xs mt-1 tracking-wide">More Interviews</p>
          </div>
        </div>

      </section>

      {/* ── DIVIDER ── */}
      <div className="border-t border-white/10" />

      {/* ── FEATURES SECTION ── */}
      <section id="features" className="px-8 py-24">

        <div className="max-w-5xl mx-auto">

          {/* Feature 1 */}
          <div className="flex flex-col md:flex-row items-start gap-16 py-16 border-b border-white/10">
            <div className="flex-1">
              <p className="text-white/30 text-xs tracking-widest uppercase mb-4">Feature 01</p>
              <h2 className="font-black text-5xl leading-tight tracking-tight mb-5">
                Instant ATS<br />Intelligence
              </h2>
              <p className="text-white/40 text-sm leading-relaxed max-w-sm">
                Our AI identifies keywords and optimization opportunities in real-time,
                ensuring your resume passes Applicant Tracking Systems and reaches recruiters.
              </p>
            </div>
            <div className="flex-1 bg-white/3 border border-white/10 rounded-2xl p-6 min-h-48 flex items-center justify-center">
              <div className="text-center">
                <p className="text-6xl font-black text-white mb-2">87</p>
                <p className="text-white/30 text-sm">ATS Score</p>
                <div className="mt-4 w-48 h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="w-[87%] h-full bg-white rounded-full" />
                </div>
              </div>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col md:flex-row-reverse items-start gap-16 py-16 border-b border-white/10">
            <div className="flex-1">
              <p className="text-white/30 text-xs tracking-widest uppercase mb-4">Feature 02</p>
              <h2 className="font-black text-5xl leading-tight tracking-tight mb-5">
                Chat With Your<br />Career AI
              </h2>
              <p className="text-white/40 text-sm leading-relaxed max-w-sm">
                Ask anything about your resume, get personalized suggestions,
                and receive tailored advice to improve your chances of landing the job.
              </p>
            </div>
            <div className="flex-1 bg-white/3 border border-white/10 rounded-2xl p-6 min-h-48 flex flex-col gap-3 justify-center">
              <div className="flex gap-3 items-start">
                <div className="w-6 h-6 rounded-full bg-white/20 flex-shrink-0 mt-0.5" />
                <p className="text-white/50 text-xs bg-white/5 px-3 py-2 rounded-xl">How can I improve my resume for a senior dev role?</p>
              </div>
              <div className="flex gap-3 items-start flex-row-reverse">
                <div className="w-6 h-6 rounded-full bg-white flex-shrink-0 mt-0.5" />
                <p className="text-white/70 text-xs bg-white/5 px-3 py-2 rounded-xl">Add measurable impact metrics to your projects — numbers like "reduced load time by 40%" stand out to ATS and hiring managers.</p>
              </div>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="flex flex-col md:flex-row items-start gap-16 py-16">
            <div className="flex-1">
              <p className="text-white/30 text-xs tracking-widest uppercase mb-4">Feature 03</p>
              <h2 className="font-black text-5xl leading-tight tracking-tight mb-5">
                Practice Interviews.<br />With Feedback.
              </h2>
              <p className="text-white/40 text-sm leading-relaxed max-w-sm">
                Simulate real interview questions based on your resume and target role.
                Get instant AI feedback on your answers to improve with every session.
              </p>
            </div>
            <div className="flex-1 bg-white/3 border border-white/10 rounded-2xl p-6 min-h-48 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mx-auto mb-3">
                  <div className="w-4 h-4 rounded-full bg-white" />
                </div>
                <p className="text-white/50 text-xs">AI Mock Interview</p>
                <p className="text-white text-sm font-medium mt-1">Ready to start</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ── DIVIDER ── */}
      <div className="border-t border-white/10" />

      {/* ── PRICING SECTION ── */}
      <section id="pricing" className="px-8 py-24">
        <div className="max-w-5xl mx-auto">

          <p className="text-white/30 text-xs tracking-widest uppercase mb-4 text-center">Pricing</p>
          <h2 className="font-black text-5xl text-center tracking-tight mb-16">
            Simple Pricing
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            {/* Basic */}
            <div className="border border-white/10 rounded-2xl p-6">
              <p className="text-white/50 text-sm mb-2">Basic</p>
              <p className="text-4xl font-black mb-1">$20</p>
              <p className="text-white/30 text-xs mb-6">/month</p>
              <ul className="space-y-2 text-white/50 text-xs mb-8">
                <li>✓ 5 resume scans</li>
                <li>✓ ATS score</li>
                <li>✓ Basic feedback</li>
              </ul>
              <Link to="/register" className="block text-center py-2.5 border border-white/20 text-white text-sm rounded-xl hover:border-white/40 transition-colors">
                Get Started
              </Link>
            </div>

            {/* Pro - highlighted */}
            <div className="border border-white bg-white/5 rounded-2xl p-6 relative">
              <p className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-black text-xs font-bold px-3 py-1 rounded-full">
                Popular
              </p>
              <p className="text-white/50 text-sm mb-2">Pro</p>
              <p className="text-4xl font-black mb-1">$70</p>
              <p className="text-white/30 text-xs mb-6">/month</p>
              <ul className="space-y-2 text-white/70 text-xs mb-8">
                <li>✓ Unlimited scans</li>
                <li>✓ AI career coaching</li>
                <li>✓ Job matching</li>
                <li>✓ Premium features</li>
              </ul>
              <Link to="/register" className="block text-center py-2.5 bg-white text-black font-bold text-sm rounded-xl hover:bg-white/90 transition-colors">
                Get Started
              </Link>
            </div>

            {/* Elite */}
            <div className="border border-white/10 rounded-2xl p-6">
              <p className="text-white/50 text-sm mb-2">Elite</p>
              <p className="text-4xl font-black mb-1">$150</p>
              <p className="text-white/30 text-xs mb-6">/month</p>
              <ul className="space-y-2 text-white/50 text-xs mb-8">
                <li>✓ Everything in Pro</li>
                <li>✓ 1-on-1 coaching</li>
                <li>✓ Priority support</li>
                <li>✓ AI-powered content</li>
              </ul>
              <Link to="/register" className="block text-center py-2.5 border border-white/20 text-white text-sm rounded-xl hover:border-white/40 transition-colors">
                Get Started
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ── DIVIDER ── */}
      <div className="border-t border-white/10" />

      {/* ── FINAL CTA ── */}
      <section className="px-8 py-32 text-center">
        <p className="text-white/30 text-xs tracking-widest uppercase mb-6">Final CTA</p>
        <h2 className="font-black text-6xl md:text-8xl leading-tight tracking-tight mb-8">
          Your Career.<br />Reimagined.
        </h2>
        <Link to="/register" className="inline-block px-8 py-4 bg-white text-black font-bold text-sm rounded-xl hover:bg-white/90 transition-colors">
          Start Free →
        </Link>
      </section>

      {/* ── FOOTER ── */}
      <div className="border-t border-white/10 px-8 py-6 flex justify-between items-center">
        <span className="text-white/20 text-xs">© 2026 ResumeAI</span>
        <span className="text-white/20 text-xs">AI-powered career growth</span>
      </div>

    </div>
  )
}

export default Home