import { useEffect, useState } from 'react'
import { CheckCircle2, Dumbbell, Pause, Play, RotateCcw } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import { LiquidWaveHeading, Pinned3DScrollStage } from './MotionPrimitives'

const KINETIC_CHAPTERS = [
  {
    id: 'fit-1',
    badge: 'METABOLIC LAB',
    outlineTitle: 'NO EXCUSES.',
    solidTitle: 'PURE POWER.',
    copy: '45-minute threshold blocks combining sled pushes, barbell complexes, and real-time heart-rate telemetry.',
    image: '/media/india-kolkata-rain.webp',
    cta: 'Try Interval Timer ↓',
  },
  {
    id: 'fit-2',
    badge: 'CONTRAST RECOVERY',
    outlineTitle: 'TRAIN HARD.',
    solidTitle: 'RECOVER DEEP.',
    copy: '4°C cold plunge pools, cedar infrared saunas, and sports mobility coaches under one industrial roof.',
    image: '/media/india-darjeeling-mist.webp',
    cta: 'View Plans ↓',
  },
]

const WORKOUTS = [
  { name: 'HIIT Sprint Block', secs: 45, focus: 'Explosive Conditioning & VO2 Max' },
  { name: 'Barbell Strength', secs: 60, focus: 'Compound Power & Core Stability' },
  { name: 'Athletic Mobility', secs: 30, focus: 'Joint Range & Active Recovery' },
]

const TRAINERS = [
  { name: 'Vikram Nair', role: 'Strength & Conditioning Lead', exp: '11 yrs · CSCS' },
  { name: 'Meera Menon', role: 'HIIT & Metabolic Performance', exp: '8 yrs · Athletics' },
  { name: 'Rohan Shetty', role: 'Mobility & Recovery Coach', exp: '9 yrs · Rehab' },
]

