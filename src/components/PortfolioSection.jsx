import { ArrowUpRight } from 'lucide-react'
import { SHOWCASE_SITES } from '../showcase/showcaseData'

export default function PortfolioSection({ onOpenSample, onOpenShowcase }) {
  return (
    <section id="work" className="work-terracotta" aria-labelledby="portfolio-heading">
      <div className="mx-container">
        <div className="work-terracotta__head">
          <div>
            <span className="mx-eyebrow">Selected Work — Live Interactive Builds</span>
            <h2 id="portfolio-heading" className="work-terracotta__title">
              A Few Samples
              <br />
              <em>How We Design.</em>
            </h2>
          </div>

          <p className="work-terracotta__lead">
            Every build below is a live, interactive website engineered from scratch — from
            scroll-choreographed product cinema and 3D physics libraries to custom Three.js worlds.
          </p>
        </div>

        {/* 6 Live Studio Samples as Crisp Architectural Specimen Cards */}
        <div className="work-samples-grid">
          {SHOWCASE_SITES.map((site) => (
            <article
              key={site.id}
              className="work-sample-card"
              role="button"
              tabIndex={0}
              onClick={() => onOpenSample?.(site.path)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onOpenSample?.(site.path)
                }
              }}
              aria-label={`Open interactive sample: ${site.title}`}
              data-cursor="LAUNCH"
            >
              <div className="work-sample-card__media">
                <img
                  src={site.image}
                  alt={`${site.title} — ${site.subtitle}`}
                  loading="lazy"
                  decoding="async"
                />
                <span className="work-sample-card__num">{site.number}</span>
              </div>

              <div className="work-sample-card__body">
                <span className="work-sample-card__cat">{site.category}</span>
                <h3 className="work-sample-card__title">{site.title}</h3>
                <p className="work-sample-card__desc">{site.subtitle}</p>
                <div className="work-sample-card__foot">
                  <span>Open Live Experience</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Matte Espresso Action Strip */}
        <div className="work-terracotta__bar">
          <div>
            <span
              style={{
                display: 'block',
                fontFamily: 'var(--font-display)',
                fontSize: '0.68rem',
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: '#e6a16d',
                marginBottom: '0.25rem',
              }}
            >
              Interactive Showcase Hub
            </span>
            <span
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: '1.25rem',
                color: '#fbf7f0',
              }}
            >
              Want to switch between all live samples in one place?
            </span>
          </div>

          <button
            type="button"
            className="mx-btn mx-btn--ivory"
            onClick={onOpenShowcase}
            data-cursor="GALLERY"
          >
            <span>Open Full Samples Hub</span>
            <ArrowUpRight size={15} className="btn-arrow" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
