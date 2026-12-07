import { useState } from 'react'
import { Compass, Sparkles } from 'lucide-react'
import ExperienceShell from '../components/ExperienceShell'
import StudioBrandMark from '../components/StudioBrandMark'
import WorldFooterSuite from '../components/WorldFooterSuite'
import { getWorldBySlug } from '../samplesData'

const ARTIFACTS = [
  {
    id: 'obelisk',
    glyph: '⟁',
    site: 'TEMPLE OF ARCHITECTURE',
    service: 'Premium Website Development',
    desc: 'Monumental digital foundations carved in clean React & modern web engineering built to endure.',
  },
  {
    id: 'astrolabe',
    glyph: '◎',
    site: 'CHAMBER OF INTERACTION',
    service: 'Interactive Web Experiences',
    desc: 'Precision-balanced UI mechanics where every gesture reveals story and utility in harmony.',
  },
  {
    id: 'prism',
    glyph: '◈',
    site: 'SANCTUARY OF DEPTH',
    service: '3D Web Experiences',
    desc: 'Three-dimensional WebGL reliefs and sculpted scenes that transform screens into living temples.',
  },
  {
    id: 'scroll',
    glyph: '⟐',
    site: 'HALL OF CHRONICLES',
    service: 'Immersive Digital Storytelling',
    desc: 'Timeless typography, editorial writing, and motion choreography that make brands unforgettable.',
  },
]

export default function World03LostKingdom({ onNavigatePath }) {
  const world = getWorldBySlug('lost-kingdom')
  const [excavated, setExcavated] = useState(['obelisk'])
  const [selected, setSelected] = useState(ARTIFACTS[0])

  const excavateArtifact = (art) => {
    setSelected(art)
    if (!excavated.includes(art.id)) {
      setExcavated((prev) => [...prev, art.id])
    }
  }

  return (
    <ExperienceShell experience={world} onNavigatePath={onNavigatePath}>
      <div className="mxs-w03">
        <section className="mxs-w03__hero">
          <img
            src="/media/india-jaisalmer-cinema.webp"
            alt="Ancient sandstone kingdom corridor"
            className="mxs-w03__hero-bg"
          />
          <div className="mxs-w03__hero-veil" />
          <div className="mxs-container mxs-w03__hero-inner">
            <StudioBrandMark accent={world.accent} subtitle="The Lost Kingdom" />
            <span className="mxs-w03__kicker">
              <Compass size={13} /> ANCIENT EXPEDITION ARCHIVE · WORLD 03
            </span>
            <h1 className="mxs-w03__title">
              Creating Digital Experiences That{' '}
              <span className="mxs-serif-italic">Stand The Test Of Time.</span>
            </h1>
            <p className="mxs-w03__lead">
              Great civilizations built monuments meant to last centuries.{' '}
              <strong>M Experience Studio</strong> applies that same permanence and craftsmanship to
              modern web development, 3D storytelling, and motion design.
            </p>
            <a href="#world-services" className="mxs-w03__btn">
              <Sparkles size={15} />
              <span>Excavate Studio Artifacts ({excavated.length}/4 Discovered)</span>
            </a>
          </div>
        </section>

        {/* Interactive Hieroglyphic Excavation & Ancient Map */}
        <section id="world-services" className="mxs-w03__excavation">
          <div className="mxs-container">
            <span className="mxs-w03__kicker">INTERACTIVE ANCIENT MAP · CLICK GLYPHS TO EXCAVATE</span>
            <h2 className="mxs-w03__section-title">Uncover M Experience Studio Capabilities</h2>

            <div className="mxs-w03__map-grid">
              <div className="mxs-w03__glyphs">
                {ARTIFACTS.map((art) => {
                  const isFound = excavated.includes(art.id)
                  const isCurrent = selected.id === art.id
                  return (
                    <button
                      key={art.id}
                      type="button"
                      className={`mxs-w03__stone ${isFound ? 'is-excavated' : ''} ${
                        isCurrent ? 'is-current' : ''
                      }`}
                      onClick={() => excavateArtifact(art)}
                    >
                      <span className="mxs-w03__glyph">{art.glyph}</span>
                      <strong>{isFound ? art.service : 'Excavate Relic'}</strong>
                      <small>{art.site}</small>
                    </button>
                  )
                })}
              </div>

              <div className="mxs-w03__relic-detail">
                <span className="mxs-w03__big-glyph" aria-hidden="true">
                  {selected.glyph}
                </span>
                <span className="mxs-w03__kicker">{selected.site}</span>
                <h3>{selected.service}</h3>
                <p>{selected.desc}</p>
              </div>
            </div>
          </div>
        </section>

        <WorldFooterSuite
          worldTitle="The Lost Kingdom"
          accent={world.accent}
          approachKicker="MASONRY OF THE MODERN WEB"
          approachTitle="How M Experience Studio Carves Enduring Sites"
          approachSteps={[
            {
              title: 'Survey & Blueprint',
              desc: 'We map brand heritage, audience pathways, and timeless typographic structure.',
            },
            {
              title: 'Precision Carving',
              desc: 'Frontend engineering, interactive reveals, and 3D craft executed with patient detail.',
            },
            {
              title: 'Timeless Preservation',
              desc: 'Clean, maintainable codebases that stay fast and elegant years after launch.',
            },
          ]}
          contactHeading="Build a Digital Monument with M Experience Studio"
          onNavigatePath={onNavigatePath}
        />
      </div>
    </ExperienceShell>
  )
}
