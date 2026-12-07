import { useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Calendar, CheckCircle2, ChevronDown, GraduationCap, Sparkles, Users } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import FisheyeLensGrid from './FisheyeLensGrid'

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
    accent: '#5B21B6',
    image: '/media/demos/design-campus.jpg',
    syllabus: [
      ['Weeks 01–04 · Grid & Type Systems', 'Build editorial scale hierarchies, variable font pairings, and responsive modular grids.'],
      ['Weeks 05–08 · Interactive Prototyping', 'Choreograph micro-interactions, design tokens, and production Figma-to-React handoffs.'],
      ['Weeks 09–12 · Flagship Capstone', 'Present a live, deployed portfolio case study to visiting Indian design leaders.'],
    ],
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
    image: '/media/demos/creative-portrait.jpg',
    syllabus: [
      ['Weeks 01–05 · Component Systems', 'Scalable React architecture, state design, and accessible interactive primitives.'],
      ['Weeks 06–11 · 60fps Motion Physics', 'RequestAnimationFrame springs, scroll choreography, and gesture-driven canvases.'],
      ['Weeks 12–16 · Performance & Launch', 'Core Web Vitals optimization, code-splitting, and production deployment pipelines.'],
    ],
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
    image: '/media/india-jaisalmer-cinema.webp',
    syllabus: [
      ['Weeks 01–03 · Story & Scriptcraft', 'Non-fiction structure, interview framing, and visual shot listing.'],
      ['Weeks 04–07 · Natural Light Camera', 'Handheld framing, sound recording on location, and visual rhythm.'],
      ['Weeks 08–10 · Edit & Screening', 'Colour grading, sound design, and public campus screening night.'],
    ],
  },
  {
    id: 'strategy',
    faculty: 'BRAND STRATEGY STUDIO',
    course: 'Creative Direction & Independent Studio Practice',
    mentor: 'Vikramaditya Rao · Brand Strategist',
    weeks: '8 Weeks · Live Studio',
    fee: 28000,
    progress: 34,
    accent: '#059669',
    image: '/media/writing-typewriter.webp',
    syllabus: [
      ['Weeks 01–03 · Positioning & Voice', 'Define unmistakable studio differentiation and commercial offer packaging.'],
      ['Weeks 04–06 · Proposals & Pricing', 'Value-based pricing frameworks tailored for Indian and global clients.'],
      ['Weeks 07–08 · Pitch Review', 'Live mock client pitch with written director feedback.'],
    ],
  },
]

const CRITIQUE_SCHEDULE = [
  ['MON · 7:00 PM', 'Live Studio Lecture & Breakdown', 'All Fellows'],
  ['WED · 6:30 PM', 'Small-Group Desk Critiques (Max 8)', 'Faculty Mentors'],
  ['FRI · 8:00 PM', 'Weekly Shipping Demo & Peer Review', 'Visiting Directors'],
  ['SAT · 11:00 AM', 'Open Campus Lab & 1-on-1 Office Hours', 'Bengaluru Studio'],
]

