import { useState } from 'react'
import { Cpu, Zap } from 'lucide-react'
import ExperienceShell from '../components/ExperienceShell'
import StudioBrandMark from '../components/StudioBrandMark'
import WorldFooterSuite from '../components/WorldFooterSuite'
import { getWorldBySlug } from '../samplesData'

const TOWERS = [
  {
    id: 't1',
    code: 'SECTOR // 01',
    tower: 'SYNTAX SPIRE',
    height: '86%',
    color: '#00F0FF',
    service: 'Creative Frontend Engineering',
    desc: 'High-speed React, TypeScript, and modern component systems built to dominate next-gen web benchmarks.',
  },
  {
    id: 't2',
    code: 'SECTOR // 02',
    tower: 'HOLOGRAM TOWER',
    height: '100%',
    color: '#FF2A85',
    service: '3D Web Experiences',
    desc: 'Three.js, WebGL, and real-time GLSL shaders projecting interactive spatial products straight into browsers.',
  },
  {
    id: 't3',
    code: 'SECTOR // 03',
    tower: 'KINETIC NEXUS',
    height: '74%',
    color: '#A855F7',
    service: 'Motion Design & Animation',
    desc: 'Razor-sharp GSAP scroll choreography and Framer Motion micro-interactions running at silky 60 FPS.',
  },
  {
    id: 't4',
    code: 'SECTOR // 04',
    tower: 'STORY CORE',
    height: '92%',
    color: '#FFD166',
    service: 'Immersive Digital Storytelling',
    desc: 'Futuristic brand narratives uniting copywriting, experimental UI, and responsive art direction.',
  },
]

export default function World05NeonCity2099({ onNavigatePath }) {
  const world = getWorldBySlug('neon-city-2099')
  const [activeTower, setActiveTower] = useState(TOWERS[1])

  return (
    <ExperienceShell experience={world} onNavigatePath={onNavigatePath}>
      <div className="mxs-w05">
        <div className="mxs-w05__scanlines" aria-hidden="true" />

        <section className="mxs-w05__hero">
          <div className="mxs-container">
            <StudioBrandMark accent="#00F0FF" subtitle="Neon City 2099" />
            <span className="mxs-w05__kicker">
              <Zap size={13} /> SYSTEM ONLINE · CYBERNETIC STUDIO HUB · WORLD 05
            </span>
            <h1 className="mxs-w05__title">The Future Of The Web Starts Here.</h1>
            <p className="mxs-w05__lead">
              Welcome to the 2099 skyline of <strong>M Experience Studio</strong>. Select any neon
              skyscraper below to inspect our holographic digital capabilities.
            </p>
          </div>
        </section>

        {/* Interactive Cyberpunk Skyscraper Skyline */}
        <section id="world-services" className="mxs-w05__skyline-sec">
          <div className="mxs-container mxs-w05__grid">
            <div className="mxs-w05__skyline" role="tablist" aria-label="Interactive neon city towers">
              {TOWERS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTower.id === t.id}
                  className={`mxs-w05__tower ${activeTower.id === t.id ? 'is-active' : ''}`}
                  style={{ '--tower-h': t.height, '--tower-col': t.color }}
                  onClick={() => setActiveTower(t)}
                >
                  <span className="mxs-w05__tower-antenna" />
                  <span className="mxs-w05__tower-body">
                    <small>{t.code}</small>
                    <strong>{t.tower}</strong>
                  </span>
                </button>
              ))}
            </div>

            <div className="mxs-w05__holo" style={{ borderColor: `${activeTower.color}77` }}>
              <div className="mxs-w05__holo-top" style={{ color: activeTower.color }}>
                <Cpu size={16} />
                <span>HOLOGRAPHIC TERMINAL · {activeTower.tower}</span>
              </div>
              <h2>{activeTower.service}</h2>
              <p>{activeTower.desc}</p>
              <div className="mxs-w05__holo-meta">
                <span>STATUS: ACTIVE</span>
                <span>LATENCY: &lt;16MS</span>
                <span>STUDIO: M EXPERIENCE</span>
              </div>
            </div>
          </div>
        </section>

        <WorldFooterSuite
          worldTitle="Neon City 2099"
          accent="#00F0FF"
          approachKicker="PROTOCOL // STUDIO WORKFLOW"
          approachTitle="How M Experience Studio Engineers Tomorrow's Web"
          approachSteps={[
            {
              title: 'Signal Architecture',
              desc: 'Clear UX structure and bold visual identity engineered to cut through digital noise.',
            },
            {
              title: 'High-Voltage Frontend',
              desc: 'Next-gen React, WebGL shaders, and fluid animations tuned for every device.',
            },
            {
              title: 'Zero-Friction Launch',
              desc: 'Optimized bundles, responsive precision, and reliable cloud deployment.',
            },
          ]}
          contactHeading="Transmit Your Next Vision to M Experience Studio"
          onNavigatePath={onNavigatePath}
        />
      </div>
    </ExperienceShell>
  )
}
