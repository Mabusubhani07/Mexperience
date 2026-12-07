import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Activity, CheckCircle2, Dumbbell, Flame, Pause, Play, RotateCcw, Sparkles } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import CinematicMediaStage from './CinematicMediaStage'
import { EcgPulseIntro } from './UniqueIntros'

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`

const WORKOUTS = [
  { name: 'HIIT Sprint Block', secs: 45, focus: 'Explosive Treadmill & Sled Conditioning · VO2 Max' },
  { name: 'Barbell Power', secs: 60, focus: 'Compound Squat, Deadlift & Posterior Chain' },
  { name: 'Contrast Mobility', secs: 30, focus: 'Joint Range, Breathwork & Cold Plunge Prep' },
]

const CLASSES = [
  { id: 'c1', time: '06:30 AM', name: 'Metabolic Run Club', coach: 'Meera Menon', spots: 4 },
  { id: 'c2', time: '08:00 AM', name: 'Olympic Barbell Foundations', coach: 'Vikram Nair', spots: 6 },
  { id: 'c3', time: '05:30 PM', name: 'Kinetic Turf & Sled HIIT', coach: 'Meera Menon', spots: 3 },
  { id: 'c4', time: '07:15 PM', name: 'Cold Plunge & Breath Recovery', coach: 'Rohan Shetty', spots: 5 },
]

const CLUB_ZONES = [
  { id: 'run', name: 'Biometric Run Lab', metric: '18 Woodway Curve Bays', detail: 'Stride-force telemetry, VO2 max pacing screens, and live sprint coaching.' },
  { id: 'turf', name: 'Olympic Lifting & Turf', metric: '40m Sled Track · Eleiko', detail: 'Competition calibrated bumper plates, power racks, and explosive prowler lanes.' },
  { id: 'cold', name: '4°C Cold Plunge & Sauna', metric: 'Contrast Recovery Suite', detail: 'Dual cedar infrared saunas paired with chilled ozone-filtered recovery tubs.' },
  { id: 'physio', name: 'Sports Physio Clinic', metric: 'On-Site Mobility Doctors', detail: 'Percussion recovery, gait analysis, and return-to-sport strength protocols.' },
]

const TRAINERS = [
  { name: 'Vikram Nair', role: 'Strength & Conditioning Head', exp: '11 yrs · CSCS Certified', spec: 'Barbell Mechanics & Hypertrophy' },
  { name: 'Meera Menon', role: 'HIIT & Running Performance', exp: '8 yrs · National Track', spec: 'Sprint Mechanics & Endurance' },
  { name: 'Rohan Shetty', role: 'Mobility & Recovery Lead', exp: '9 yrs · Sports Physio', spec: 'Injury Prevention & Contrast Therapy' },
]

export default function Demo12Fitness({ onNavigatePath }) {
  const [workout, setWorkout] = useState(WORKOUTS[0])
  const [activeZone, setActiveZone] = useState(CLUB_ZONES[0])
  const [secsLeft, setSecsLeft] = useState(WORKOUTS[0].secs)
  const [running, setRunning] = useState(false)
  const [bookedClasses, setBookedClasses] = useState(['c1'])
  const [weightKg, setWeightKg] = useState(72)
  const [goal, setGoal] = useState('lean')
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

  const toggleClass = (id) => {
    setBookedClasses((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const dailyCals = Math.round(weightKg * (goal === 'cut' ? 27 : goal === 'gain' ? 36 : 31))
  const dailyProtein = Math.round(weightKg * (goal === 'gain' ? 2.1 : 1.8))

  const radius = 96
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference * (1 - secsLeft / workout.secs)

  return (
    <div className="mxd site12">
      <EcgPulseIntro />
      <DemoBackPill onNavigatePath={onNavigatePath} light />

      <nav className="mxd-nav mxd-nav--light">
        <div className="mxd-nav__brand">
          <Dumbbell size={18} color="#E11D48" />
          <span>KINETIC LAB · BENGALURU</span>
        </div>
        <div className="mxd-nav__links">
          <a href="#s12-video">Live Motion</a>
          <a href="#s12-timer">Interval Timer</a>
          <a href="#s12-schedule">Classes</a>
          <a href="#s12-plans">Memberships</a>
        </div>
        <a href="#s12-plans" className="mxd-btn" style={{ background: '#E11D48', color: '#FFFFFF' }}>
          Start 7-Day Trial
        </a>
      </nav>

      {/* Section 1: High-Energy Athletic Light Hero with REAL Looping Running Video */}
      <header id="s12-video" className="mxd-sec" style={{ paddingTop: '7.5rem', background: '#FFFFFF' }}>
        <div className="mxd-wrap mxd-2col" style={{ alignItems: 'center' }}>
          <div>
            <span className="mxd-kicker" style={{ color: '#E11D48' }}>
              <Sparkles size={13} /> INDIRANAGAR &amp; KORAMANGALA · ATHLETIC PERFORMANCE CLUB
            </span>
            <motion.h1
              className="site12__display"
              style={{ marginTop: '0.6rem', color: '#0F172A' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              TRAIN IN
              <br />
              <span style={{ color: '#E11D48' }}>REAL MOTION.</span>
            </motion.h1>
            <p style={{ marginTop: '1.1rem', maxWidth: '46ch', opacity: 0.76, lineHeight: 1.7 }}>
              Biometric treadmill bays, Olympic lifting platforms, and 4°C cold plunge recovery
              suites. Built for measurable speed, strength, and endurance — from {inr(3999)}/month.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '2rem' }}>
              <a href="#s12-plans" className="mxd-btn" style={{ background: '#E11D48', color: '#FFFFFF' }}>
                Claim 7-Day Pass
              </a>
              <a href="#s12-schedule" className="mxd-btn" style={{ borderColor: 'rgba(15,23,42,0.22)', color: '#0F172A' }}>
                Book Today&rsquo;s Class
              </a>
            </div>
          </div>

          {/* Photorealistic Studio Athlete Stage + Instant .mp4 Commercial Reel Loader */}
          <CinematicMediaStage
            videoSrc="/media/commercials/10-fitness.mp4"
            expectedFile="10-fitness.mp4"
            poster="/media/demos/fitness-athlete.jpg"
            alt="Kinetic Lab sprinter in dramatic studio gym lighting"
            badge="10-FITNESS.MP4 · ATHLETIC FILM SLOT"
            aspect="16/10"
            scrollScrub
          >
            <div style={{ position: 'absolute', bottom: '1rem', left: '1rem', right: '1rem', display: 'flex', justifyContent: 'space-between', gap: '0.6rem', padding: '0.75rem 1rem', borderRadius: '14px', background: 'rgba(15,23,42,0.8)', backdropFilter: 'blur(10px)', color: '#FFFFFF', fontSize: '0.76rem', fontWeight: 700, zIndex: 3 }}>
              <span><Activity size={13} color="#FB7185" style={{ display: 'inline', marginRight: 5 }} /> 168 BPM · ZONE 4</span>
              <span>PACE 3:52 /KM</span>
              <span style={{ color: '#4ADE80' }}>LIVE TELEMETRY</span>
            </div>
          </CinematicMediaStage>
        </div>
      </header>

      {/* Interactive 4-Zone Performance Club Explorer */}
      <section className="mxd-sec" style={{ background: '#F8FAFC', paddingBlock: '3.5rem' }}>
        <div className="mxd-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
            <div>
              <span className="mxd-kicker" style={{ color: '#E11D48' }}>18,000 SQ.FT ATHLETIC FACILITY</span>
              <h2 className="site12__display" style={{ fontSize: 'clamp(2rem, 4.2vw, 3.2rem)', marginTop: '0.3rem', color: '#0F172A' }}>
                FOUR PERFORMANCE ZONES
              </h2>
            </div>
            <div className="mxd-pills">
              {CLUB_ZONES.map((z) => (
                <button key={z.id} type="button" className="mxd-pill mxd-pill--light" style={activeZone.id === z.id ? { background: '#E11D48', color: '#FFFFFF', borderColor: '#E11D48' } : undefined} onClick={() => setActiveZone(z)}>
                  {z.name}
                </button>
              ))}
            </div>
          </div>
          <div className="mxd-card mxd-card--light" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div>
              <span className="mxd-kicker" style={{ color: '#E11D48' }}>{activeZone.metric}</span>
              <h3 style={{ fontSize: '1.65rem', marginTop: '0.3rem' }}>{activeZone.name}</h3>
              <p style={{ marginTop: '0.45rem', opacity: 0.76, maxWidth: '58ch', lineHeight: 1.65 }}>{activeZone.detail}</p>
            </div>
            <a href="#s12-plans" className="mxd-btn" style={{ background: '#0F172A', color: '#FFFFFF' }}>
              Tour This Zone Free
            </a>
          </div>
        </div>
      </section>

      {/* Moving Kinetic Ticker */}
      <div className="mxd-marquee" style={{ background: '#E11D48', color: '#FFFFFF' }}>
        <div className="mxd-marquee__track">
          <span>OLYMPIC BARBELL PLATFORMS</span>
          <span>●</span>
          <span>VO2 MAX TREADMILL BAYS</span>
          <span>●</span>
          <span>4°C COLD PLUNGE RECOVERY</span>
          <span>●</span>
          <span>SPORTS PHYSIOTHERAPY</span>
          <span>●</span>
          <span>OLYMPIC BARBELL PLATFORMS</span>
          <span>●</span>
          <span>VO2 MAX TREADMILL BAYS</span>
          <span>●</span>
          <span>4°C COLD PLUNGE RECOVERY</span>
        </div>
      </div>

      {/* Section 2: Live Circular HIIT Interval Timer + Strength Reel */}
      <section id="s12-timer" className="mxd-sec" style={{ background: '#F1F5F9' }}>
        <div className="mxd-wrap mxd-2col" style={{ alignItems: 'center' }}>
          <div>
            <span className="mxd-kicker" style={{ color: '#E11D48' }}>INTERACTIVE WORKOUT ENGINE</span>
            <h2 className="site12__display" style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)', marginTop: '0.35rem', color: '#0F172A' }}>
              LIVE INTERVAL TIMER
            </h2>
            <p style={{ opacity: 0.76, marginTop: '0.7rem', lineHeight: 1.65 }}>{workout.focus}</p>
            <div className="mxd-pills" style={{ marginTop: '1.25rem' }}>
              {WORKOUTS.map((w) => (
                <button
                  key={w.name}
                  type="button"
                  className="mxd-pill mxd-pill--light"
                  style={workout.name === w.name ? { background: '#0F172A', color: '#FFFFFF', borderColor: '#0F172A' } : undefined}
                  onClick={() => selectWorkout(w)}
                >
                  {w.name} ({w.secs}s)
                </button>
              ))}
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <CinematicMediaStage
                poster="/media/demos/fitness-athlete.jpg"
                alt="Strength conditioning training floor"
                badge="STRENGTH FLOOR REEL SLOT"
                aspect="16/8"
              />
            </div>
          </div>

          <div className="mxd-card mxd-card--light" style={{ textAlign: 'center', padding: '2.5rem' }}>
            <div className="site12__ring">
              <svg width="240" height="240" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="120" cy="120" r={radius} fill="none" stroke="#E2E8F0" strokeWidth="11" />
                <circle
                  cx="120"
                  cy="120"
                  r={radius}
                  fill="none"
                  stroke="#E11D48"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  style={{ transition: 'stroke-dashoffset 0.35s linear' }}
                />
              </svg>
              <div style={{ position: 'absolute', textAlign: 'center' }}>
                <small style={{ color: '#E11D48', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.16em' }}>
                  {workout.name.toUpperCase()}
                </small>
                <div style={{ fontFamily: 'var(--f-anton)', fontSize: '3.6rem', lineHeight: 1, color: '#0F172A' }}>
                  00:{String(secsLeft).padStart(2, '0')}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginTop: '1.5rem' }}>
              <button type="button" className="mxd-btn" style={{ background: '#E11D48', color: '#FFFFFF' }} onClick={() => setRunning((r) => !r)}>
                {running ? <Pause size={15} /> : <Play size={15} />}
                {running ? 'Pause' : 'Start Block'}
              </button>
              <button type="button" className="mxd-pill mxd-pill--light" onClick={() => { setRunning(false); setSecsLeft(workout.secs) }} aria-label="Reset timer">
                <RotateCcw size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Today's Live Class Schedule + Nutrition/Calorie Calculator */}
      <section id="s12-schedule" className="mxd-sec">
        <div className="mxd-wrap mxd-2col">
          <div>
            <span className="mxd-kicker" style={{ color: '#E11D48' }}>BENGALURU STUDIO TIMETABLE</span>
            <h2 className="site12__display" style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.4rem)', marginTop: '0.35rem', marginBottom: '1.5rem' }}>
              TODAY&rsquo;S SESSIONS
            </h2>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {CLASSES.map((c) => {
                const isBooked = bookedClasses.includes(c.id)
                return (
                  <div key={c.id} className="mxd-schedule-row">
                    <strong style={{ color: '#E11D48', fontSize: '0.88rem' }}>{c.time}</strong>
                    <div>
                      <strong style={{ display: 'block' }}>{c.name}</strong>
                      <small style={{ opacity: 0.65 }}>{c.coach}</small>
                    </div>
                    <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>{isBooked ? c.spots - 1 : c.spots} spots left</span>
                    <button
                      type="button"
                      className="mxd-btn"
                      style={{
                        padding: '0.52rem 0.95rem',
                        background: isBooked ? '#15803D' : '#0F172A',
                        color: '#FFFFFF',
                      }}
                      onClick={() => toggleClass(c.id)}
                    >
                      {isBooked ? 'Booked ✓' : 'Reserve'}
                    </button>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="mxd-card mxd-card--light">
            <span className="mxd-kicker" style={{ color: '#E11D48' }}>
              <Activity size={13} /> ATHLETE FUEL CALCULATOR
            </span>
            <h3 style={{ fontSize: '1.55rem', marginTop: '0.4rem' }}>Daily Macro Estimator</h3>

            <label className="mxd-field" style={{ marginTop: '1.25rem' }}>
              <span>Body Weight: {weightKg} kg</span>
              <input type="range" min="45" max="115" value={weightKg} onChange={(e) => setWeightKg(Number(e.target.value))} style={{ accentColor: '#E11D48' }} />
            </label>

            <div className="mxd-pills" style={{ marginBottom: '1.5rem' }}>
              {[
                ['cut', 'Fat Loss'],
                ['lean', 'Lean Performance'],
                ['gain', 'Muscle Gain'],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className="mxd-pill mxd-pill--light"
                  style={goal === id ? { background: '#E11D48', color: '#FFFFFF', borderColor: '#E11D48' } : undefined}
                  onClick={() => setGoal(id)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="mxd-2col" style={{ gap: '1rem' }}>
              <div style={{ padding: '1.2rem', borderRadius: '16px', background: '#FFF1F2', textAlign: 'center' }}>
                <Flame size={18} color="#E11D48" />
                <strong style={{ display: 'block', fontFamily: 'var(--f-anton)', fontSize: '2.2rem', color: '#0F172A' }}>{dailyCals}</strong>
                <small style={{ opacity: 0.7 }}>Target kcal / day</small>
              </div>
              <div style={{ padding: '1.2rem', borderRadius: '16px', background: '#F1F5F9', textAlign: 'center' }}>
                <Dumbbell size={18} color="#0F172A" />
                <strong style={{ display: 'block', fontFamily: 'var(--f-anton)', fontSize: '2.2rem', color: '#E11D48' }}>{dailyProtein}g</strong>
                <small style={{ opacity: 0.7 }}>Daily Protein Target</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Performance Coaches */}
      <section className="mxd-sec" style={{ background: '#0F172A', color: '#F8FAFC' }}>
        <div className="mxd-wrap">
          <span className="mxd-kicker" style={{ color: '#FB7185' }}>COACHING LEADERSHIP</span>
          <h2 className="site12__display" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)', marginTop: '0.35rem', marginBottom: '2rem' }}>
            MEET YOUR COACHES
          </h2>
          <div className="mxd-3col">
            {TRAINERS.map((t) => (
              <article key={t.name} className="mxd-card">
                <span className="mxd-kicker" style={{ color: '#FB7185', fontSize: '0.68rem' }}>{t.exp}</span>
                <h3 style={{ fontSize: '1.35rem', marginTop: '0.5rem' }}>{t.name}</h3>
                <p style={{ opacity: 0.78, marginTop: '0.3rem', fontSize: '0.92rem' }}>{t.role}</p>
                <small style={{ display: 'block', marginTop: '0.85rem', opacity: 0.6 }}>{t.spec}</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Membership Registration in INR */}
      <section id="s12-plans" className="mxd-sec">
        <div className="mxd-wrap mxd-2col">
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
              <h2 className="site12__display" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)' }}>MEMBERSHIPS</h2>
              <button type="button" className="mxd-pill mxd-pill--light" style={{ background: '#0F172A', color: '#FFFFFF' }} onClick={() => setAnnual((a) => !a)}>
                {annual ? 'Annual (Save 20%)' : 'Monthly Flex'}
              </button>
            </div>
            <div className="mxd-2col" style={{ gap: '1rem' }}>
              <div className="mxd-card mxd-card--light">
                <span className="mxd-kicker" style={{ opacity: 0.65 }}>ATHLETE FLOOR</span>
                <strong style={{ display: 'block', fontFamily: 'var(--f-anton)', fontSize: '2.5rem', color: '#0F172A', marginTop: '0.4rem' }}>
                  {inr(annual ? 3999 : 4999)}<small style={{ fontSize: '0.9rem', fontFamily: 'var(--f-grotesk)' }}>/mo</small>
                </strong>
                <p style={{ opacity: 0.72, fontSize: '0.86rem', marginTop: '0.45rem' }}>Open strength floor + unlimited daily HIIT sessions</p>
              </div>
              <div className="mxd-card mxd-card--light" style={{ borderColor: '#E11D48' }}>
                <span className="mxd-kicker" style={{ color: '#E11D48' }}>PRO RECOVERY</span>
                <strong style={{ display: 'block', fontFamily: 'var(--f-anton)', fontSize: '2.5rem', color: '#E11D48', marginTop: '0.4rem' }}>
                  {inr(annual ? 6499 : 7999)}<small style={{ fontSize: '0.9rem', fontFamily: 'var(--f-grotesk)' }}>/mo</small>
                </strong>
                <p style={{ opacity: 0.72, fontSize: '0.86rem', marginTop: '0.45rem' }}>1-on-1 coaching + cold plunge &amp; infrared sauna access</p>
              </div>
            </div>
          </div>

          <form className="mxd-card mxd-card--light" onSubmit={(e) => { e.preventDefault(); setJoined(true) }}>
            <h3 style={{ fontSize: '1.45rem', marginBottom: '1.25rem' }}>Activate 7-Day Trial Pass</h3>
            <label className="mxd-field">
              <span>Full Name</span>
              <input className="mxd-input mxd-input--light" value={memberName} onChange={(e) => setMemberName(e.target.value)} placeholder="Your full name" required />
            </label>
            <label className="mxd-field">
              <span>Email Address</span>
              <input className="mxd-input mxd-input--light" type="email" placeholder="you@example.com" required />
            </label>
            <button type="submit" className="mxd-btn mxd-btn--full" style={{ background: '#E11D48', color: '#FFFFFF' }}>
              Activate Demo Trial Pass
            </button>
            {joined && (
              <div className="mxd-toast">
                <CheckCircle2 size={18} color="#15803D" />
                <span>7-Day Kinetic Lab trial pass activated for {memberName || 'Athlete'} (Demo).</span>
              </div>
            )}
          </form>
        </div>
      </section>

      <DemoStudioCredit brandName="Kinetic Lab" onNavigatePath={onNavigatePath} light />
    </div>
  )
}
