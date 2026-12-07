import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react'
import ExperienceShell from '../components/ExperienceShell'
import { getExperienceBySlug } from '../samplesData'

const ARCH_PROJECTS = [
  {
    id: 'mist-pavilion',
    num: '01',
    title: 'Pavilion in Morning Mist',
    location: 'Agra · Spatial Study',
    area: '1,420 m²',
    material: 'Makrana Marble & Lime Plaster',
    image: '/media/india-taj-mist.webp',
    story:
      'Symmetry softened by winter fog—demonstrating how axial proportion dissolves into atmosphere at dawn.',
  },
  {
    id: 'sandstone-passage',
    num: '02',
    title: 'The Carved Sandstone Passage',
    location: 'Jaisalmer · Desert Urbanism',
    area: '880 m²',
    material: 'Hand-Chiseled Yellow Sandstone',
    image: '/media/india-jaisalmer-cinema.webp',
    story:
      'Narrow shaded corridors engineered over centuries to cool desert winds while painting geometric sunbeams across stone.',
  },
  {
    id: 'belvedere-colonnade',
    num: '03',
    title: 'Belvedere Archive Hall',
    location: 'Kolkata · Civic Heritage',
    area: '4,600 m²',
    material: 'Lime Stucco & Louvered Teak',
    image: '/media/india-kolkata-library.webp',
    story:
      'Tall rhythmic arched verandas filter tropical glare into quiet reading rooms built to outlast generations.',
  },
  {
    id: 'waterfront-steps',
    num: '04',
    title: 'Threshold of River Steps',
    location: 'Varanasi · Edge Architecture',
    area: '2,100 m²',
    material: 'Chunar Stone Terraces',
    image: '/media/india-varanasi-ghat.webp',
    story:
      'Stepped amphitheaters meeting shifting river levels—where architecture becomes public ritual at sunrise.',
  },
  {
    id: 'horizon-retreat',
    num: '05',
    title: 'Highland Cloud Observatory',
    location: 'Western Ghats · Topography',
    area: '640 m²',
    material: 'Basalt Stone & Corten Steel',
    image: '/media/india-kerala-mist.webp',
    story:
      'Cantilevered viewing decks resting lightly along ridge contours above an endless sea of morning mist.',
  },
]

export default function Exp04AtelierArchitecture({ onNavigatePath }) {
  const experience = getExperienceBySlug('atelier')
  const trackRef = useRef(null)
  const [expanded, setExpanded] = useState(null)

  const scrollTrack = (dir) => {
    const el = trackRef.current
    if (!el) return
    el.scrollBy({ left: dir * Math.max(360, el.clientWidth * 0.7), behavior: 'smooth' })
  }

  return (
    <ExperienceShell experience={experience} onNavigatePath={onNavigatePath} light>
      <div className="mxs-exp04">
        {/* Full-Bleed Minimalist Architecture Hero */}
        <section className="mxs-exp04__hero">
          <img
            src="/media/india-taj-mist.webp"
            alt="Minimalist architectural monument in morning mist"
            className="mxs-exp04__hero-img"
          />
          <div className="mxs-exp04__hero-scrim" />
          <div className="mxs-container mxs-exp04__hero-inner">
            <span className="mxs-exp04__kicker">ATELIER ARCHITECTURE · MONOGRAPH NO. 04</span>
            <h1 className="mxs-exp04__title">
              Light Carves
              <br />
              <span className="mxs-serif-italic">Silence Into Stone.</span>
            </h1>
            <div className="mxs-exp04__hero-metrics">
              <div>
                <span>ELEVATION</span>
                <strong>27°10&apos;N · 78°02&apos;E</strong>
              </div>
              <div>
                <span>PHILOSOPHY</span>
                <strong>Climate · Material · Stillness</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Horizontal Architectural Project Gallery */}
        <section className="mxs-exp04__gallery">
          <div className="mxs-container">
            <div className="mxs-exp04__bar">
              <div>
                <span className="mxs-exp04__kicker" style={{ color: '#8C6D4F' }}>
                  SPATIAL ARCHIVE · HORIZONTAL MONOGRAPH
                </span>
                <h2>Selected Architectural Studies</h2>
              </div>

              <div className="mxs-exp04__arrows">
                <button
                  type="button"
                  className="mxs-exp04__arrow-btn"
                  onClick={() => scrollTrack(-1)}
                  aria-label="Scroll architecture gallery left"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  className="mxs-exp04__arrow-btn"
                  onClick={() => scrollTrack(1)}
                  aria-label="Scroll architecture gallery right"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            <div ref={trackRef} className="mxs-exp04__track">
              {ARCH_PROJECTS.map((proj) => (
                <article
                  key={proj.id}
                  className="mxs-exp04__card"
                  onClick={() => setExpanded(proj)}
                >
                  <div className="mxs-exp04__card-media">
                    <img src={proj.image} alt={proj.title} loading="lazy" />
                    <span className="mxs-exp04__expand-pill">
                      <Maximize2 size={13} /> Expand
                    </span>
                  </div>
                  <div className="mxs-exp04__card-info">
                    <div className="mxs-exp04__card-head">
                      <span>{proj.num} · {proj.location}</span>
                      <span>{proj.area}</span>
                    </div>
                    <h3>{proj.title}</h3>
                    <p>{proj.story}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Expanding Architectural Lightbox */}
        <AnimatePresence>
          {expanded ? (
            <motion.div
              className="mxs-preview-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setExpanded(null)}
            >
              <motion.div
                className="mxs-preview-modal"
                style={{ background: '#EFEAE1', color: '#1E1C19', borderColor: '#8C6D4F66' }}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="mxs-preview-modal__close"
                  onClick={() => setExpanded(null)}
                  aria-label="Close architectural study"
                >
                  <X size={18} />
                </button>
                <div className="mxs-preview-modal__hero">
                  <img src={expanded.image} alt={expanded.title} />
                </div>
                <div className="mxs-preview-modal__body">
                  <span style={{ color: '#8C6D4F', letterSpacing: '0.2em', fontSize: '0.74rem' }}>
                    STUDY {expanded.num} · {expanded.location}
                  </span>
                  <h3 style={{ fontFamily: 'var(--font-editorial)', fontSize: '2.6rem', marginTop: '0.35rem' }}>
                    {expanded.title}
                  </h3>
                  <p style={{ marginTop: '0.75rem', opacity: 0.85 }}>{expanded.story}</p>
                  <div style={{ display: 'flex', gap: '2rem', marginTop: '1.25rem', fontSize: '0.86rem' }}>
                    <div>
                      <strong style={{ display: 'block', color: '#8C6D4F' }}>FOOTPRINT</strong>
                      {expanded.area}
                    </div>
                    <div>
                      <strong style={{ display: 'block', color: '#8C6D4F' }}>PRIMARY MATERIAL</strong>
                      {expanded.material}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </ExperienceShell>
  )
}
