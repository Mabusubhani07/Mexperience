import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { RotateCcw, Sparkles, X } from 'lucide-react'
import ExperienceShell from '../components/ExperienceShell'
import { getExperienceBySlug } from '../samplesData'

const LOOKBOOK_CHAPTERS = [
  {
    id: 'look-01',
    num: 'LOOK 01',
    title: 'Sandstone Silhouette',
    season: 'Atelier Couture · Chapter I',
    fabric: 'Hand-loomed raw tussar silk, architectural pleating, warm gold thread.',
    image: '/media/india-jaisalmer-cinema.webp',
    mood: 'Sculpted drape catching late afternoon light across carved stone.',
  },
  {
    id: 'look-02',
    num: 'LOOK 02',
    title: 'Monsoon Nocturne',
    season: 'Atelier Couture · Chapter II',
    fabric: 'Midnight obsidian velvet, bias-cut collar, liquid satin lining.',
    image: '/media/india-kolkata-rain.webp',
    mood: 'After-hours evening wear designed for rain-lit boulevards.',
  },
  {
    id: 'look-03',
    num: 'LOOK 03',
    title: 'Winter Mist Ivory',
    season: 'Atelier Couture · Chapter III',
    fabric: 'Unbleached khadi wool, hand-rolled lapels, pearl-shell closures.',
    image: '/media/india-taj-mist.webp',
    mood: 'Minimal monochrome restraint emerging out of morning haze.',
  },
  {
    id: 'look-04',
    num: 'LOOK 04',
    title: 'Amber Dusk',
    season: 'Atelier Couture · Chapter IV',
    fabric: 'Burnished bronze organza layered over matte charcoal crepe.',
    image: '/media/india-udaipur-pichola.webp',
    mood: 'Weightless evening movement inspired by twilight reflections.',
  },
]

export default function Exp01GrandEntrance({ onNavigatePath }) {
  const experience = getExperienceBySlug('grand-entrance')
  const [curtainsOpen, setCurtainsOpen] = useState(false)
  const [activeLook, setActiveLook] = useState(null)
  const [spot, setSpot] = useState({ x: 50, y: 40 })

  useEffect(() => {
    const t = window.setTimeout(() => setCurtainsOpen(true), 420)
    return () => window.clearTimeout(t)
  }, [])

  const replayCurtains = () => {
    setCurtainsOpen(false)
    window.setTimeout(() => setCurtainsOpen(true), 450)
  }

  return (
    <ExperienceShell experience={experience} onNavigatePath={onNavigatePath}>
      <div
        className="mxs-exp01"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          setSpot({
            x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100,
            y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100,
          })
        }}
      >
        {/* Opening Velvet Curtains */}
        <div className={`mxs-exp01__curtains ${curtainsOpen ? 'is-open' : ''}`} aria-hidden="true">
          <div className="mxs-exp01__drape mxs-exp01__drape--left" />
          <div className="mxs-exp01__drape mxs-exp01__drape--right" />
        </div>

        {/* Dramatic Hero Stage */}
        <section className="mxs-exp01__hero">
          <div
            className="mxs-exp01__spotlight"
            style={{
              background: `radial-gradient(circle at ${spot.x}% ${spot.y}%, rgba(217, 167, 115, 0.28), transparent 44%)`,
            }}
            aria-hidden="true"
          />
          <img
            src="/media/india-jaisalmer-cinema.webp"
            alt="Couture architectural backdrop"
            className="mxs-exp01__hero-bg"
          />
          <div className="mxs-exp01__hero-veil" aria-hidden="true" />

          <div className="mxs-container mxs-exp01__hero-content">
            <span className="mxs-exp01__kicker">
              <Sparkles size={13} /> MAISON AURELIA · HAUTE COUTURE ARCHIVE
            </span>
            <h1 className="mxs-exp01__title">
              The Grand
              <br />
              <span className="mxs-serif-italic">Entrance.</span>
            </h1>
            <p className="mxs-exp01__lead">
              Silence before the spotlight. Tailored silhouettes shaped from shadow, raw silk, and
              theatrical restraint.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1.75rem' }}>
              <a href="#exp01-lookbook" className="mxs-exp01__btn">
                Explore The Lookbook
              </a>
              <button type="button" className="mxs-chrome-pill" onClick={replayCurtains}>
                <RotateCcw size={14} />
                <span>Replay Velvet Curtain</span>
              </button>
            </div>
          </div>
        </section>

        {/* Editorial Lookbook Chapters */}
        <section id="exp01-lookbook" className="mxs-exp01__lookbook">
          <div className="mxs-container">
            <div className="mxs-exp01__section-head">
              <span className="mxs-exp01__kicker">AUTUMN / WINTER COLLECTION</span>
              <h2>Four Studies in Light &amp; Drape</h2>
            </div>

            <div className="mxs-exp01__grid">
              {LOOKBOOK_CHAPTERS.map((look, i) => (
                <motion.article
                  key={look.id}
                  className={`mxs-exp01__card ${i % 2 === 1 ? 'is-offset' : ''}`}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
                  onClick={() => setActiveLook(look)}
                >
                  <div className="mxs-exp01__card-img">
                    <img src={look.image} alt={look.title} loading="lazy" />
                  </div>
                  <div className="mxs-exp01__card-meta">
                    <span>{look.num}</span>
                    <span>{look.season}</span>
                  </div>
                  <h3>{look.title}</h3>
                  <p>{look.mood}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Lookbook Inspection Overlay */}
        <AnimatePresence>
          {activeLook ? (
            <motion.div
              className="mxs-preview-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveLook(null)}
            >
              <motion.div
                className="mxs-preview-modal"
                style={{ background: '#160D10', color: '#F8EFE6', borderColor: '#D9A77355' }}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 18 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="mxs-preview-modal__close"
                  onClick={() => setActiveLook(null)}
                  aria-label="Close lookbook detail"
                >
                  <X size={18} />
                </button>
                <div className="mxs-preview-modal__hero">
                  <img src={activeLook.image} alt={activeLook.title} />
                </div>
                <div className="mxs-preview-modal__body">
                  <span style={{ color: '#D9A773', letterSpacing: '0.22em', fontSize: '0.72rem' }}>
                    {activeLook.num} · {activeLook.season}
                  </span>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '2.4rem', marginTop: '0.4rem' }}>
                    {activeLook.title}
                  </h3>
                  <p style={{ marginTop: '0.8rem', opacity: 0.85 }}>{activeLook.mood}</p>
                  <p style={{ marginTop: '0.75rem', fontSize: '0.92rem', color: '#D9A773' }}>
                    Atelier Notes: {activeLook.fabric}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </ExperienceShell>
  )
}
