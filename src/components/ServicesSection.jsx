import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Plus } from 'lucide-react'
import { SERVICES_DATA } from '../data/studioData'
import { useReducedMotion } from '../hooks/useReducedMotion'

export default function ServicesSection({ onSelectService }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  const activeService = SERVICES_DATA[activeIndex]

  return (
    <section id="services" className="mx-section services" aria-labelledby="services-heading">
      {/* Dynamic Animated Ambient Wash reacting to active service */}
      <div
        className="services__ambient"
        style={{
          background: `radial-gradient(circle at 78% 36%, ${activeService.mood}, transparent 54%)`,
        }}
        aria-hidden="true"
      />

      <div className="mx-container">
        <div className="services__header">
          <div>
            <span className="mx-eyebrow">Services — What We Create</span>
            <h2 id="services-heading" className="mx-heading" style={{ marginTop: '1rem' }}>
              Eight Disciplines.
              <br />
              <span className="mx-serif-italic" style={{ color: 'var(--accent)' }}>
                Singular Craft.
              </span>
            </h2>
          </div>

          <p className="mx-lead" style={{ maxWidth: '46ch' }}>
            From literary manuscripts and editorial journalism to fine-art photography, cinema
            production, and experimental direction—explore each discipline below.
          </p>
        </div>

        <div className="services__layout">
          {/* Interactive Oversized Services List */}
          <div className="services__list" role="list">
            {SERVICES_DATA.map((service, idx) => {
              const isActive = idx === activeIndex
              return (
                <article
                  key={service.id}
                  role="listitem"
                  className={`service-row ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                >
                  <button
                    type="button"
                    className="service-row__trigger"
                    aria-expanded={isActive}
                    onClick={() => setActiveIndex(idx)}
                    data-cursor="EXPLORE"
                  >
                    <span className="service-row__num">{service.number}</span>
                    <span className="service-row__title-wrap">
                      <span className="service-row__title">{service.title}</span>
                      <span className="service-row__tagline">{service.tagline}</span>
                    </span>
                    <span className="service-row__icon" aria-hidden="true">
                      <Plus size={18} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive ? (
                      <motion.div
                        key="details"
                        className="service-row__expand"
                        initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
                      >
                        <div className="service-row__mobile-img">
                          <img
                            src={service.image}
                            alt={service.imageAlt}
                            loading="lazy"
                            decoding="async"
                          />
                        </div>

                        <p className="service-row__desc">{service.description}</p>

                        <div className="service-row__chips" aria-label={`${service.title} capabilities`}>
                          {service.deliverables.map((item) => (
                            <span key={item} className="service-chip">
                              {item}
                            </span>
                          ))}
                        </div>

                        <button
                          type="button"
                          className="service-row__cta"
                          onClick={() => onSelectService(service)}
                        >
                          <span>Explore Service</span>
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </button>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </article>
              )
            })}
          </div>

          {/* Sticky Cinematic Visual Stage (Desktop) */}
          <aside className="services__stage" aria-live="polite" aria-label="Selected service visual showcase">
            <div
              className="services__stage-frame glow-border"
              onClick={() => onSelectService(activeService)}
              style={{ cursor: 'pointer' }}
              data-cursor="INSPECT"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeService.id}
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.09, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.65, ease: [0.19, 1, 0.22, 1] }}
                  loading="lazy"
                  decoding="async"
                />
              </AnimatePresence>

              <div className="services__stage-overlay">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', alignItems: 'flex-start' }}>
                  <span className="services__stage-badge">
                    Discipline {activeService.number} / 08
                  </span>
                  <span
                    style={{
                      fontSize: '0.68rem',
                      color: 'rgba(255,255,255,0.62)',
                      background: 'rgba(8,8,8,0.62)',
                      padding: '0.28rem 0.65rem',
                      borderRadius: '999px',
                      border: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    Mood Ref: {activeService.imageLocation} · Photo: {activeService.imageCredit}
                  </span>
                </div>

                <div className="services__stage-info">
                  <h3>{activeService.title}</h3>
                  <p>{activeService.description}</p>
                  <button
                    type="button"
                    className="mx-btn mx-btn--primary"
                    onClick={(e) => {
                      e.stopPropagation()
                      onSelectService(activeService)
                    }}
                  >
                    <span>Explore Service</span>
                    <ArrowUpRight size={16} className="btn-arrow" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
