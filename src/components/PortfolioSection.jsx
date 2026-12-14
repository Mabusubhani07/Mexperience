import { ArrowUpRight } from 'lucide-react'

const CRAFT_SYSTEMS = [
  {
    id: 'web-architecture',
    num: '01',
    tag: 'Web Software',
    title: 'Bespoke Websites & Web Apps',
    desc: 'Custom-coded React, Next.js, and full-stack software built for real speed, crisp typography, and zero bloat.',
    wide: true,
    demo: 'ui',
  },
  {
    id: '3d-motion',
    num: '02',
    tag: '3D & WebGL',
    title: 'Interactive 3D & Physics Motion',
    desc: 'Three.js objects, spring physics, and scroll-choreographed product launches running cleanly at 60 FPS.',
    wide: true,
    demo: 'cube',
  },
  {
    id: 'writing-scripts',
    num: '03',
    tag: 'Writing & Scripts',
    title: 'Content, Copy & Short Film Scripts',
    desc: 'Human website copy, articles, books, and original screenplays written with voice and clarity.',
    wide: false,
    demo: 'script',
  },
  {
    id: 'video-editing',
    num: '04',
    tag: 'Post-Production',
    title: 'Video Editing & Rhythm',
    desc: 'Clean cuts, launch films, reels, colour balance, and sound pacing that hold attention effortlessly.',
    wide: false,
    demo: 'timeline',
  },
  {
    id: 'design-systems',
    num: '05',
    tag: 'Systems',
    title: 'Brand & UI Architecture',
    desc: 'Cohesive type scales, layout grids, and reusable UI systems built so every page feels intentional.',
    wide: false,
    demo: 'tokens',
  },
]

function CraftDemo({ type }) {
  if (type === 'ui') {
    return (
      <div className="craft-demo" aria-hidden="true">
        <div className="demo-ui">
          <div className="demo-ui__block demo-ui__block--tall" />
          <div className="demo-ui__block demo-ui__block--accent" />
          <div className="demo-ui__block" />
        </div>
      </div>
    )
  }

  if (type === 'cube') {
    return (
      <div className="craft-demo demo-cube-wrap" aria-hidden="true">
        <div className="demo-cube">
          <span className="demo-cube__face" />
          <span className="demo-cube__face" />
          <span className="demo-cube__face" />
          <span className="demo-cube__face" />
          <span className="demo-cube__face" />
          <span className="demo-cube__face" />
        </div>
      </div>
    )
  }

  if (type === 'script') {
    return (
      <div className="craft-demo" aria-hidden="true">
        <div className="demo-script">
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
    )
  }

  if (type === 'timeline') {
    return (
      <div className="craft-demo" aria-hidden="true">
        <div className="demo-timeline">
          <div className="demo-timeline__track">
            <span className="demo-timeline__clip" style={{ flex: 2 }} />
            <span className="demo-timeline__clip demo-timeline__clip--red" style={{ flex: 3 }} />
            <span className="demo-timeline__clip" style={{ flex: 1.5 }} />
          </div>
          <div className="demo-timeline__track">
            <span className="demo-timeline__clip" style={{ flex: 3.5 }} />
            <span className="demo-timeline__clip" style={{ flex: 2.5 }} />
          </div>
          <span className="demo-timeline__head" />
        </div>
      </div>
    )
  }

  return (
    <div className="craft-demo" aria-hidden="true">
      <div className="demo-tokens">
        <span className="demo-tokens__swatch" style={{ background: '#0E1D42' }} />
        <span className="demo-tokens__swatch" style={{ background: '#FF3B1D' }} />
        <span className="demo-tokens__swatch" style={{ background: '#FFFFFF' }} />
      </div>
    </div>
  )
}

export default function PortfolioSection({ onOpenShowcase }) {
  return (
    <section id="work" className="craft-matrix" aria-labelledby="portfolio-heading">
      <div className="mx-container">
        <div className="craft-matrix__head">
          <div>
            <span className="mx-eyebrow">Our Craft — Inside The Studio</span>
            <h2 id="portfolio-heading" className="mx-heading" style={{ marginTop: '0.95rem' }}>
              Systems Built To
              <br />
              <span className="mx-serif-italic" style={{ color: 'var(--accent)' }}>
                Move &amp; Perform.
              </span>
            </h2>
          </div>

          <p className="mx-lead" style={{ maxWidth: '46ch' }}>
            Hover any card to inspect the mechanics behind what we build — from live UI grids and
            3D WebGL geometry to editorial scripts and post-production timelines.
          </p>
        </div>

        <div className="craft-bento">
          {CRAFT_SYSTEMS.map((item) => (
            <article
              key={item.id}
              className={`craft-card ${item.wide ? 'craft-card--wide' : ''}`}
            >
              <div className="craft-card__top">
                <span>{item.num}</span>
                <span>{item.tag}</span>
              </div>

              <CraftDemo type={item.demo} />

              <div>
                <h3 className="craft-card__title">{item.title}</h3>
                <p className="craft-card__desc">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="craft-matrix__cta-strip">
          <div>
            <span
              style={{
                display: 'block',
                fontFamily: 'var(--font-display)',
                fontSize: '0.68rem',
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: '#FF3B1D',
                marginBottom: '0.25rem',
              }}
            >
              Dedicated Showcase
            </span>
            <span
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: '1.25rem',
                color: '#ffffff',
              }}
            >
              Want to test our standalone interactive builds live?
            </span>
          </div>

          <button
            type="button"
            className="mx-btn mx-btn--primary"
            onClick={onOpenShowcase}
            data-cursor="OPEN"
          >
            <span>Visit Samples Gallery</span>
            <ArrowUpRight size={15} className="btn-arrow" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
