import { ArrowLeft, ArrowUpRight, Sparkles } from 'lucide-react'
import { SHOWCASE_SITES } from './showcaseData'

export default function ShowcaseHub({ onNavigatePath }) {
  return (
    <div className="mxv-root mxv-hub">
      <header className="mxv-hud">
        <div className="mxv-hud__group">
          <button
            type="button"
            className="mxv-pill"
            onClick={() => onNavigatePath('/')}
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>Back to Mexperience Studio</span>
          </button>
        </div>

        <div className="mxv-hud__group">
          <button
            type="button"
            className="mxv-pill mxv-pill--gold"
            onClick={() => onNavigatePath('/samples/thalia')}
          >
            <span>Explore Work</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="mxv-hub__inner">
        <div className="mxv-hub__hero">
          <span className="mxv-hub__kicker">
            <Sparkles size={13} aria-hidden="true" />
            Mexperience Studio · Selected Samples
          </span>
          <h1 className="mxv-hub__title">
            How We Craft Web Design.
          </h1>
          <p className="mxv-hub__sub">
            A few samples of our work—showing how Mexperience Studio shapes stories, brands, and creative ideas on the web.
          </p>
        </div>

        <div className="mxv-hub__grid">
          {SHOWCASE_SITES.map((site) => (
            <article
              key={site.id}
              className="mxv-card"
              style={{ '--mxv-accent': site.accent, '--mxv-glow': site.glow }}
              onClick={() => onNavigatePath(site.path)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onNavigatePath(site.path)
                }
              }}
            >
              <div className="mxv-card__stage">
                <img src={site.image} alt={site.title} loading="lazy" />
                <div className="mxv-card__flare" />
                <span className="mxv-card__badge">
                  SAMPLE {site.number} · {site.category}
                </span>
                <div className="mxv-card__play-hint">
                  <div className="mxv-card__play-orb">
                    <ArrowUpRight size={22} aria-hidden="true" />
                  </div>
                </div>
              </div>

              <div className="mxv-card__body">
                <div className="mxv-card__top">
                  <h2 className="mxv-card__title">{site.title}</h2>
                  <span className="mxv-card__cat">Visit Website →</span>
                </div>
                <p className="mxv-card__desc">{site.summary}</p>
                <div className="mxv-card__tags">
                  {site.vfxTags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
