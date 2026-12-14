import { ArrowUpRight } from 'lucide-react'

const CRAFT_TILES = [
  {
    id: 'web-software',
    num: '01',
    tag: 'Web Software',
    title: 'Bespoke Websites & Web Apps',
    desc: 'Custom-coded React, Next.js, and full-stack software built for real speed, tactile smoothness, and unmistakable identity.',
    wide: true,
    tone: 'navy',
    visual: 'browser',
  },
  {
    id: '3d-motion',
    num: '02',
    tag: '3D & WebGL',
    title: 'Real-Time 3D & Spring Physics',
    desc: 'Interactive Three.js sculptures, scroll choreography, and silky 60 FPS browser motion that elevates every launch.',
    wide: true,
    tone: 'terracotta',
    visual: 'orbs',
  },
  {
    id: 'writing-scripts',
    num: '03',
    tag: 'Writing & Scripts',
    title: 'Content, Books & Film Scripts',
    desc: 'Clear website copy, long-form articles, books, and original short-film screenplays with genuine human voice.',
    wide: false,
    tone: 'light',
    visual: 'pages',
  },
  {
    id: 'video-editing',
    num: '04',
    tag: 'Post-Production',
    title: 'Video Editing & Rhythm',
    desc: 'Clean cinematic edits, launch reels, colour balance, and sound pacing crafted frame by frame.',
    wide: false,
    tone: 'light',
    visual: 'timeline',
  },
  {
    id: 'design-systems',
    num: '05',
    tag: 'Design Systems',
    title: 'Cohesive Digital Identities',
    desc: 'Thoughtful typography, colour architecture, and reusable UI systems built so every touchpoint feels unified.',
    wide: false,
    tone: 'light',
    visual: 'palette',
  },
]

function CraftVisual({ kind }) {
  if (kind === 'browser') {
    return (
      <div className="craft-visual" aria-hidden="true">
        <div className="vis-browser">
          <div className="vis-browser__dots">
            <span style={{ background: '#E27657' }} />
            <span style={{ background: '#E0A93B' }} />
            <span style={{ background: '#8FC3E6' }} />
          </div>
          <div className="vis-browser__grid">
            <div className="vis-browser__card" />
            <div className="vis-browser__stack">
              <div className="vis-browser__bar" />
              <div className="vis-browser__bar" style={{ width: '74%' }} />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (kind === 'orbs') {
    return (
      <div className="craft-visual" aria-hidden="true">
        <div className="vis-3d-orbs">
          <span className="vis-orb vis-orb--sat2" />
          <span className="vis-orb vis-orb--main" />
          <span className="vis-orb vis-orb--sat1" />
        </div>
      </div>
    )
  }

  if (kind === 'pages') {
    return (
      <div className="craft-visual" aria-hidden="true">
        <div className="vis-pages">
          <div className="vis-page vis-page--back" />
          <div className="vis-page vis-page--front">
            <span className="vis-page__line" style={{ width: '48%', background: '#E27657' }} />
            <span className="vis-page__line" style={{ width: '92%' }} />
            <span className="vis-page__line" style={{ width: '76%' }} />
          </div>
        </div>
      </div>
    )
  }

  if (kind === 'timeline') {
    return (
      <div className="craft-visual" aria-hidden="true">
        <div className="vis-timeline">
          <div className="vis-track">
            <span className="vis-clip vis-clip--navy" style={{ flex: 2 }} />
            <span className="vis-clip vis-clip--terra" style={{ flex: 3 }} />
            <span className="vis-clip" style={{ flex: 1.5 }} />
          </div>
          <div className="vis-track">
            <span className="vis-clip" style={{ flex: 3 }} />
            <span className="vis-clip vis-clip--navy" style={{ flex: 2 }} />
          </div>
          <span className="vis-playhead" />
        </div>
      </div>
    )
  }

  return (
    <div className="craft-visual" aria-hidden="true">
      <div className="vis-palette">
        <span className="vis-swatch" style={{ background: '#E27657' }} />
        <span className="vis-swatch" style={{ background: '#1F2E5C' }} />
        <span className="vis-swatch" style={{ background: '#8FC3E6' }} />
      </div>
    </div>
  )
}

export default function PortfolioSection({ onOpenShowcase }) {
  return (
    <section id="work" className="craft-apple" aria-labelledby="portfolio-heading">
      <div className="mx-container">
        <div className="craft-apple__head">
          <div>
            <span className="mx-eyebrow">Our Craft — Inside The Studio</span>
            <h2 id="portfolio-heading" className="mx-heading" style={{ marginTop: '0.95rem' }}>
              Built With Tactile
              <br />
              <span className="mx-serif-italic" style={{ color: 'var(--accent)' }}>
                Depth &amp; Motion.
              </span>
            </h2>
          </div>

          <p className="mx-lead" style={{ maxWidth: '45ch' }}>
            Smooth interfaces, real 3D geometry, and crisp human storytelling engineered together
            so every digital product feels alive.
          </p>
        </div>

        <div className="craft-apple__grid">
          {CRAFT_TILES.map((item) => (
            <article
              key={item.id}
              className={`craft-tile ${item.wide ? 'craft-tile--wide' : ''} ${
                item.tone === 'navy'
                  ? 'craft-tile--navy'
                  : item.tone === 'terracotta'
                    ? 'craft-tile--terracotta'
                    : ''
              }`}
            >
              <div className="craft-tile__top">
                <span>{item.num}</span>
                <span>{item.tag}</span>
              </div>

              <CraftVisual kind={item.visual} />

              <div>
                <h3 className="craft-tile__title">{item.title}</h3>
                <p className="craft-tile__desc">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="craft-apple__banner">
          <div>
            <span
              style={{
                display: 'block',
                fontFamily: 'var(--font-display)',
                fontSize: '0.72rem',
                fontWeight: 600,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#F39A80',
                marginBottom: '0.3rem',
              }}
            >
              Dedicated Samples Gallery
            </span>
            <span
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: 'clamp(1.2rem, 2vw, 1.55rem)',
                color: '#ffffff',
              }}
            >
              Explore our standalone interactive builds inside the Samples room.
            </span>
          </div>

          <button
            type="button"
            className="mx-btn mx-btn--terracotta"
            onClick={onOpenShowcase}
            data-cursor="OPEN"
          >
            <span>Open Samples Gallery</span>
            <ArrowUpRight size={15} className="btn-arrow" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
