import { useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, CheckCircle2, GraduationCap, Sparkles, Users } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`

const TRACKS = [
  {
    id: 'design',
    faculty: 'SCHOOL OF INTERACTION',
    course: 'Editorial Typography & Digital Product Systems',
    mentor: 'Prof. Meera Iyer · Ex-Design Director',
    weeks: '12 Weeks · Live Studio',
    fee: 42000,
    progress: 76,
    accent: '#2563EB',
    modules: ['Typographic Grid Architecture', 'Design Token Engineering', 'Portfolio Capstone Review'],
  },
  {
    id: 'code',
    faculty: 'CREATIVE ENGINEERING LAB',
    course: 'React, Motion Choreography & Modern Frontend',
    mentor: 'Dr. Rohan Kulkarni · Principal Architect',
    weeks: '16 Weeks · Live Studio',
    fee: 58000,
    progress: 48,
    accent: '#0891B2',
    modules: ['Component Architecture', 'GSAP & Framer Motion Physics', 'Production Performance Audits'],
  },
  {
    id: 'film',
    faculty: 'CINEMA & STORYTELLING',
    course: 'Documentary Direction & Visual Narrative',
    mentor: 'Ananya Sen · Independent Filmmaker',
    weeks: '10 Weeks · Live Studio',
    fee: 36000,
    progress: 90,
    accent: '#D97706',
    modules: ['Visual Script Breakdown', 'Natural Light Cinematography', 'Editorial Colour Grading'],
  },
  {
    id: 'strategy',
    faculty: 'BRAND STRATEGY STUDIO',
    course: 'Creative Direction & Independent Studio Practice',
    mentor: 'Vikramaditya Rao · Brand Strategist',
    weeks: '8 Weeks · Live Studio',
    fee: 28000,
    progress: 34,
    accent: '#7C3AED',
    modules: ['Positioning & Pricing in India', 'Client Proposal Systems', 'Building Flagship Case Studies'],
  },
]

export default function Demo08Education({ onNavigatePath }) {
  const [activeTrack, setActiveTrack] = useState(TRACKS[0])
  const [enrolled, setEnrolled] = useState(['design', 'film'])

  const isEnrolled = enrolled.includes(activeTrack.id)
  const toggleEnroll = () => {
    setEnrolled((prev) =>
      prev.includes(activeTrack.id) ? prev.filter((id) => id !== activeTrack.id) : [...prev, activeTrack.id]
    )
  }

  return (
    <div className="mxd site08">
      <DemoBackPill onNavigatePath={onNavigatePath} light />

      <nav className="mxd-nav mxd-nav--light">
        <div className="mxd-nav__brand">
          <GraduationCap size={18} color="#2563EB" />
          <span>NEXUS ACADEMY · BENGALURU</span>
        </div>
        <div className="mxd-nav__links">
          <a href="#s08-programs">Fellowships</a>
          <a href="#s08-dashboard">My Dashboard ({enrolled.length})</a>
        </div>
        <a href="#s08-programs" className="mxd-btn" style={{ background: '#0E1324', color: '#FFFFFF' }}>
          Apply Cohort 2026
        </a>
      </nav>

      {/* Sunlit Architectural Campus Hero */}
      <header className="mxd-sec" style={{ paddingTop: '7.5rem' }}>
        <div className="mxd-wrap mxd-2col" style={{ alignItems: 'center' }}>
          <div>
            <span className="mxd-kicker" style={{ color: '#2563EB' }}>
              <Sparkles size={13} /> HYBRID CAMPUS &amp; LIVE CRITIQUE STUDIO · INDIA
            </span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              style={{ fontFamily: 'var(--f-instrument)', fontSize: 'clamp(3.2rem, 6.8vw, 6rem)', lineHeight: 0.94, fontWeight: 400, marginTop: '0.6rem' }}
            >
              Learn Craft Inside
              <br />
              <em style={{ color: '#2563EB' }}>Living Studios.</em>
            </motion.h1>
            <p style={{ marginTop: '1.1rem', maxWidth: '46ch', lineHeight: 1.7, opacity: 0.76 }}>
              Small 16-fellow cohorts taught live by practicing Indian designers, filmmakers, and
              frontend architects. Transparent tuition starting at {inr(28000)}.
            </p>
            <div className="mxd-3col" style={{ marginTop: '2rem' }}>
              {[['94%', 'Completion'], ['16', 'Max Cohort'], ['42', 'Live Labs']].map(([v, l]) => (
                <div key={l} className="mxd-card mxd-card--light" style={{ padding: '1rem', textAlign: 'center' }}>
                  <strong style={{ fontSize: '1.75rem', color: '#2563EB' }}>{v}</strong>
                  <div style={{ fontSize: '0.74rem', opacity: 0.65 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ borderRadius: '26px', overflow: 'hidden', boxShadow: '0 32px 70px -30px rgba(14,19,36,0.28)' }}>
            <img
              src="/media/demos/design-campus.jpg"
              alt="Nexus Academy sunlit concrete and oak studio atrium"
              style={{ width: '100%', aspectRatio: '16/11', objectFit: 'cover', display: 'block' }}
            />
          </div>
        </div>
      </header>

      {/* Interactive Faculty Course Explorer */}
      <section id="s08-programs" className="mxd-sec" style={{ background: '#EEF1F8' }}>
        <div className="mxd-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2rem' }}>
            <div>
              <span className="mxd-kicker" style={{ color: '#2563EB' }}>CURRICULUM DIRECTORY</span>
              <h2 style={{ fontFamily: 'var(--f-instrument)', fontSize: 'clamp(2.4rem, 5vw, 4rem)', fontWeight: 400, marginTop: '0.35rem' }}>
                Select a Fellowship Track
              </h2>
            </div>
            <div className="mxd-pills">
              {TRACKS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className="mxd-pill mxd-pill--light"
                  style={activeTrack.id === t.id ? { background: t.accent, color: '#FFFFFF', borderColor: t.accent } : undefined}
                  onClick={() => setActiveTrack(t)}
                >
                  {t.faculty.split(' ')[0]} · {inr(t.fee)}
                </button>
              ))}
            </div>
          </div>

          <div className="mxd-2col">
            <div className="mxd-card mxd-card--light">
              <span className="mxd-kicker" style={{ color: activeTrack.accent }}>
                {activeTrack.faculty} · {activeTrack.weeks}
              </span>
              <h3 style={{ fontSize: '1.8rem', marginTop: '0.5rem', lineHeight: 1.2 }}>{activeTrack.course}</h3>
              <p style={{ marginTop: '0.65rem', opacity: 0.72, display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Users size={15} color={activeTrack.accent} /> {activeTrack.mentor}
              </p>

              <div style={{ marginTop: '1.4rem', display: 'grid', gap: '0.6rem' }}>
                {activeTrack.modules.map((mod, idx) => (
                  <div key={mod} style={{ padding: '0.8rem 1rem', borderRadius: '12px', background: '#F7F8FC', fontSize: '0.9rem' }}>
                    <strong style={{ color: activeTrack.accent, marginRight: '0.6rem' }}>0{idx + 1}</strong> {mod}
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.75rem', paddingTop: '1.25rem', borderTop: '1px solid rgba(14,19,36,0.1)' }}>
                <div>
                  <small style={{ display: 'block', opacity: 0.6, fontSize: '0.72rem' }}>COHORT TUITION (INCL. GST)</small>
                  <strong style={{ fontSize: '1.65rem' }}>{inr(activeTrack.fee)}</strong>
                </div>
                <button
                  type="button"
                  className="mxd-btn"
                  style={{ background: isEnrolled ? '#15803D' : activeTrack.accent, color: '#FFFFFF' }}
                  onClick={toggleEnroll}
                >
                  {isEnrolled ? <CheckCircle2 size={15} /> : <BookOpen size={15} />}
                  {isEnrolled ? 'Enrolled ✓' : 'Enroll (Demo)'}
                </button>
              </div>
            </div>

            {/* Live Student Dashboard */}
            <div id="s08-dashboard" className="mxd-card mxd-card--light">
              <span className="mxd-kicker" style={{ color: '#2563EB' }}>STUDENT LEARNING PORTAL</span>
              <h3 style={{ fontSize: '1.65rem', marginTop: '0.35rem', marginBottom: '1.25rem' }}>
                Enrolled Courses ({enrolled.length})
              </h3>

              <div style={{ display: 'grid', gap: '1rem' }}>
                {TRACKS.filter((t) => enrolled.includes(t.id)).map((t) => (
                  <div key={t.id} style={{ padding: '1rem 1.15rem', borderRadius: '14px', background: '#F7F8FC', border: '1px solid rgba(14,19,36,0.08)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem' }}>
                      <strong style={{ fontSize: '0.95rem' }}>{t.course}</strong>
                      <strong style={{ color: t.accent }}>{t.progress}%</strong>
                    </div>
                    <small style={{ display: 'block', opacity: 0.62, marginTop: '0.2rem' }}>{t.mentor}</small>
                    <div style={{ marginTop: '0.75rem', height: 8, borderRadius: 999, background: 'rgba(14,19,36,0.1)', overflow: 'hidden' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${t.progress}%` }}
                        transition={{ duration: 0.8 }}
                        style={{ height: '100%', background: t.accent, borderRadius: 999 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <DemoStudioCredit brandName="Nexus Academy" onNavigatePath={onNavigatePath} light />
    </div>
  )
}
