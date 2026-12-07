import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Clock } from 'lucide-react'
import ExperienceShell from '../components/ExperienceShell'
import StudioBrandMark from '../components/StudioBrandMark'
import WorldFooterSuite from '../components/WorldFooterSuite'
import { getWorldBySlug } from '../samplesData'

const ERAS = [
  {
    id: 'past',
    year: '1995',
    era: 'THE PAST · EVOLUTION OF THE WEB',
    bg: 'linear-gradient(160deg, #1b1814 0%, #2a241c 100%)',
    accent: '#D8B37C',
    service: 'Foundational Architecture & Clarity',
    philosophy:
      'Early websites proved that clean structure, fast text, and semantic clarity matter most. M Experience Studio honours those rock-solid fundamentals inside every modern build.',
    features: ['Semantic HTML & Accessibility', 'Ultra-Fast Core Delivery', 'Timeless Grid Discipline'],
  },
  {
    id: 'present',
    year: '2026',
    era: 'THE PRESENT · MODERN CREATIVE WEB',
    bg: 'linear-gradient(160deg, #151220 0%, #2a203c 100%)',
    accent: '#E6B672',
    service: 'Creative Frontend & Motion Craft',
    philosophy:
      'Today, brands compete on feeling. M Experience Studio combines React, TypeScript, GSAP, and Framer Motion to build responsive editorial websites that captivate on every device.',
    features: ['React & TypeScript Engineering', 'GSAP Scroll Choreography', 'Bespoke Editorial Systems'],
  },
  {
    id: 'future',
    year: '2035',
    era: 'THE FUTURE · SPATIAL 3D EXPERIENCES',
    bg: 'linear-gradient(160deg, #0b1324 0%, #1d1538 100%)',
    accent: '#7AE2FF',
    service: 'Immersive 3D & Interactive Worlds',
    philosophy:
      'Tomorrow’s flagship sites are living spatial environments. We already build real-time Three.js scenes, custom GLSL shaders, and sensory digital storytelling today.',
    features: ['Three.js & WebGL Worlds', 'Custom GLSL Shaders', 'Sensory Interactive Brand Stages'],
  },
]

export default function World09TimeMachine({ onNavigatePath }) {
  const world = getWorldBySlug('time-machine')
  const [eraIdx, setEraIdx] = useState(1)
  const era = ERAS[eraIdx]

  return (
    <ExperienceShell experience={world} onNavigatePath={onNavigatePath}>
      <div className="mxs-w09" style={{ background: era.bg }}>
        <section id="world-services" className="mxs-w09__hero">
          <div className="mxs-container">
            <StudioBrandMark accent={era.accent} subtitle="The Time Machine" />
            <span className="mxs-w09__kicker" style={{ color: era.accent }}>
              <Clock size={14} /> TEMPORAL STUDIO CHRONOMETER · WORLD 09
            </span>
            <h1 className="mxs-w09__title">
              We Don&apos;t Follow The Future.
              <br />
              <span className="mxs-serif-italic" style={{ color: era.accent }}>
                We Create It.
              </span>
            </h1>

            {/* Interactive Era Dial */}
            <div className="mxs-w09__dial" role="tablist" aria-label="Select timeline era">
              {ERAS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={eraIdx === idx}
                  className={`mxs-w09__era-btn ${eraIdx === idx ? 'is-active' : ''}`}
                  style={{ '--era-acc': item.accent }}
                  onClick={() => setEraIdx(idx)}
                >
                  <strong>{item.year}</strong>
                  <span>{item.id.toUpperCase()}</span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={era.id}
                className="mxs-w09__stage"
                style={{ borderColor: `${era.accent}55` }}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.42 }}
              >
                <div className="mxs-w09__year-bg" aria-hidden="true">
                  {era.year}
                </div>
                <span style={{ color: era.accent, fontSize: '0.74rem', letterSpacing: '0.24em' }}>
                  {era.era}
                </span>
                <h2>{era.service}</h2>
                <p>{era.philosophy}</p>
                <div className="mxs-suite__chips" style={{ marginTop: '1.25rem' }}>
                  {era.features.map((f) => (
                    <span key={f} className="mxs-suite__chip">
                      {f}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        <WorldFooterSuite
          worldTitle="The Time Machine"
          accent={era.accent}
          approachKicker="EVOLUTIONARY CRAFT"
          approachTitle="How M Experience Studio Future-Proofs Every Build"
          approachSteps={[
            {
              title: 'Lessons from Craft',
              desc: 'Speed, clarity, and typography rooted in decades of great editorial design.',
            },
            {
              title: 'Present-Day Mastery',
              desc: 'Modern React, Tailwind, GSAP, and Framer Motion tuned for today’s audiences.',
            },
            {
              title: 'Tomorrow’s Edge',
              desc: '3D WebGL, shaders, and interactive storytelling that keep your brand ahead.',
            },
          ]}
          contactHeading="Step Into Tomorrow with M Experience Studio"
          onNavigatePath={onNavigatePath}
        />
      </div>
    </ExperienceShell>
  )
}