export default function Demo12Fitness({ onNavigatePath }) {
  const [workout, setWorkout] = useState(WORKOUTS[0])
  const [secsLeft, setSecsLeft] = useState(WORKOUTS[0].secs)
  const [running, setRunning] = useState(false)
  const [annual, setAnnual] = useState(true)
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

  return (
    <div className="mxdemo mxdemo-12">
      <DemoBackPill onNavigatePath={onNavigatePath} />
      <nav className="mxdemo-nav">
        <div className="mxdemo-logo">
          <Dumbbell size={18} color="#C4FF33" />
          <span>KINETIC LAB</span>
        </div>
        <div className="mxdemo-nav__links">
          <a href="#d12-timer">Workout Timer</a>
          <a href="#d12-trainers">Coaches</a>
          <a href="#d12-plans">Membership</a>
        </div>
      </nav>

      {/* Dramatic Strobe Silhouette Hero */}
      <section className="mxdemo-12__hero">
        <div className="mxs-container">
          <span className="mxdemo-kicker" style={{ color: '#C4FF33' }}>
            PERFORMANCE CLUB · STRENGTH · CONDITIONING · RECOVERY
          </span>
          <h1 className="mxdemo-12__title">
            BUILT FOR
            <br />
            <span>RELENTLESS MOTION.</span>
          </h1>
          <p style={{ maxWidth: '48ch', opacity: 0.78, marginTop: '1rem' }}>
            Elite athletic programming, biometric conditioning zones, and small-group strength labs
            designed to push past limits.
          </p>
          <a href="#d12-plans" className="mxdemo-btn" style={{ marginTop: '1.5rem', background: '#C4FF33', color: '#0C0E10' }}>
            Join Kinetic Lab
          </a>
        </div>
      </section>

      {/* Scroll-Scrubbed 3D Kinetic Torus + Brutalist Outline/Solid Typography */}
      <Pinned3DScrollStage
        shape="kettle"
        color="#272A30"
        accent="#C4FF33"
        bg="#070809"
        textColor="#FFFFFF"
        chapters={KINETIC_CHAPTERS}
        onChapterCta={() => {
          const el = document.getElementById('d12-timer')
          if (el) el.scrollIntoView({ behavior: 'smooth' })
        }}
      />

      {/* High-Voltage Volt Lime Liquid Wave Banner */}
      <section className="mxdemo-flare-band" style={{ background: '#C4FF33', color: '#070809' }}>
        <span className="mxdemo-eyebrow" style={{ color: '#070809' }}>
          PEAK OUTPUT PROTOCOL
        </span>
        <div style={{ marginTop: '0.4rem' }}>
          <LiquidWaveHeading text="UNSTOPPABLE" accent="#070809" scale={18} />
        </div>
        <p>Test our live athletic interval timer below or book a complimentary performance assessment.</p>
      </section>

      {/* Interactive Live Workout Interval Timer */}
      <section id="d12-timer" className="mxdemo-sec mxdemo-sec--alt">
        <div className="mxs-container mxdemo-2col">
          <div>
            <span className="mxdemo-kicker" style={{ color: '#C4FF33' }}>INTERACTIVE TRAINING DEMO</span>
            <h2>Live Interval Workout Timer</h2>
            <div className="mxdemo-pills" style={{ marginTop: '1.2rem' }}>
              {WORKOUTS.map((w) => (
                <button
                  key={w.name}
                  type="button"
                  className={`mxdemo-pill ${workout.name === w.name ? 'is-active' : ''}`}
                  onClick={() => selectWorkout(w)}
                >
                  {w.name}
                </button>
              ))}
            </div>
            <p style={{ opacity: 0.76, marginTop: '1rem' }}>{workout.focus}</p>
          </div>

          <div className="mxdemo-panel" style={{ textAlign: 'center' }}>
            <span style={{ color: '#C4FF33', fontSize: '0.72rem', letterSpacing: '0.2em' }}>
              {workout.name.toUpperCase()}
            </span>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '4.5rem', fontWeight: 700, lineHeight: 1.1 }}>
              00:{String(secsLeft).padStart(2, '0')}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginTop: '1rem' }}>
              <button
                type="button"
                className="mxdemo-btn"
                style={{ background: '#C4FF33', color: '#0C0E10' }}
                onClick={() => setRunning((r) => !r)}
              >
                {running ? <Pause size={15} /> : <Play size={15} />}
                <span>{running ? 'Pause' : 'Start Interval'}</span>
              </button>
              <button
                type="button"
                className="mxdemo-pill"
                onClick={() => {
                  setRunning(false)
                  setSecsLeft(workout.secs)
                }}
              >
                <RotateCcw size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trainers + Membership Registration */}
      <section id="d12-trainers" className="mxdemo-sec">
        <div className="mxs-container">
          <h2>Performance Coaches</h2>
          <div className="mxdemo-grid-3" style={{ marginTop: '1.25rem' }}>
            {TRAINERS.map((t) => (
              <article key={t.name} className="mxdemo-panel">
                <span style={{ color: '#C4FF33', fontSize: '0.7rem', letterSpacing: '0.16em' }}>
                  {t.exp}
                </span>
                <h3 style={{ marginTop: '0.35rem' }}>{t.name}</h3>
                <p style={{ opacity: 0.74, fontSize: '0.9rem' }}>{t.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="d12-plans" className="mxdemo-sec mxdemo-sec--alt">
        <div className="mxs-container mxdemo-2col">
          <div>
            <div className="mxdemo-head-row">
              <h2>Membership Plans</h2>
              <button
                type="button"
                className="mxdemo-pill is-active"
                onClick={() => setAnnual((a) => !a)}
              >
                {annual ? 'Annual (Save 20%)' : 'Monthly Flex'}
              </button>
            </div>
            <div className="mxdemo-grid-2" style={{ marginTop: '1.25rem' }}>
              <div className="mxdemo-panel">
                <span>ATHLETE ACCESS</span>
                <strong style={{ display: 'block', fontSize: '2rem', color: '#C4FF33' }}>
                  ₹{annual ? '3,600' : '4,500'}/mo
                </strong>
                <small style={{ opacity: 0.7 }}>Open floor + unlimited group HIIT</small>
              </div>
              <div className="mxdemo-panel">
                <span>PRO PERFORMANCE</span>
                <strong style={{ display: 'block', fontSize: '2rem', color: '#C4FF33' }}>
                  ₹{annual ? '6,400' : '8,000'}/mo
                </strong>
                <small style={{ opacity: 0.7 }}>1-on-1 coaching + cold plunge recovery</small>
              </div>
            </div>
          </div>

          <form
            className="mxdemo-panel"
            onSubmit={(e) => {
              e.preventDefault()
              setJoined(true)
            }}
          >
            <h3>Register Membership Trial</h3>
            <input className="mxdemo-input" placeholder="Member Full Name" required />
            <input className="mxdemo-input" type="email" placeholder="Email Address" required />
            <button type="submit" className="mxdemo-btn" style={{ width: '100%', background: '#C4FF33', color: '#0C0E10', justifyContent: 'center' }}>
              Activate Demo Trial Pass
            </button>
            {joined ? (
              <div className="mxdemo-toast">
                <CheckCircle2 size={15} />
                <span>7-Day Kinetic Lab trial pass activated!</span>
              </div>
            ) : null}
          </form>
        </div>
      </section>

      <DemoStudioCredit brandName="Kinetic Lab" onNavigatePath={onNavigatePath} />
    </div>
  )
}
