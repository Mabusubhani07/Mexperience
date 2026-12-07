import { useEffect, useState } from 'react'
import { Flower2, Sprout } from 'lucide-react'
import ExperienceShell from '../components/ExperienceShell'
import StudioBrandMark from '../components/StudioBrandMark'
import WorldFooterSuite from '../components/WorldFooterSuite'
import { getWorldBySlug } from '../samplesData'

const BLOOMS = [
  {
    id: 'root',
    stage: 'BLOOM 01 · DEEP ROOTS',
    service: 'Premium Website Development',
    petalColor: '#2D5239',
    desc: 'Strong, sustainable code foundations that nurture speed, accessibility, and effortless growth.',
  },
  {
    id: 'stem',
    stage: 'BLOOM 02 · LIVING STEMS',
    service: 'Interactive Web Experiences',
    petalColor: '#4E7A56',
    desc: 'Natural, responsive interactions that bend and flow gracefully around every visitor’s curiosity.',
  },
  {
    id: 'canopy',
    stage: 'BLOOM 03 · SUNLIT CANOPY',
    service: '3D Web Experiences',
    petalColor: '#C97B4B',
    desc: 'Organic Three.js environments and living light studies bringing dimension to your brand story.',
  },
  {
    id: 'blossom',
    stage: 'BLOOM 04 · FULL BLOSSOM',
    service: 'Motion Design & Storytelling',
    petalColor: '#A8553A',
    desc: 'Unfolding transitions, editorial voice, and gentle animations that make ideas linger in memory.',
  },
]

export default function World06BotanicalWorld({ onNavigatePath }) {
  const world = getWorldBySlug('botanical-world')
  const [growth, setGrowth] = useState(45)
  const [activeBloom, setActiveBloom] = useState(BLOOMS[0])

  // Naturally grow the tree as the user scrolls
  useEffect(() => {
    const onScroll = () => {
      const pct = Math.min(100, Math.max(30, 30 + (window.scrollY / 520) * 70))
      setGrowth(Math.round(pct))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <ExperienceShell experience={world} onNavigatePath={onNavigatePath} light>
      <div className="mxs-w06">
        <section className="mxs-w06__hero">
          <div className="mxs-container mxs-w06__hero-grid">
            <div>
              <StudioBrandMark accent={world.accent} subtitle="The Botanical World" />
              <span className="mxs-w06__kicker">
                <Sprout size={14} /> LIVING DIGITAL ECOSYSTEM · WORLD 06
              </span>
              <h1 className="mxs-w06__title">
                We Make Digital
                <br />
                <span className="mxs-serif-italic">Ideas Grow.</span>
              </h1>
              <p className="mxs-w06__lead">
                Every flagship website at <strong>M Experience Studio</strong> starts as a single
                seed of thought. Scroll or adjust the sunlight slider to watch the tree mature and
                click each blooming flower to discover our services.
              </p>

              <label className="mxs-w06__slider">
                <span>Botanical Growth Stage ({growth}%)</span>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={growth}
                  onChange={(e) => setGrowth(Number(e.target.value))}
                />
              </label>
            </div>

            {/* Living SVG Tree Growing Dynamically */}
            <div className="mxs-w06__tree-box" aria-hidden="true">
              <svg viewBox="0 0 320 340" className="mxs-w06__svg">
                <ellipse cx="160" cy="312" rx="95" ry="12" fill="rgba(45,82,57,0.16)" />
                {/* Trunk */}
                <path
                  d={`M160 310 Q158 ${310 - growth * 1.1} 160 ${310 - growth * 2.0}`}
                  stroke="#3E5C45"
                  strokeWidth="8"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Branches */}
                {growth > 40 ? (
                  <>
                    <path
                      d={`M160 ${310 - growth * 1.25} Q120 ${290 - growth * 1.45} 92 ${268 - growth * 1.4}`}
                      stroke="#3E5C45"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path
                      d={`M160 ${310 - growth * 1.45} Q205 ${285 - growth * 1.55} 232 ${260 - growth * 1.4}`}
                      stroke="#3E5C45"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </>
                ) : null}
                {/* Leaves & Blossoms */}
                <circle
                  cx="160"
                  cy={310 - growth * 2.05}
                  r={14 + growth * 0.28}
                  fill="rgba(45, 82, 57, 0.24)"
                />
                {growth > 55 ? (
                  <>
                    <circle cx="92" cy={268 - growth * 1.4} r={10 + (growth - 55) * 0.35} fill="rgba(201,123,75,0.45)" />
                    <circle cx="232" cy={260 - growth * 1.4} r={10 + (growth - 55) * 0.35} fill="rgba(78,122,86,0.42)" />
                    <circle cx="160" cy={310 - growth * 2.15} r={8 + (growth - 55) * 0.25} fill="#C97B4B" />
                  </>
                ) : null}
              </svg>
            </div>
          </div>
        </section>

        {/* Blooming Botanical Service Flowers */}
        <section id="world-services" className="mxs-w06__blooms">
          <div className="mxs-container">
            <span className="mxs-w06__kicker">
              <Flower2 size={14} /> CLICK A BLOOMING FLOWER TO EXPLORE OUR SERVICES
            </span>
            <div className="mxs-w06__bloom-grid">
              {BLOOMS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  className={`mxs-w06__bloom-card ${activeBloom.id === b.id ? 'is-blooming' : ''}`}
                  onClick={() => setActiveBloom(b)}
                >
                  <span className="mxs-w06__petal-orb" style={{ background: b.petalColor }} />
                  <small>{b.stage}</small>
                  <h3>{b.service}</h3>
                  <p>{b.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </section>

        <WorldFooterSuite
          worldTitle="The Botanical World"
          accent={world.accent}
          light
          approachKicker="ORGANIC CULTIVATION"
          approachTitle="How M Experience Studio Nurtures Every Project"
          approachSteps={[
            {
              title: 'Planting the Concept',
              desc: 'We listen deeply to understand your brand soil, audience climate, and goals.',
            },
            {
              title: 'Organic Design & Code',
              desc: 'Typography, motion, and responsive engineering grown cleanly from first principles.',
            },
            {
              title: 'Perennial Performance',
              desc: 'Lightweight, resilient web builds that flourish cleanly across every season.',
            },
          ]}
          contactHeading="Plant Your Next Digital Idea with M Experience Studio"
          onNavigatePath={onNavigatePath}
        />
      </div>
    </ExperienceShell>
  )
}
