import { lazy, Suspense, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Plus } from 'lucide-react'
import { SERVICES_DATA } from '../data/studioData'
import { useReducedMotion } from '../hooks/useReducedMotion'

const ServiceOrb3D = lazy(() => import('./ServiceOrb3D'))

export default function ServicesSection({ onSelectService }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const prefersReducedMotion = useReducedMotion()
  const activeService = SERVICES_DATA[activeIndex]

  return (
    <section id="services" className="services-3d" aria-labelledby="services-heading">
      <div className="mx-container">
        <div className="services-3d__head">
          <div>
            <span className="mx-eyebrow">Capabilities — 08 Disciplines</span>
            <h2 id="services-heading" className="services-3d__title">
              Engineered With Depth.
              <br />
              <em>Designed To Stay.</em>
            </h2>
          </div>

          <p className="services-3d__lead">
            Hover or click any discipline to transform the 3D studio sculpture and inspect how we
            approach every build from software to film.
          </p>
        </div>

        <div className="services-3d__layout">
          {/* Smooth Curved Capability Cards */}
          <div className="srv-pill-list" role="list">
            {SERVICES_DATA.map((service, idx) => {
              const isActive = idx === activeIndex
              return (
                <article
                  key={service.id}
                  role="listitem"
                  className={`srv-card-row ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                >
                  <button
                    type="button"
                    className="srv-card-row__trigger"
                    aria-expanded={isActive}
                    onClick={() => setActiveIndex(idx)}
                    data-cursor="EXPLORE"
                  >
                    <span className="srv-card-row__num">{service.number}</span>
                    <span>
                      <span className="srv-card-row__name">{service.title}</span>
                      <span className="srv-card-row__tag">{service.tagline}</span>
                    </span>
                    <span className="srv-card-row__plus" aria-hidden="true">
                      <Plus size={16} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive ? (
                      <motion.div
                        key="details"
                        className="srv-card-row__expand"
                        initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="srv-card-row__desc">{service.description}</p>
                        <div className="srv-card-row__chips">
                          {service.deliverables.map((item) => (
                            <span key={item} className="srv-pill-chip">
                              {item}
                            </span>
                          ))}
                        </div>
                        <button
                          type="button"
                          className="srv-card-row__cta"
                          onClick={() => onSelectService(service)}
                        >
                          <span>Inspect Full Scope</span>
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </button>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </article>
              )
            })}
          </div>

          {/* Sticky Live Morphing Three.js 3D Sculpture Stage */}
          <aside className="srv-3d-stage" aria-live="polite" aria-label="Interactive 3D capability visual">
            <div className="srv-3d-stage__canvas">
              <span className="srv-3d-stage__badge">
                {activeService.number} · {activeService.shortTitle}
              </span>
              {!prefersReducedMotion ? (
                <Suspense fallback={null}>
                  <ServiceOrb3D activeIndex={activeIndex} />
                </Suspense>
              ) : null}
            </div>

            <div className="srv-3d-stage__body">
              <h3>{activeService.title}</h3>
              <p>{activeService.approach}</p>
              <button
                type="button"
                className="mx-btn mx-btn--terracotta"
                onClick={() => onSelectService(activeService)}
              >
                <span>Open Service Brief</span>
                <ArrowUpRight size={15} className="btn-arrow" aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
