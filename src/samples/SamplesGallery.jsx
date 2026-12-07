import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Eye, RotateCcw, Sparkles, X } from 'lucide-react'
import { BRAND_WORLDS } from './samplesData'
import { STUDIO_DESIGNS } from './designs/designsData'
import MagneticButton from './components/MagneticButton'

export default function SamplesGallery({ onNavigatePath, onReplayCurtain }) {
  const [hoveredWorld, setHoveredWorld] = useState(BRAND_WORLDS[0])
  const [previewWorld, setPreviewWorld] = useState(null)
  const [activeTab, setActiveTab] = useState('all')

  return (
    <div
      className="mxs-gallery"
      style={{ '--mxs-active-accent': hoveredWorld.accent }}
    >
      {/* Dynamic Ambient Preview Backdrop reacting to hovered world */}
      <div className="mxs-gallery__ambient" aria-hidden="true">
        <AnimatePresence mode="wait">
          <motion.div
            key={hoveredWorld.id}
            className="mxs-gallery__ambient-layer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.24 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.19, 1, 0.22, 1] }}
            style={{
              background: `radial-gradient(circle at 75% 28%, ${hoveredWorld.accent}55, transparent 52%), radial-gradient(circle at 18% 82%, ${hoveredWorld.palette[1]}88, transparent 58%)`,
            }}
          />
        </AnimatePresence>
      </div>

      {/* Top Studio Bar */}
      <header className="mxs-gallery__bar">
        <div className="mxs-gallery__bar-left">
          <button
            type="button"
            className="mxs-chrome-pill"
            onClick={() => onNavigatePath('/')}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to Mexperience Studio</span>
          </button>
        </div>

        <div className="mxs-gallery__brand">
          <span className="mxs-gallery__brand-dot" aria-hidden="true" />
          <span>M EXPERIENCE STUDIO · 12 CREATIVE BRAND WORLDS</span>
        </div>

        <div className="mxs-gallery__bar-right">
          <button
            type="button"
            className="mxs-chrome-pill"
            onClick={onReplayCurtain}
            title="Replay the velvet theatre curtain opening"
          >
            <RotateCcw size={13} aria-hidden="true" />
            <span>Replay Curtain</span>
          </button>
        </div>
      </header>

      {/* Gallery Hero */}
      <section className="mxs-gallery__hero">
        <div className="mxs-container">
          <div className="mxs-gallery__hero-grid">
            <div>
              <span className="mxs-kicker">
                <Sparkles size={13} aria-hidden="true" />
                One Brand · 12 Completely Different Digital Worlds
              </span>
              <h1 className="mxs-gallery__title">
                Beyond Websites.
                <br />
                <span className="mxs-serif-italic" style={{ color: 'var(--mxs-active-accent)' }}>
                  Into Experiences.
                </span>
              </h1>
              <p className="mxs-gallery__sub">
                Discover <strong>M Experience Studio</strong> through <strong>6 editable studio design formats</strong> (16:9 Print-Ready Portfolio Deck, App Motion Reel Studio, Editorial Dossier, Brand Guidelines, Client Proposal &amp; Cinema Storyboard) plus <strong>12 interactive brand worlds</strong>.
              </p>

              <div className="mxs-gallery__tabs" role="tablist" aria-label="Filter gallery collection">
                {[
                  { id: 'all', label: 'All Samples (18)' },
                  { id: 'designs', label: '6 Studio Designs' },
                  { id: 'worlds', label: '12 Brand Worlds' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    className={`mxs-gallery__tab ${activeTab === tab.id ? 'is-active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Stage Preview Monitor */}
            <aside className="mxs-stage-monitor" aria-live="polite">
              <div className="mxs-stage-monitor__frame">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={hoveredWorld.id}
                    src={hoveredWorld.previewImage}
                    alt={`${hoveredWorld.title} — ${hoveredWorld.theme}`}
                    initial={{ opacity: 0, scale: 1.07 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.19, 1, 0.22, 1] }}
                  />
                </AnimatePresence>
                <div
                  className="mxs-stage-monitor__veil"
                  style={{
                    background: `linear-gradient(180deg, transparent 18%, ${hoveredWorld.surface}f2 100%)`,
                  }}
                />
                <div
                  className="mxs-stage-monitor__info"
                  style={{ color: hoveredWorld.textColor }}
                >
                  <div className="mxs-stage-monitor__meta">
                    <span>WORLD {hoveredWorld.number} / 12</span>
                    <span>{hoveredWorld.theme}</span>
                  </div>
                  <h3 style={{ color: hoveredWorld.textColor }}>{hoveredWorld.title}</h3>
                  <p style={{ color: hoveredWorld.textColor, opacity: 0.84 }}>
                    &ldquo;{hoveredWorld.headline}&rdquo;
                  </p>
                  <div className="mxs-stage-monitor__swatches">
                    {hoveredWorld.palette.map((hex) => (
                      <span
                        key={hex}
                        className="mxs-swatch"
                        style={{ backgroundColor: hex }}
                        title={hex}
                      />
                    ))}
                    <span className="mxs-stage-monitor__font" style={{ color: hoveredWorld.textColor, opacity: 0.72 }}>
                      M Experience Studio
                    </span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Curated Exhibition Index — 6 Interactive Studio Design Formats + 12 Brand Worlds */}
      <section className="mxs-gallery__exhibition" aria-label="Interactive Studio Designs and Brand Worlds">
        <div className="mxs-container">
          {activeTab === 'all' || activeTab === 'designs' ? (
            <>
              <div className="mxs-section-divider" style={{ marginTop: 0, paddingTop: 0, borderTop: 'none' }}>
                <span className="mxs-kicker" style={{ color: '#B9F542' }}>
                  01–06 · EDITABLE STUDIO DELIVERABLES &amp; INTERACTIVE FORMATS
                </span>
                <h2>Six Bespoke Design Formats</h2>
              </div>

              <div className="mxs-exhibition-list">
                {STUDIO_DESIGNS.map((design) => (
                  <article
                    key={design.id}
                    className="mxs-ex-card"
                    style={{
                      '--card-bg': design.surface,
                      '--card-ink': design.textColor,
                      '--card-accent': design.accent,
                    }}
                  >
                    <div className="mxs-ex-card__content">
                      <div className="mxs-ex-card__top">
                        <span className="mxs-ex-card__num">{design.number}</span>
                        <span className="mxs-ex-card__cat">{design.format}</span>
                      </div>

                      <div className="mxs-ex-card__mid">
                        <h3 className="mxs-ex-card__title">{design.title}</h3>
                        <p className="mxs-ex-card__desc">{design.summary}</p>
                        <div className="mxs-ex-card__tags">
                          {design.highlights.map((h) => (
                            <span key={h} className="mxs-ex-tag">
                              {h}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mxs-ex-card__actions">
                        <MagneticButton
                          type="button"
                          className="mxs-enter-btn"
                          style={{
                            background: design.accent,
                            color: design.id === 'portfolio-deck' || !design.lightChrome ? '#161614' : '#fbf8f3',
                            borderColor: design.accent,
                          }}
                          onClick={() => onNavigatePath(design.path)}
                        >
                          <span>Open Interactive Design</span>
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </MagneticButton>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </>
          ) : null}

          {activeTab === 'all' || activeTab === 'worlds' ? (
            <>
              <div className="mxs-section-divider">
                <span className="mxs-kicker">01–12 · M EXPERIENCE STUDIO BRAND WORLDS</span>
                <h2>Twelve Immersive Brand Experiences</h2>
              </div>
              <div className="mxs-exhibition-list">
            {BRAND_WORLDS.map((world, idx) => {
              const isSelected = hoveredWorld.id === world.id
              return (
                <article
                  key={world.id}
                  className={`mxs-ex-card ${idx % 4 === 0 ? 'mxs-ex-card--wide' : ''} ${
                    isSelected ? 'is-focused' : ''
                  }`}
                  style={{
                    '--card-bg': world.surface,
                    '--card-ink': world.textColor,
                    '--card-accent': world.accent,
                  }}
                  onMouseEnter={() => setHoveredWorld(world)}
                  onFocus={() => setHoveredWorld(world)}
                >
                  <div className="mxs-ex-card__media">
                    <img
                      src={world.previewImage}
                      alt={`${world.title} — ${world.theme}`}
                      loading="lazy"
                      decoding="async"
                    />
                    <div
                      className="mxs-ex-card__tint"
                      style={{
                        background: `linear-gradient(155deg, ${world.surface}99 0%, ${world.surface}f2 88%)`,
                      }}
                    />
                  </div>

                  <div className="mxs-ex-card__content">
                    <div className="mxs-ex-card__top">
                      <span className="mxs-ex-card__num">{world.number}</span>
                      <span className="mxs-ex-card__cat">{world.theme}</span>
                    </div>

                    <div className="mxs-ex-card__mid">
                      <h2 className="mxs-ex-card__title">{world.title}</h2>
                      <p
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontStyle: 'italic',
                          color: world.accent,
                          fontSize: '1.08rem',
                          marginBottom: '0.45rem',
                        }}
                      >
                        &ldquo;{world.headline}&rdquo;
                      </p>
                      <p className="mxs-ex-card__desc">{world.tagline}</p>
                      <div className="mxs-ex-card__tags">
                        {world.highlights.map((h) => (
                          <span key={h} className="mxs-ex-tag">
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mxs-ex-card__actions">
                      <MagneticButton
                        type="button"
                        className="mxs-enter-btn"
                        style={
                          world.lightChrome
                            ? { background: world.accent, color: '#fbf8f3', borderColor: world.accent }
                            : undefined
                        }
                        onClick={() => onNavigatePath(world.path)}
                      >
                        <span>Enter World</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </MagneticButton>

                      <button
                        type="button"
                        className="mxs-preview-btn"
                        onClick={() => setPreviewWorld(world)}
                        aria-label={`Quick preview of ${world.title}`}
                      >
                        <Eye size={14} aria-hidden="true" />
                        <span>Preview</span>
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
              </div>
            </>
          ) : null}
        </div>
      </section>

      {/* Dedicated Full-Screen Preview Modal */}
      <AnimatePresence>
        {previewWorld ? (
          <motion.div
            className="mxs-preview-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewWorld(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${previewWorld.title} preview`}
          >
            <motion.div
              className="mxs-preview-modal"
              style={{
                background: previewWorld.surface,
                color: previewWorld.textColor,
                borderColor: `${previewWorld.accent}55`,
              }}
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 18 }}
              transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="mxs-preview-modal__close"
                onClick={() => setPreviewWorld(null)}
                aria-label="Close preview"
              >
                <X size={18} />
              </button>

              <div className="mxs-preview-modal__hero">
                <img src={previewWorld.previewImage} alt={previewWorld.title} />
                <div
                  className="mxs-preview-modal__scrim"
                  style={{
                    background: `linear-gradient(180deg, transparent 20%, ${previewWorld.surface} 100%)`,
                  }}
                />
              </div>

              <div className="mxs-preview-modal__body">
                <span style={{ color: previewWorld.accent, fontSize: '0.74rem', letterSpacing: '0.24em', textTransform: 'uppercase' }}>
                  M Experience Studio · World {previewWorld.number} · {previewWorld.theme}
                </span>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 'clamp(2rem, 4vw, 3.4rem)', marginTop: '0.35rem' }}>
                  {previewWorld.title}
                </h2>
                <p style={{ marginTop: '0.5rem', color: previewWorld.accent, fontStyle: 'italic', fontSize: '1.15rem' }}>
                  &ldquo;{previewWorld.headline}&rdquo;
                </p>
                <p style={{ opacity: 0.84, maxWidth: '58ch', marginTop: '0.75rem', fontSize: '1rem' }}>
                  {previewWorld.tagline}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1.75rem' }}>
                  <MagneticButton
                    type="button"
                    className="mxs-enter-btn"
                    style={{
                      background: previewWorld.accent,
                      color: previewWorld.lightChrome ? '#fbf8f3' : '#0c0b0d',
                      borderColor: previewWorld.accent,
                    }}
                    onClick={() => {
                      const path = previewWorld.path
                      setPreviewWorld(null)
                      onNavigatePath(path)
                    }}
                  >
                    <span>Launch {previewWorld.title}</span>
                    <ArrowUpRight size={16} />
                  </MagneticButton>

                  <button
                    type="button"
                    className="mxs-chrome-pill"
                    onClick={() => setPreviewWorld(null)}
                  >
                    Back to Gallery
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
