import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Film, Info } from 'lucide-react'
import { PORTFOLIO_CATEGORIES, PORTFOLIO_PROJECTS } from '../data/studioData'
import { useReducedMotion } from '../hooks/useReducedMotion'

export default function PortfolioSection({ onSelectProject }) {
  const reelTrackRef = useRef(null)
  const dragStateRef = useRef({ active: false, startX: 0, scrollLeft: 0, dragged: false })

  const [activeCategory, setActiveCategory] = useState('All')
  const [isDragging, setIsDragging] = useState(false)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const prefersReducedMotion = useReducedMotion()

  const featuredProject = PORTFOLIO_PROJECTS[0]

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO_PROJECTS.slice(1)
    return PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  const updateReelButtons = useCallback(() => {
    const track = reelTrackRef.current
    if (!track) return
    setCanScrollLeft(track.scrollLeft > 4)
    setCanScrollRight(track.scrollLeft + track.clientWidth < track.scrollWidth - 4)
  }, [])

  useEffect(() => {
    updateReelButtons()
    window.addEventListener('resize', updateReelButtons)
    return () => window.removeEventListener('resize', updateReelButtons)
  }, [updateReelButtons])

  const scrollReelBy = useCallback((direction) => {
    const track = reelTrackRef.current
    if (!track) return
    const step = Math.max(320, Math.round(track.clientWidth * 0.72))
    track.scrollBy({ left: direction * step, behavior: 'smooth' })
  }, [])

  // Allow Left/Right arrow keys to scroll the moodboard reel whenever it is visible in viewport
  useEffect(() => {
    const onGlobalKey = (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      const tag = document.activeElement?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      const track = reelTrackRef.current
      if (!track) return
      const rect = track.getBoundingClientRect()
      const inView = rect.top < window.innerHeight && rect.bottom > 0
      if (!inView) return
      e.preventDefault()
      scrollReelBy(e.key === 'ArrowRight' ? 1 : -1)
    }
    window.addEventListener('keydown', onGlobalKey)
    return () => window.removeEventListener('keydown', onGlobalKey)
  }, [scrollReelBy])

  // Mouse drag-to-scroll horizontally
  const handleReelPointerDown = (e) => {
    if (e.pointerType === 'touch') return
    const track = reelTrackRef.current
    if (!track) return
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: track.scrollLeft,
      dragged: false,
    }
    setIsDragging(true)
  }

  const handleReelPointerMove = (e) => {
    const state = dragStateRef.current
    const track = reelTrackRef.current
    if (!state.active || !track) return
    const dx = e.clientX - state.startX
    if (Math.abs(dx) > 6) state.dragged = true
    track.scrollLeft = state.scrollLeft - dx
  }

  const endReelDrag = () => {
    if (!dragStateRef.current.active) return
    dragStateRef.current.active = false
    setIsDragging(false)
    updateReelButtons()
  }

  // Allow Shift+Wheel or horizontal trackpad scroll on the reel smoothly without blocking vertical scroll
  const handleReelWheel = (e) => {
    const track = reelTrackRef.current
    if (!track) return
    if (e.shiftKey && Math.abs(e.deltaY) > 0) {
      e.preventDefault()
      track.scrollLeft += e.deltaY
    }
  }

  const handleReelKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      scrollReelBy(1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      scrollReelBy(-1)
    }
  }

  return (
    <section id="work" className="mx-section portfolio" aria-labelledby="portfolio-heading">
      <div className="mx-container">
        <div className="portfolio__header">
          <div>
            <span className="mx-eyebrow">Cinematic Portfolio — Selected Work</span>
            <h2 id="portfolio-heading" className="mx-heading" style={{ marginTop: '1rem' }}>
              Selected Works.
              <br />
              <span className="mx-serif-italic" style={{ color: 'var(--accent)' }}>
                Stories in Motion.
              </span>
            </h2>
          </div>

          <div
            className="portfolio__demo-note"
            role="note"
            style={{ maxWidth: '560px', borderRadius: '14px', lineHeight: 1.5 }}
          >
            <Info size={16} color="var(--accent)" style={{ flexShrink: 0 }} aria-hidden="true" />
            <span>
              <strong>Transparent Archive Notice:</strong> All visuals below are credited Indian
              mood references—not photos shot or stories published by Mexperience Studio. Our
              original client works will replace these as commissions release.
            </span>
          </div>
        </div>

        {/* Category Filters */}
        <div className="portfolio__filters" role="tablist" aria-label="Filter portfolio by category">
          {PORTFOLIO_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`filter-pill ${activeCategory === category ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Full-Width Featured Cinematic Direction (when viewing All) */}
        {activeCategory === 'All' ? (
          <article
            className="portfolio__feature glow-border"
            onClick={() => onSelectProject(featuredProject)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onSelectProject(featuredProject)
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`Open creative direction: ${featuredProject.title}`}
            data-cursor="EXPLORE"
          >
            <div className="portfolio__feature-media">
              <img
                src={featuredProject.image}
                alt={featuredProject.imageAlt}
                loading="lazy"
                decoding="async"
              />
              <div className="portfolio__feature-scrim">
                <div className="portfolio__badges">
                  <span className="mx-badge">{featuredProject.category}</span>
                  <span className="mx-badge">{featuredProject.location}</span>
                  <span className="mx-badge mx-badge--demo">Mood Reference · Archive Opening</span>
                </div>

                <div className="portfolio__feature-content">
                  <h3 className="portfolio__feature-title">{featuredProject.title}</h3>
                  <p className="mx-lead" style={{ fontSize: '1.02rem', marginBottom: '0.65rem' }}>
                    {featuredProject.shortDescription}
                  </p>
                  <p style={{ fontSize: '0.74rem', color: 'rgba(255,255,255,0.58)', marginBottom: '1.15rem' }}>
                    {featuredProject.credit}
                  </p>
                  <span className="service-row__cta">
                    <span>Explore Creative Direction</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>
          </article>
        ) : null}

        {/* Asymmetric Editorial Gallery */}
        <motion.div layout className="portfolio__grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const layoutClass =
                activeCategory === 'All'
                  ? idx % 2 === 0
                    ? 'work-card--wide'
                    : 'work-card--narrow'
                  : ''
              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.48, ease: [0.19, 1, 0.22, 1] }}
                  className={`work-card ${layoutClass}`}
                  onClick={() => onSelectProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      onSelectProject(project)
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`View creative direction ${project.title}`}
                  data-cursor="OPEN"
                >
                  <div className="work-card__media glow-border">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="work-card__hover-frame">
                      <span className="mx-badge">{project.category}</span>
                      <span className="mx-badge mx-badge--demo">Mood Ref · Not Our Shot</span>
                    </div>
                  </div>

                  <div className="work-card__info">
                    <div>
                      <h3 className="work-card__title">{project.title}</h3>
                      <p style={{ fontSize: '0.92rem', color: 'var(--muted)', marginTop: '0.3rem' }}>
                        {project.shortDescription}
                      </p>
                      <p style={{ fontSize: '0.73rem', color: 'var(--muted)', marginTop: '0.45rem' }}>
                        {project.location} · {project.credit}
                      </p>
                    </div>
                    <span className="work-card__year">{project.year}</span>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Horizontal Scrolling Filmstrip Reel (Arrows, Drag, Trackpad, Shift+Wheel, Keyboard) */}
      <div className="portfolio-reel-wrap">
        <div className="mx-container">
          <div className="portfolio-reel__top">
            <span className="mx-eyebrow">
              <Film size={14} aria-hidden="true" />
              Indian Atmospheric Moodboard Reel
            </span>

            <div className="portfolio-reel__controls">
              <span
                style={{
                  fontSize: '0.72rem',
                  letterSpacing: '0.16em',
                  color: 'var(--muted)',
                  textTransform: 'uppercase',
                  marginRight: '0.35rem',
                }}
              >
                Drag, swipe, or use arrows
              </span>
              <button
                type="button"
                className="reel-nav-btn"
                onClick={() => scrollReelBy(-1)}
                disabled={!canScrollLeft}
                aria-label="Scroll moodboard reel left"
              >
                <ArrowLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="reel-nav-btn"
                onClick={() => scrollReelBy(1)}
                disabled={!canScrollRight}
                aria-label="Scroll moodboard reel right"
              >
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={reelTrackRef}
            className={`portfolio-reel__track ${isDragging ? 'is-dragging' : ''}`}
            tabIndex={0}
            role="region"
            aria-label="Horizontally scrollable Indian moodboard reel"
            onScroll={updateReelButtons}
            onPointerDown={handleReelPointerDown}
            onPointerMove={handleReelPointerMove}
            onPointerUp={endReelDrag}
            onPointerCancel={endReelDrag}
            onPointerLeave={endReelDrag}
            onWheel={handleReelWheel}
            onKeyDown={handleReelKeyDown}
          >
            {PORTFOLIO_PROJECTS.map((project, idx) => (
              <article
                key={`reel-${project.id}`}
                className="reel-card"
                onClick={() => {
                  if (dragStateRef.current.dragged) {
                    dragStateRef.current.dragged = false
                    return
                  }
                  onSelectProject(project)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onSelectProject(project)
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Inspect moodboard item ${project.title}`}
                data-cursor="DRAG"
              >
                <div className="reel-card__media">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="reel-card__play">REF 0{idx + 1} · {project.location}</span>
                </div>
                <div className="reel-card__body">
                  <div className="reel-card__meta">
                    <span>{project.category}</span>
                    <span>MOOD REFERENCE</span>
                  </div>
                  <h3 className="reel-card__title">{project.title}</h3>
                  <p className="reel-card__desc">{project.shortDescription}</p>
                  <p style={{ fontSize: '0.7rem', color: 'var(--muted)', marginTop: '0.55rem' }}>
                    {project.credit}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
