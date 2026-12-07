import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Dumbbell, Pause, Play, RotateCcw, Sparkles } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`

const WORKOUTS = [
  { name: 'HIIT Sprint Block', secs: 45, focus: 'Explosive Conditioning & VO2 Max' },
  { name: 'Barbell Strength', secs: 60, focus: 'Compound Power & Posterior Chain' },
  { name: 'Athletic Mobility', secs: 30, focus: 'Joint Range & Contrast Recovery' },
]

const TRAINERS = [
  { name: 'Vikram Nair', role: 'Strength & Conditioning Head', exp: '11 yrs · CSCS Certified' },
  { name: 'Meera Menon', role: 'HIIT & Metabolic Specialist', exp: '8 yrs · Track Athletics' },
  { name: 'Rohan Shetty', role: 'Mobility & Sports Rehab Lead', exp: '9 yrs · Physiotherapy' },
]

export default function Demo12Fitness({ onNavigatePath }) {
  const [workout, setWorkout] = useState(WORKOUTS[0])
  const [secsLeft, setSecsLeft] = useState(WORKOUTS[0].secs)
  const [running, setRunning] = useState(false)
  const [annual, setAnnual] = useState(true)
  const [memberName, setMemberName] = useState('')
  const [joined, setJoined] = useState(false)

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      setSecsLeft((prev) => (prev <= 1 ? workout.secs : prev - 1))
    }, 1000)
    return () => window.clearInterval(id)
  }, [running, workout.secs])

  const selectWorkout = (w) => {
    setRunning(false)
    setWorkout(w)
    setSecsLeft(w.secs)
  }

  const radius = 98
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference * (1 - secsLeft / workout.secs)

  return (
    <div className="mxd site12">
      <DemoBackPill onNavigatePath={onNavigatePath} />

      <nav className="mxd-nav">
        <div className="mxd-nav__brand">
          <Dumbbell size={18} color="#C4FF33" />
          <span>KINETIC LAB · BENGALURU</span>
        </div>
        <div className="mxd-nav__links">
          <a href="#s12-timer">Interval Timer</a>
          <a href="#s12-coaches">Coaches</a>
          <a href="#s12-plans">Membership</a>
        </div>
        <a href="#s12-plans" className="mxd-btn" style={{ background: '#C4FF33', color: '#07080A' }}>
          Start 7-Day Trial
        </a>
      </nav>

      {/* Commercial Athlete Photography Hero */}
      <header style={{ position: 'relative', minHeight: '92vh', display: 'flex', alignItems: 'flex-end', padding: '7.5rem 0 4.5rem', overflow: 'hidden' }}>
        <img
          src="/media/demos/fitness-athlete.jpg"
          alt="Kinetic Lab athletic sprinter under dramatic studio rim light"
          className="site01__hero-photo"
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(90deg, rgba(7,8,10,0.92) 0%, rgba(7,8,10,0.58) 55%, rgba(7,8,10,0.3) 100%), linear-gradient(180deg, transparent 50%, #07080A 100%)',
          }}
        />
        <div className="mxd-wrap" style={{ position: 'relative', zIndex: 3 }}>
          <span className="mxd-kicker" style={{ color: '#C4FF33' }}>
            <Sparkles size={13} /> KORAMANGALA &amp; INDIRANAGAR · PERFORMANCE TRAINING CLUB
          </span>
          <motion.h1
            className="site12__display"
            style={{ marginTop: '0.65rem' }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            BUILT FOR
            <br />
            <span style={{ color: '#C4FF33' }}>RELENTLESS MOTION.</span>
          </motion.h1>
          <p style={{ marginTop: '1.15rem', maxWidth: '48ch', opacity: 0.84, lineHeight: 1.7 }}>
            Biometric strength floors, small-group metabolic conditioning, and 4°C cold plunge
            recovery suites. Memberships starting at {inr(3999)}/month.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '2rem' }}>
            <a href="#s12-plans" className="mxd-btn" style={{ background: '#C4FF33', color: '#07080A' }}>
              Join Kinetic Lab
            </a>
            <a href="#s12-timer" className="mxd-btn" style={{ borderColor: 'rgba(255,255,255,0.28)', color: '#FFFFFF' }}>
              Test Live Interval Timer
            </a>
          </div>
        </div>
      </header>

      {/* Live HIIT Workout Timer with Circular SVG Progress Ring */}
      <section id="s12-timer" className="mxd-sec" style={{ background: '#0E1014', borderBlock: '1px solid rgba(196,255,51,0.14)' }}>
        <div className="mxd-wrap mxd-2col" style={{ alignItems: 'center' }}>
          <div>
            <span className="mxd-kicker" style={{ color: '#C4FF33' }}>INTERACTIVE TRAINING BLOCK</span>
            <h2 className="site12__display" style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)', marginTop: '0.35rem' }}>
              LIVE INTERVAL TIMER
            </h2>
            <p style={{ opacity: 0.78, marginTop: '0.75rem', lineHeight: 1.65 }}>{workout.focus}</p>
            <div className="mxd-pills" style={{ marginTop: '1.35rem' }}>
              {WORKOUTS.map((w) => (
                <button
                  key={w.name}
                  type="button"
                  className="mxd-pill"
                  style={workout.name === w.name ? { background: '#C4FF33', color: '#07080A', borderColor: '#C4FF33' } : undefined}
                  onClick={() => selectWorkout(w)}
                >
                  {w.name} ({w.secs}s)
                </button>
              ))}
            </div>
          </div>

          <div className="mxd-card" style={{ textAlign: 'center', borderColor: 'rgba(196,255,51,0.25)' }}>
            <div className="site12__ring">
              <svg width="240" height="240" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="120" cy="120" r={radius} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="10" />
                <circle
                  cx="120"
                  cy="120"
                  r={radius}
                  fill="none"
                  stroke="#C4FF33"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  style={{ transition: 'stroke-dashoffset 0.35s linear' }}
                />
              </svg>
              <div style={{ position: 'absolute', textAlign: 'center' }}>
                <small style={{ color: '#C4FF33', fontSize: '0.68rem', letterSpacing: '0.16em' }}>
                  {workout.name.toUpperCase()}
                </small>
                <div style={{ fontFamily: 'var(--f-anton)', fontSize: '3.6rem', lineHeight: 1 }}>
                  00:{String(secsLeft).padStart(2, '0')}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginTop: '1.4rem' }}>
              <button
                type="button"
                className="mxd-btn"
                style={{ background: '#C4FF33', color: '#07080A' }}
                onClick={() => setRunning((r) => !r)}
              >
                {running ? <Pause size={15} /> : <Play size={15} />}
                {running ? 'Pause' : 'Start Block'}
              </button>
              <button
                type="button"
                className="mxd-pill"
                onClick={() => {
                  setRunning(false)
                  setSecsLeft(workout.secs)
                }}
                aria-label="Reset timer"
              >
                <RotateCcw size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Coaches */}
      <section id="s12-coaches" className="mxd-sec">
        <div className="mxd-wrap">
          <span className="mxd-kicker" style={{ color: '#C4FF33' }}>ELITE COACHING ROSTER</span>
          <h2 className="site12__display" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)', marginTop: '0.35rem', marginBottom: '2rem' }}>
            PERFORMANCE COACHES
          </h2>
          <div className="mxd-3col">
            {TRAINERS.map((t) => (
              <article key={t.name} className="mxd-card">
                <span className="mxd-kicker" style={{ color: '#C4FF33', fontSize: '0.68rem' }}>{t.exp}</span>
                <h3 style={{ fontSize: '1.35rem', marginTop: '0.5rem' }}>{t.name}</h3>
                <p style={{ opacity: 0.74, marginTop: '0.3rem', fontSize: '0.92rem' }}>{t.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Plans in INR */}
      <section id="s12-plans" className="mxd-sec" style={{ background: '#0E1014' }}>
        <div className="mxd-wrap mxd-2col">
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
              <h2 className="site12__display" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)' }}>MEMBERSHIPS</h2>
              <button
                type="button"
                className="mxd-pill"
                style={{ background: '#C4FF33', color: '#07080A', borderColor: '#C4FF33' }}
                onClick={() => setAnnual((a) => !a)}
              >
                {annual ? 'Annual Plan (Save 20%)' : 'Monthly Flex'}
              </button>
            </div>

            <div className="mxd-2col" style={{ gap: '1rem' }}>
              <div className="mxd-card">
                <span className="mxd-kicker" style={{ opacity: 0.7 }}>ATHLETE FLOOR</span>
                <strong style={{ display: 'block', fontFamily: 'var(--f-anton)', fontSize: '2.5rem', color: '#C4FF33', marginTop: '0.4rem' }}>
                  {inr(annual ? 3999 : 4999)}<small style={{ fontSize: '0.9rem', fontFamily: 'var(--f-grotesk)' }}>/mo</small>
                </strong>
                <p style={{ opacity: 0.72, fontSize: '0.86rem', marginTop: '0.45rem' }}>Open strength floor + unlimited daily HIIT blocks</p>
              </div>
              <div className="mxd-card" style={{ borderColor: 'rgba(196,255,51,0.45)' }}>
                <span className="mxd-kicker" style={{ color: '#C4FF33' }}>PRO RECOVERY</span>
                <strong style={{ display: 'block', fontFamily: 'var(--f-anton)', fontSize: '2.5rem', color: '#C4FF33', marginTop: '0.4rem' }}>
                  {inr(annual ? 6499 : 7999)}<small style={{ fontSize: '0.9rem', fontFamily: 'var(--f-grotesk)' }}>/mo</small>
                </strong>
                <p style={{ opacity: 0.72, fontSize: '0.86rem', marginTop: '0.45rem' }}>1-on-1 coaching + cold plunge &amp; infrared sauna access</p>
              </div>
            </div>
          </div>

          <form
            className="mxd-card"
            onSubmit={(e) => {
              e.preventDefault()
              setJoined(true)
            }}
          >
            <h3 style={{ fontSize: '1.45rem', marginBottom: '1.25rem' }}>Activate 7-Day Trial Pass</h3>
            <label className="mxd-field">
              <span>Full Name</span>
              <input className="mxd-input" value={memberName} onChange={(e) => setMemberName(e.target.value)} placeholder="Your full name" required />
            </label>
            <label className="mxd-field">
              <span>Phone / Email</span>
              <input className="mxd-input" type="email" placeholder="you@example.com" required />
            </label>
            <button type="submit" className="mxd-btn mxd-btn--full" style={{ background: '#C4FF33', color: '#07080A' }}>
              Activate Demo Trial Pass
            </button>
            {joined && (
              <div className="mxd-toast">
                <CheckCircle2 size={18} color="#22C55E" />
                <span>7-Day Kinetic Lab trial pass activated for {memberName || 'Athlete'} (Demo).</span>
              </div>
            )}
          </form>
        </div>
      </section>

      <DemoStudioCredit brandName="Kinetic Lab" onNavigatePath={onNavigatePath} />
    </div>
  )
}
