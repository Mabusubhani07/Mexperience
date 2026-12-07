import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Eye, RotateCcw, Sparkles, X } from 'lucide-react'
import { BRAND_WORLDS } from './samplesData'
import { STUDIO_DESIGNS } from './designs/designsData'
import { COMMERCIAL_CAMPAIGNS, INDUSTRY_DEMOS } from './demos/demosData'
import { MOTION_FILMS } from './films/filmsData'
import FilmPreviewThumb from './films/FilmPreviewThumb'
import LiveMiniPreview from './demos/LiveMiniPreview'
import FisheyeLensGrid from './demos/FisheyeLensGrid'
import MagneticButton from './components/MagneticButton'

const ALL_DEMO_ITEMS = [...COMMERCIAL_CAMPAIGNS, ...INDUSTRY_DEMOS]
const DEMO_ID_SET = new Set(ALL_DEMO_ITEMS.map((d) => d.id))
const FILM_BY_ID = Object.fromEntries(MOTION_FILMS.map((f) => [f.id, f]))

export default function SamplesGallery({ onNavigatePath, onReplayCurtain }) {
  const [hoveredItem, setHoveredItem] = useState(MOTION_FILMS[0])
  const [previewWorld, setPreviewWorld] = useState(null)
  const [activeTab, setActiveTab] = useState('films')
  const [sphereExplorer, setSphereExplorer] = useState(false)

  return (
    <div
      className="mxs-gallery"
      style={{ '--mxs-active-accent': hoveredItem.accent }}
    >
      {/* Dynamic Ambient Preview Backdrop reacting to hovered item */}
      <div className="mxs-gallery__ambient" aria-hidden="true">
        <AnimatePresence mode="wait">
          <motion.div
            key={hoveredItem.id}
            className="mxs-gallery__ambient-layer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.24 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.19, 1, 0.22, 1] }}
            style={{
              background: `radial-gradient(circle at 75% 28%, ${hoveredItem.accent}55, transparent 52%), radial-gradient(circle at 18% 82%, ${hoveredItem.palette[1]}88, transparent 58%)`,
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
                Explore <strong>12 independent industry website demonstrations</strong> (Ticketing,
                Luxury Resort, Portfolio Builder, 3D E-Commerce, Real Estate, Fine Dining, 3D Travel
                Globe, 3D Campus, Automotive, Events, 3D Jewelry &amp; Fitness), plus{' '}
                <strong>6 editable studio design formats</strong> and{' '}
                <strong>12 brand worlds</strong>.
              </p>

              <div className="mxs-gallery__tabs" role="tablist" aria-label="Filter gallery collection">
                {[
                  { id: 'films', label: '7 Cinema Motion Films' },
                  { id: 'campaigns', label: '12 Commercial Campaigns' },
                  { id: 'demos', label: '12 Industry Websites' },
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
                {FILM_BY_ID[hoveredItem.id] ? (
                  <div style={{ position: 'absolute', inset: 0 }}>
                    <FilmPreviewThumb film={FILM_BY_ID[hoveredItem.id]} active />
                  </div>
                ) : DEMO_ID_SET.has(hoveredItem.id) ? (
                  <div style={{ position: 'absolute', inset: 0 }}>
                    <LiveMiniPreview id={hoveredItem.id} previewImage={hoveredItem.previewImage} />
                  </div>
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={hoveredItem.id}
                      src={hoveredItem.previewImage}
                      alt={hoveredItem.title}
                      initial={{ opacity: 0, scale: 1.07 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.55, ease: [0.19, 1, 0.22, 1] }}
                    />
                  </AnimatePresence>
                )}
                <div
                  className="mxs-stage-monitor__veil"
                  style={{
                    background: `linear-gradient(180deg, transparent 36%, ${hoveredItem.surface || '#090b10'}f2 100%)`,
                  }}
                />
                <div
                  className="mxs-stage-monitor__info"
                  style={{ color: FILM_BY_ID[hoveredItem.id] ? '#f8fafc' : hoveredItem.textColor }}
                >
                  <div className="mxs-stage-monitor__meta">
                    <span>{FILM_BY_ID[hoveredItem.id] ? `FILM ${hoveredItem.number}` : `SAMPLE ${hoveredItem.number}`}</span>
                    <span>{hoveredItem.category || hoveredItem.theme}</span>
                  </div>
                  <h3 style={{ color: FILM_BY_ID[hoveredItem.id] ? '#f8fafc' : hoveredItem.textColor }}>{hoveredItem.title}</h3>
                  <p style={{ color: FILM_BY_ID[hoveredItem.id] ? '#e2e8f0' : hoveredItem.textColor, opacity: 0.84 }}>
                    {hoveredItem.description || hoveredItem.headline}
                  </p>
                  <div className="mxs-stage-monitor__swatches">
                    {hoveredItem.palette.map((hex) => (
                      <span
                        key={hex}
                        className="mxs-swatch"
                        style={{ backgroundColor: hex }}
                        title={hex}
                      />
                    ))}
                    <span className="mxs-stage-monitor__font" style={{ color: hoveredItem.textColor, opacity: 0.72 }}>
                      {hoveredItem.brand || 'M Experience Studio'}
                    </span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Curated Exhibition Index */}
      <section className="mxs-gallery__exhibition" aria-label="Interactive Website Samples">
        <div className="mxs-container">
          {activeTab === 'films' ? (
            <>
              <div className="mxs-section-divider" style={{ marginTop: 0, paddingTop: 0, borderTop: 'none' }}>
                <span className="mxs-kicker" style={{ color: '#F59E0B' }}>
                  01–07 · EDITABLE TIMELINE CINEMATOGRAPHY · POSTER &amp; VIDEO EXPORT
                </span>
                <h2>Seven Editable Cinema &amp; Motion Design Films</h2>
              </div>

              <div className="mxs-showcase-grid">
                {MOTION_FILMS.map((film) => {
                  const isFocused = hoveredItem.id === film.id
                  return (
                    <article
                      key={film.id}
                      className={`mxs-card ${isFocused ? 'is-focused' : ''}`}
                      style={{ '--card-accent': film.accent }}
                      onMouseEnter={() => setHoveredItem(film)}
                      onFocus={() => setHoveredItem(film)}
                    >
                      <div
                        className="mxs-card__viewport"
                        role="button"
                        tabIndex={0}
                        onClick={() => onNavigatePath(film.path)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            onNavigatePath(film.path)
                          }
                        }}
                        aria-label={`Open ${film.title} editable motion film`}
                      >
                        <FilmPreviewThumb film={film} active={isFocused} />
                      </div>

                      <div className="mxs-card__bar">
                        <div className="mxs-card__title-row">
                          <div>
                            <h3 className="mxs-card__name">
                              <span>{film.title}</span>
                              <small>{film.category}</small>
                            </h3>
                            <p className="mxs-card__desc">{film.description}</p>
                          </div>
                          <span className="mxs-card__num">{film.number}</span>
                        </div>

                        <div className="mxs-card__tags">
                          {film.highlights.map((h) => (
                            <span key={h}>{h}</span>
                          ))}
                        </div>

                        <div className="mxs-card__actions">
                          <MagneticButton
                            type="button"
                            className="mxs-enter-btn"
                            style={{ background: film.accent, color: '#ffffff', borderColor: film.accent }}
                            onClick={() => onNavigatePath(film.path)}
                          >
                            <span>Open Film Studio</span>
                            <ArrowUpRight size={15} aria-hidden="true" />
                          </MagneticButton>
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            </>
          ) : null}

          {activeTab === 'campaigns' || activeTab === 'demos' ? (
            <>
              <div className="mxs-section-divider" style={{ marginTop: 0, paddingTop: 0, borderTop: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <span className="mxs-kicker" style={{ color: '#D9A773' }}>
                    {activeTab === 'campaigns'
                      ? '01–12 · SCROLL-SCRUBBED COMMERCIAL CAMPAIGNS (MP4 READY)'
                      : '01–12 · INDEPENDENT FULL-FUNCTION INDUSTRY WEBSITES'}
                  </span>
                  <h2>
                    {activeTab === 'campaigns'
                      ? 'Twelve Cinematic Commercial Campaigns'
                      : 'Twelve Premium Website Demonstrations'}
                  </h2>
                </div>
                <div className="mxs-gallery__tabs" style={{ marginTop: 0 }}>
                  <button
                    type="button"
                    className={`mxs-gallery__tab ${!sphereExplorer ? 'is-active' : ''}`}
                    onClick={() => setSphereExplorer(false)}
                  >
                    Editorial Grid
                  </button>
                  <button
                    type="button"
                    className={`mxs-gallery__tab ${sphereExplorer ? 'is-active' : ''}`}
                    onClick={() => setSphereExplorer(true)}
                  >
                    3D Fisheye Sphere
                  </button>
                </div>
              </div>

              {sphereExplorer ? (
                <div style={{ borderRadius: '24px', overflow: 'hidden', marginBottom: '2rem' }}>
                  <FisheyeLensGrid
                    title="M Experience Studio · 12 Experience Sphere"
                    subtitle="Drag or glide across all 12 independent websites. Click any magnified site to launch it immediately."
                    accent="#1D4ED8"
                    bg="#F8FAFC"
                    categories={['All', 'Commerce', 'Hospitality', 'Lifestyle']}
                    items={(activeTab === 'campaigns' ? COMMERCIAL_CAMPAIGNS : INDUSTRY_DEMOS).map((d) => ({
                      id: d.id,
                      title: `${d.number} · ${d.brand}`,
                      category: ['ecommerce', 'jewelry', 'automotive', 'real-estate', 'technology', 'perfume', 'fashion'].includes(d.id)
                        ? 'Commerce'
                        : ['resort-booking', 'restaurant', 'travel', 'events'].includes(d.id)
                          ? 'Hospitality'
                          : 'Lifestyle',
                      image: d.previewImage,
                      priceLabel: d.priceRange,
                      path: d.path,
                    }))}
                    onSelectItem={(item) => onNavigatePath(item.path)}
                  />
                </div>
              ) : (
              <div className="mxs-showcase-grid">
                {(activeTab === 'campaigns' ? COMMERCIAL_CAMPAIGNS : INDUSTRY_DEMOS).map((demo) => (
                  <article
                    key={demo.id}
                    className={`mxs-card ${hoveredItem.id === demo.id ? 'is-focused' : ''}`}
                    style={{ '--card-accent': demo.accent }}
                    onMouseEnter={() => setHoveredItem(demo)}
                    onFocus={() => setHoveredItem(demo)}
                  >
                    <div
                      className="mxs-card__viewport"
                      role="button"
                      tabIndex={0}
                      onClick={() => onNavigatePath(demo.path)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          onNavigatePath(demo.path)
                        }
                      }}
                      aria-label={`Enter ${demo.title} website`}
                    >
                      <LiveMiniPreview id={demo.id} previewImage={demo.previewImage} />
                    </div>

                    <div className="mxs-card__bar">
                      <div className="mxs-card__title-row">
                        <div>
                          <h3 className="mxs-card__name">
                            <span>{demo.brand}</span>
                            <small>{demo.category}</small>
                          </h3>
                          <p className="mxs-card__desc">{demo.description}</p>
                        </div>
                        <span className="mxs-card__num">{demo.number}</span>
                      </div>

                      <div className="mxs-card__tags">
                        {demo.highlights.map((h) => (
                          <span key={h}>{h}</span>
                        ))}
                      </div>

                      <div className="mxs-card__actions">
                        <MagneticButton
                          type="button"
                          className="mxs-enter-btn"
                          style={{ background: demo.accent, color: demo.lightChrome ? '#ffffff' : '#09090b', borderColor: demo.accent }}
                          onClick={() => onNavigatePath(demo.path)}
                        >
                          <span>Enter Website</span>
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </MagneticButton>

                        <button
                          type="button"
                          className="mxs-preview-btn"
                          onClick={() =>
                            setPreviewWorld({
                              ...demo,
                              isIndustryDemo: true,
                              theme: demo.category,
                              headline: `${demo.brand} — ${demo.category}`,
                              tagline: demo.description,
                            })
                          }
                        >
                          <Eye size={14} aria-hidden="true" />
                          <span>Preview</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              )}
            </>
          ) : null}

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
                  const isSelected = hoveredItem.id === world.id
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
                      onMouseEnter={() => setHoveredItem(world)}
                      onFocus={() => setHoveredItem(world)}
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
                {previewWorld.isIndustryDemo ? (
                  <LiveMiniPreview id={previewWorld.id} previewImage={previewWorld.previewImage} />
                ) : (
                  <img src={previewWorld.previewImage} alt={previewWorld.title} />
                )}
                <div
                  className="mxs-preview-modal__scrim"
                  style={{
                    background: `linear-gradient(180deg, transparent 42%, ${previewWorld.surface} 100%)`,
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
