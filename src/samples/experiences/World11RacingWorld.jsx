import { useEffect, useState } from 'react'
import { Flag, Gauge, Wrench } from 'lucide-react'
import ExperienceShell from '../components/ExperienceShell'
import StudioBrandMark from '../components/StudioBrandMark'
import WorldFooterSuite from '../components/WorldFooterSuite'
import { getWorldBySlug } from '../samplesData'

const PIT_STOPS = [
  {
    id: 'pit-1',
    lap: 'PIT STOP 01 · AERO & DESIGN',
    time: '1.8s',
    service: 'Interactive UX & Visual Direction',
    desc: 'Wind-tunnel-clean editorial design, sharp contrast, and bold typography sculpted for instant comprehension.',
  },
  {
    id: 'pit-2',
    lap: 'PIT STOP 02 · POWERTRAIN BUILD',
    time: '2.1s',
    service: 'Creative Frontend & 3D Engineering',
    desc: 'High-revving React, TypeScript, Three.js, and GSAP architecture engineered for precision handling.',
  },
  {
    id: 'pit-3',
    lap: 'PIT STOP 03 · TELEMETRY TUNING',
    time: '1.4s',
    service: 'Performance & Responsive Optimization',
    desc: 'Code-splitting, WebP media compression, and silky 60 FPS motion across desktop and mobile circuits.',
  },
]

export default function World11RacingWorld({ onNavigatePath }) {
  const world = getWorldBySlug('racing-world')
  const [lights, setLights] = useState(1)
  const [activePit, setActivePit] = useState(PIT_STOPS[0])

  // F1 Starting Lights Countdown Sequence
  useEffect(() => {
    const timers = [
      window.setTimeout(() => setLights(2), 350),
      window.setTimeout(() => setLights(3), 700),
      window.setTimeout(() => setLights(4), 1050),
      window.setTimeout(() => setLights(5), 1400),
      window.setTimeout(() => setLights(6), 1950), // 6 = Lights Out / Green Go!
    ]
    return () => timers.forEach((id) => window.clearTimeout(id))
  }, [])

  const isRacing = lights === 6

  return (
    <ExperienceShell experience={world} onNavigatePath={onNavigatePath}>
      <div className="mxs-w11">
        <section className="mxs-w11__hero">
          <div className="mxs-container">
            <StudioBrandMark accent={world.accent} subtitle="Racing World · Telemetry" />

            {/* Starting Gantry Lights */}
            <div className="mxs-w11__gantry" aria-label="Race start lights">
              {[1, 2, 3, 4, 5].map((n) => (
                <span
                  key={n}
                  className={`mxs-w11__light ${
                    isRacing ? 'is-go' : lights >= n ? 'is-red' : ''
                  }`}
                />
              ))}
              <span className="mxs-w11__gantry-status">
                {isRacing ? 'LIGHTS OUT · FULL SPEED' : 'PREPARING LAUNCH...'}
              </span>
            </div>

            <h1 className="mxs-w11__title">
              We Engineer Digital Experiences{' '}
              <span style={{ color: '#F03E2F' }}>At Full Speed.</span>
            </h1>
            <p className="mxs-w11__lead">
              Slow templates lose the race on lap one. <strong>M Experience Studio</strong> builds
              aerodynamic, high-velocity websites engineered for speed, precision, and visual
              dominance.
            </p>

            {/* Animated Circuit Track with Entering Race Car */}
            <div className={`mxs-w11__track-bar ${isRacing ? 'is-racing' : ''}`}>
              <div className="mxs-w11__car" aria-hidden="true">
                <Gauge size={18} />
                <span>M-EXP // V12</span>
              </div>
              <div className="mxs-w11__finish-line">
                <Flag size={15} />
                <span>LAUNCH</span>
              </div>
            </div>

            {/* Studio Performance Telemetry Stats */}
            <div className="mxs-w11__stats">
              <div>
                <span>FRAME TARGET</span>
                <strong>60 FPS</strong>
              </div>
              <div>
                <span>BUNDLE STRATEGY</span>
                <strong>Lazy Split</strong>
              </div>
              <div>
                <span>ARCHITECTURE</span>
                <strong>React + WebGL</strong>
              </div>
              <div>
                <span>RESPONSIVENESS</span>
                <strong>All Screens</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Pit Stop Journey */}
        <section id="world-services" className="mxs-w11__pits">
          <div className="mxs-container">
            <span className="mxs-w11__kicker">
              <Wrench size={14} /> DEVELOPMENT CIRCUIT · PIT STOP BREAKDOWN
            </span>
            <div className="mxs-w11__pit-grid">
              <div className="mxs-w11__pit-list">
                {PIT_STOPS.map((pit) => (
                  <button
                    key={pit.id}
                    type="button"
                    className={`mxs-w11__pit-btn ${activePit.id === pit.id ? 'is-active' : ''}`}
                    onClick={() => setActivePit(pit)}
                  >
                    <span>{pit.lap}</span>
                    <strong>{pit.service}</strong>
                  </button>
                ))}
              </div>

              <div className="mxs-w11__pit-panel">
                <span className="mxs-w11__kicker">
                  {activePit.lap} · STOP TIME {activePit.time}
                </span>
                <h2>{activePit.service}</h2>
                <p>{activePit.desc}</p>
              </div>
            </div>
          </div>
        </section>

        <WorldFooterSuite
          worldTitle="Racing World"
          accent={world.accent}
          approachKicker="CHECKERED FLAG METHODOLOGY"
          approachTitle="How M Experience Studio Wins Every Sprint"
          approachSteps={[
            {
              title: 'Qualifying Strategy',
              desc: 'Sharp brand discovery and rapid wireframing to lock pole position early.',
            },
            {
              title: 'Full-Throttle Build',
              desc: 'Modular frontend engineering, 3D showcases, and responsive precision.',
            },
            {
              title: 'Checkered Finish',
              desc: 'Tested, tuned, and deployed cleanly so your launch crosses the line first.',
            },
          ]}
          contactHeading="Cross The Finish Line with M Experience Studio"
          onNavigatePath={onNavigatePath}
        />
      </div>
    </ExperienceShell>
  )
}