export default function Demo08Education({ onNavigatePath }) {
  const [activeTrack, setActiveTrack] = useState(TRACKS[0])
  const [enrolled, setEnrolled] = useState(['design', 'film'])
  const [openWeek, setOpenWeek] = useState(0)
  const [emiMonths, setEmiMonths] = useState(6)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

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
          <GraduationCap size={18} color="#5B21B6" />
          <span>NEXUS ACADEMY · BENGALURU</span>
        </div>
        <div className="mxd-nav__links">
          <a href="#s08-lens">Studio Sphere</a>
          <a href="#s08-programs">Syllabus &amp; EMI</a>
          <a href="#s08-timetable">Weekly Lab</a>
          <a href="#s08-dashboard">Portal ({enrolled.length})</a>
        </div>
        <a href="#s08-programs" className="mxd-btn" style={{ background: '#5B21B6', color: '#FFFFFF' }}>
          Apply Cohort 2026
        </a>
      </nav>

      {/* Architectural Swiss Hero with 3D Campus Tilt & Live Cohort Status */}
      <header className="mxd-sec" style={{ paddingTop: '7.5rem', background: 'linear-gradient(180deg, #F5F3FF 0%, #FFFFFF 100%)' }}>
        <div className="mxd-wrap mxd-2col" style={{ alignItems: 'center' }}>
          <div>
            <span className="mxd-kicker" style={{ color: '#5B21B6' }}>
              <Sparkles size={13} /> COHORT 09 ADMISSIONS OPEN · BENGALURU &amp; LIVE ONLINE
            </span>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75 }}
              style={{ fontFamily: 'var(--f-instrument)', fontSize: 'clamp(3.3rem, 7vw, 6.2rem)', lineHeight: 0.92, fontWeight: 400, marginTop: '0.6rem', color: '#1E1B4B' }}
            >
              Learn Craft Inside
              <br />
              <em style={{ color: '#5B21B6' }}>Living Studios.</em>
            </motion.h1>
            <p style={{ marginTop: '1.1rem', maxWidth: '46ch', lineHeight: 1.7, opacity: 0.78 }}>
              Intimate 16-fellow ateliers taught live by practicing Indian design directors,
              creative engineers, and filmmakers. Zero pre-recorded bloat — ship real work every Friday.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1.75rem' }}>
              <a href="#s08-programs" className="mxd-btn" style={{ background: '#5B21B6', color: '#FFFFFF' }}>
                Explore Fellowships
              </a>
              <a href="#s08-timetable" className="mxd-btn" style={{ borderColor: 'rgba(91,33,182,0.28)', color: '#5B21B6' }}>
                Weekly Studio Schedule
              </a>
            </div>

            <div className="mxd-3col" style={{ marginTop: '2rem' }}>
              {[['94%', 'Shipped Capstones'], ['16', 'Max Cohort Size'], ['0% EMI', 'Up to 12 Months']].map(([v, l]) => (
                <div key={l} className="mxd-card mxd-card--light" style={{ padding: '1rem', textAlign: 'center' }}>
                  <strong style={{ fontSize: '1.5rem', color: '#5B21B6' }}>{v}</strong>
                  <div style={{ fontSize: '0.72rem', opacity: 0.68, marginTop: '0.2rem' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{ perspective: '1000px' }}
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect()
              setTilt({
                x: ((e.clientY - r.top) / r.height - 0.5) * -10,
                y: ((e.clientX - r.left) / r.width - 0.5) * 12,
              })
            }}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          >
            <div
              style={{
                position: 'relative',
                borderRadius: '26px',
                overflow: 'hidden',
                boxShadow: '0 36px 80px -30px rgba(91,33,182,0.32)',
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: 'transform 0.2s ease-out',
              }}
            >
              <span className="mxd-video-badge" style={{ background: 'rgba(91,33,182,0.88)' }}>
                <i style={{ background: '#10B981' }} /> LIVE STUDIO CRITIQUE · 14 ONLINE
              </span>
              <img src="/media/demos/design-campus.jpg" alt="Nexus Academy sunlit studio atrium" style={{ width: '100%', aspectRatio: '16/11', objectFit: 'cover', display: 'block' }} />
            </div>
          </div>
        </div>
      </header>

      {/* Kinetic Faculty Ticker */}
      <div className="mxd-marquee" style={{ background: '#5B21B6', color: '#F5F3FF' }}>
        <div className="mxd-marquee__track">
          <span>EDITORIAL TYPOGRAPHY</span>
          <span>✦</span>
          <span>CREATIVE FRONTEND ENGINEERING</span>
          <span>✦</span>
          <span>DOCUMENTARY CINEMA</span>
          <span>✦</span>
          <span>INDEPENDENT BRAND STRATEGY</span>
          <span>✦</span>
          <span>EDITORIAL TYPOGRAPHY</span>
          <span>✦</span>
          <span>CREATIVE FRONTEND ENGINEERING</span>
        </div>
      </div>

      {/* 60fps Spherical Campus & Fellowship Explorer */}
      <div id="s08-lens">
        <FisheyeLensGrid
          title="Interactive Fellowship Sphere"
          subtitle="Glide across our studios and student disciplines. Click any magnified studio to inspect its full syllabus."
          accent="#5B21B6"
          bg="#FAF8FF"
          categories={['All', 'Design', 'Code', 'Cinema']}
          items={TRACKS.map((t) => ({
            id: t.id,
            title: t.course,
            category: t.id === 'code' ? 'Code' : t.id === 'film' ? 'Cinema' : 'Design',
            image: t.image,
            priceLabel: `${inr(t.fee)} · ${t.weeks.split(' ')[0]}w`,
            raw: t,
          }))}
          onSelectItem={(item) => {
            if (item.raw) {
              setActiveTrack(item.raw)
              setOpenWeek(0)
            }
            const el = document.getElementById('s08-programs')
            if (el) el.scrollIntoView({ behavior: 'smooth' })
          }}
        />
      </div>

      {/* Interactive Syllabus Accordion + 0% EMI Tuition Planner + Student Dashboard */}
      <section id="s08-programs" className="mxd-sec" style={{ background: '#F5F3FF' }}>
        <div className="mxd-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2rem' }}>
            <div>
              <span className="mxd-kicker" style={{ color: '#5B21B6' }}>DETAILED SYLLABUS &amp; TUITION</span>
              <h2 style={{ fontFamily: 'var(--f-instrument)', fontSize: 'clamp(2.4rem, 5vw, 4rem)', fontWeight: 400, marginTop: '0.35rem' }}>
                Choose Your Fellowship
              </h2>
            </div>
            <div className="mxd-pills">
              {TRACKS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className="mxd-pill mxd-pill--light"
                  style={activeTrack.id === t.id ? { background: t.accent, color: '#FFFFFF', borderColor: t.accent } : undefined}
                  onClick={() => {
                    setActiveTrack(t)
                    setOpenWeek(0)
                  }}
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
              <h3 style={{ fontSize: '1.75rem', marginTop: '0.45rem', lineHeight: 1.2 }}>{activeTrack.course}</h3>
              <p style={{ marginTop: '0.55rem', opacity: 0.72, display: 'inline-flex', alignItems: 'center', gap: '0.45rem', marginBottom: '1.25rem' }}>
                <Users size={15} color={activeTrack.accent} /> {activeTrack.mentor}
              </p>

              <div className="mxd-accordion">
                {activeTrack.syllabus.map(([wTitle, wDesc], idx) => (
                  <div key={wTitle} className="mxd-acc-item" style={{ background: '#FAF8FF' }}>
                    <button type="button" className="mxd-acc-trigger" onClick={() => setOpenWeek(openWeek === idx ? -1 : idx)}>
                      <span>{wTitle}</span>
                      <ChevronDown size={15} style={{ transform: openWeek === idx ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }} />
                    </button>
                    {openWeek === idx && <div className="mxd-acc-body">{wDesc}</div>}
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '1.5rem', padding: '1rem', borderRadius: '14px', background: '#F5F3FF' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#5B21B6' }}>0% NO-COST EMI PLAN</span>
                  <div className="mxd-pills">
                    {[3, 6, 12].map((m) => (
                      <button key={m} type="button" className="mxd-pill mxd-pill--light" style={emiMonths === m ? { background: '#5B21B6', color: '#FFFFFF', borderColor: '#5B21B6' } : undefined} onClick={() => setEmiMonths(m)}>
                        {m} mo
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: '0.85rem' }}>
                  <span>Total: <strong>{inr(activeTrack.fee)}</strong></span>
                  <strong style={{ fontSize: '1.35rem', color: '#5B21B6' }}>{inr(Math.round(activeTrack.fee / emiMonths))}/mo</strong>
                </div>
              </div>

              <button
                type="button"
                className="mxd-btn mxd-btn--full"
                style={{ marginTop: '1.25rem', background: isEnrolled ? '#059669' : activeTrack.accent, color: '#FFFFFF' }}
                onClick={toggleEnroll}
              >
                {isEnrolled ? <CheckCircle2 size={15} /> : <BookOpen size={15} />}
                {isEnrolled ? 'Enrolled in Portal ✓' : `Enroll Now — ${inr(activeTrack.fee)} (Demo)`}
              </button>
            </div>

            {/* Live Student Portal + Weekly Critique Schedule */}
            <div style={{ display: 'grid', gap: '1.5rem' }}>
              <div id="s08-dashboard" className="mxd-card mxd-card--light">
                <span className="mxd-kicker" style={{ color: '#5B21B6' }}>STUDENT LEARNING PORTAL</span>
                <h3 style={{ fontSize: '1.5rem', marginTop: '0.3rem', marginBottom: '1rem' }}>Active Courses ({enrolled.length})</h3>
                <div style={{ display: 'grid', gap: '0.85rem' }}>
                  {TRACKS.filter((t) => enrolled.includes(t.id)).map((t) => (
                    <div key={t.id} style={{ padding: '0.95rem 1.1rem', borderRadius: '14px', background: '#FAF8FF', border: '1px solid rgba(91,33,182,0.1)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem' }}>
                        <strong style={{ fontSize: '0.92rem' }}>{t.course}</strong>
                        <strong style={{ color: t.accent }}>{t.progress}%</strong>
                      </div>
                      <small style={{ display: 'block', opacity: 0.65, marginTop: '0.2rem' }}>{t.mentor}</small>
                      <div style={{ marginTop: '0.65rem', height: 8, borderRadius: 999, background: 'rgba(91,33,182,0.12)', overflow: 'hidden' }}>
                        <motion.div initial={{ width: 0 }} animate={{ width: `${t.progress}%` }} transition={{ duration: 0.8 }} style={{ height: '100%', background: t.accent, borderRadius: 999 }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div id="s08-timetable" className="mxd-card mxd-card--light">
                <span className="mxd-kicker" style={{ color: '#059669' }}><Calendar size={12} /> WEEKLY STUDIO RHYTHM</span>
                <div style={{ display: 'grid', gap: '0.65rem', marginTop: '1rem' }}>
                  {CRITIQUE_SCHEDULE.map(([time, title, lead]) => (
                    <div key={time} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 0.9rem', borderRadius: '12px', background: '#F8FAFC', fontSize: '0.86rem' }}>
                      <strong style={{ color: '#5B21B6', minWidth: '110px' }}>{time}</strong>
                      <span style={{ flex: 1 }}>{title}</span>
                      <small style={{ opacity: 0.62 }}>{lead}</small>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DemoStudioCredit brandName="Nexus Academy" onNavigatePath={onNavigatePath} light />
    </div>
  )
}
