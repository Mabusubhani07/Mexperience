import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Eye, RotateCcw, Sparkles, X } from 'lucide-react'
import { EXPERIENCES } from './samplesData'
import MagneticButton from './components/MagneticButton'

export default function SamplesGallery({ onNavigatePath, onReplayCurtain }) {
  const [hoveredExp, setHoveredExp] = useState(EXPERIENCES[0])
  const [previewExp, setPreviewExp] = useState(null)

  return (
    <div
      className="mxs-gallery"
      style={{
        '--mxs-active-accent': hoveredExp.accent,
      }}
    >
      {/* Dynamic Ambient Preview Backdrop reacting to hovered experience */}
      <div className="mxs-gallery__ambient" aria-hidden="true">
        <AnimatePresence mode="wait">
          <motion.div
            key={hoveredExp.id}
            className="mxs-gallery__ambient-layer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.22 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.19, 1, 0.22, 1] }}
            style={{
              background: `radial-gradient(circle at 75% 28%, ${hoveredExp.accent}55, transparent 52%), radial-gradient(circle at 18% 82%, ${hoveredExp.palette[1]}88, transparent 58%)`,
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
          <span>M EXPERIENCE STUDIO · SAMPLES ARCHIVE</span>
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
                M Experience Studio · 10 Interactive Digital Concepts
              </span>
              <h1 className="mxs-gallery__title">
                Beyond Websites.
                <br />
                <span className="mxs-serif-italic" style={{ color: 'var(--mxs-active-accent)' }}>
                  Into Experiences.
                </span>
              </h1>
              <p className="mxs-gallery__sub">
                An exploration of motion, interaction, creativity and digital possibilities. Each
                sample below is a standalone, fully interactive web experience with its own visual
                world, typography, and motion architecture.
              </p>
            </div>

            {/* Live Stage Monitor reacting to hovered sample */}
            <aside className="mxs-stage-monitor" aria-live="polite">
              <div className="mxs-stage-monitor__frame">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={hoveredExp.id}
                    src={hoveredExp.previewImage}
                    alt={`${hoveredExp.title} visual atmosphere preview`}
                    initial={{ opacity: 0, scale: 1.07 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.19, 1, 0.22, 1] }}
                  />
                </AnimatePresence>
                <div
                  className="mxs-stage-monitor__veil"
                  style={{
                    background: `linear-gradient(180deg, transparent 22%, ${hoveredExp.surface}ee 100%)`,
                  }}
                />
                <div className="mxs-stage-monitor__info">
                  <div className="mxs-stage-monitor__meta">
                    <span>EXPERIENCE {hoveredExp.number}</span>
                    <span>{hoveredExp.category}</span>
                  </div>
                  <h3>{hoveredExp.title}</h3>
                  <p>{hoveredExp.tagline}</p>
                  <div className="mxs-stage-monitor__swatches">
                    {hoveredExp.palette.map((hex) => (
                      <span
                        key={hex}
                        className="mxs-swatch"
                        style={{ backgroundColor: hex }}
                        title={hex}
                      />
                    ))}
                    <span className="mxs-stage-monitor__font">{hoveredExp.fontMood}</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Curated Exhibition Index — 10 Distinct Interactive Worlds */}
      <section className="mxs-gallery__exhibition" aria-label="10 Interactive Website Experiences">
        <div className="mxs-container">
          <div className="mxs-exhibition-list">
            {EXPERIENCES.map((exp, idx) => {
              const isSelected = hoveredExp.id === exp.id
              return (
                <article
                  key={exp.id}
                  className={`mxs-ex-card ${idx % 3 === 0 ? 'mxs-ex-card--wide' : ''} ${
                    isSelected ? 'is-focused' : ''
                  }`}
                  style={{
                    '--card-bg': exp.surface,
                    '--card-ink': exp.textColor,
                    '--card-accent': exp.accent,
                  }}
                  onMouseEnter={() => setHoveredExp(exp)}
                  onFocus={() => setHoveredExp(exp)}
                >
                  <div className="mxs-ex-card__media">
                    <img
                      src={exp.previewImage}
                      alt={`${exp.title} — ${exp.category}`}
                      loading="lazy"
                      decoding="async"
                    />
                    <div
                      className="mxs-ex-card__tint"
                      style={{
                        background: `linear-gradient(155deg, ${exp.surface}88 0%, ${exp.surface}eb 88%)`,
                      }}
                    />
                  </div>

                  <div className="mxs-ex-card__content">
                    <div className="mxs-ex-card__top">
                      <span className="mxs-ex-card__num">{exp.number}</span>
                      <span className="mxs-ex-card__cat">{exp.category}</span>
                    </div>

                    <div className="mxs-ex-card__mid">
                      <h2 className="mxs-ex-card__title">{exp.title}</h2>
                      <p className="mxs-ex-card__desc">{exp.description}</p>
                      <div className="mxs-ex-card__tags">
                        {exp.highlights.map((h) => (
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
                        onClick={() => onNavigatePath(exp.path)}
                      >
                        <span>Enter Experience</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </MagneticButton>

                      <button
                        type="button"
                        className="mxs-preview-btn"
                        onClick={() => setPreviewExp(exp)}
                        aria-label={`Full-screen preview of ${exp.title}`}
                      >
                        <Eye size={14} aria-hidden="true" />
                        <span>Quick Preview</span>
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Dedicated Full-Screen Preview Modal */}
      <AnimatePresence>
        {previewExp ? (
          <motion.div
            className="mxs-preview-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewExp(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${previewExp.title} full-screen preview`}
          >
            <motion.div
              className="mxs-preview-modal"
              style={{
                background: previewExp.surface,
                color: previewExp.textColor,
                borderColor: `${previewExp.accent}55`,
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
                onClick={() => setPreviewExp(null)}
                aria-label="Close preview"
              >
                <X size={18} />
              </button>

              <div className="mxs-preview-modal__hero">
                <img src={previewExp.previewImage} alt={previewExp.title} />
                <div
                  className="mxs-preview-modal__scrim"
                  style={{
                    background: `linear-gradient(180deg, transparent 20%, ${previewExp.surface} 100%)`,
                  }}
                />
              </div>

              <div className="mxs-preview-modal__body">
                <span style={{ color: previewExp.accent, fontSize: '0.76rem', letterSpacing: '0.24em', textTransform: 'uppercase' }}>
                  Experience {previewExp.number} · {previewExp.category}
                </span>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 'clamp(2rem, 4vw, 3.6rem)', marginTop: '0.4rem' }}>
                  {previewExp.title}
                </h2>
                <p style={{ opacity: 0.84, maxWidth: '58ch', marginTop: '0.85rem', fontSize: '1.05rem' }}>
                  {previewExp.description}
                </p>

                <div className="mxs-ex-card__tags" style={{ marginTop: '1.25rem' }}>
                  {previewExp.highlights.map((h) => (
                    <span
                      key={h}
                      className="mxs-ex-tag"
                      style={{ borderColor: `${previewExp.accent}55`, color: previewExp.textColor }}
                    >
                      {h}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1.75rem' }}>
                  <MagneticButton
                    type="button"
                    className="mxs-enter-btn"
                    style={{ background: previewExp.accent, color: '#0c0b0d', borderColor: previewExp.accent }}
                    onClick={() => {
                      const path = previewExp.path
                      setPreviewExp(null)
                      onNavigatePath(path)
                    }}
                  >
                    <span>Launch Full Interactive Experience</span>
                    <ArrowUpRight size={16} />
                  </MagneticButton>

                  <button
                    type="button"
                    className="mxs-chrome-pill"
                    onClick={() => setPreviewExp(null)}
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
