import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Plus } from 'lucide-react'
import { SERVICES_DATA } from '../data/studioData'
import { useReducedMotion } from '../hooks/useReducedMotion'

function ServiceArtwork({ id }) {
  switch (id) {
    case 'web-software':
      return (
        <svg className="srv-stage__svg" viewBox="0 0 240 180" fill="none">
          <rect x="16" y="18" width="208" height="144" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="16" y1="42" x2="224" y2="42" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
          <circle cx="30" cy="30" r="3" fill="#FF3B1D" />
          <circle cx="42" cy="30" r="3" fill="rgba(255,255,255,0.4)" />
          <circle cx="54" cy="30" r="3" fill="rgba(255,255,255,0.22)" />
          <rect x="30" y="56" width="76" height="90" stroke="#FF3B1D" strokeWidth="1.5" />
          <rect x="120" y="56" width="88" height="38" fill="rgba(255,255,255,0.08)" stroke="#ffffff" strokeWidth="1" />
          <rect x="120" y="106" width="88" height="40" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
          <line x1="42" y1="74" x2="92" y2="74" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="42" y1="90" x2="82" y2="90" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
          <line x1="42" y1="106" x2="90" y2="106" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
        </svg>
      )
    case 'interactive-3d':
      return (
        <svg className="srv-stage__svg" viewBox="0 0 240 180" fill="none">
          <ellipse cx="120" cy="90" rx="86" ry="30" transform="rotate(-22 120 90)" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
          <ellipse cx="120" cy="90" rx="86" ry="30" transform="rotate(22 120 90)" stroke="#FF3B1D" strokeWidth="1.5" />
          <polygon points="120,26 176,58 176,122 120,154 64,122 64,58" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="120" y1="26" x2="120" y2="154" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
          <line x1="64" y1="58" x2="176" y2="122" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
          <line x1="176" y1="58" x2="64" y2="122" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
          <circle cx="120" cy="90" r="8" fill="#FF3B1D" />
        </svg>
      )
    case 'content-writing':
      return (
        <svg className="srv-stage__svg" viewBox="0 0 240 180" fill="none">
          <rect x="44" y="16" width="152" height="148" stroke="#ffffff" strokeWidth="1.5" />
          <rect x="64" y="38" width="44" height="6" fill="#FF3B1D" />
          <line x1="64" y1="62" x2="176" y2="62" stroke="#ffffff" strokeWidth="2" />
          <line x1="64" y1="78" x2="162" y2="78" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
          <line x1="64" y1="94" x2="172" y2="94" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
          <line x1="64" y1="110" x2="138" y2="110" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
          <line x1="64" y1="136" x2="112" y2="136" stroke="#FF3B1D" strokeWidth="1.5" />
        </svg>
      )
    case 'video-editing':
      return (
        <svg className="srv-stage__svg" viewBox="0 0 240 180" fill="none">
          <rect x="18" y="28" width="204" height="72" stroke="#ffffff" strokeWidth="1.5" />
          <polygon points="108,50 142,64 108,78" stroke="#FF3B1D" strokeWidth="1.6" fill="rgba(255,59,29,0.2)" />
          <rect x="18" y="114" width="66" height="14" fill="rgba(255,255,255,0.22)" />
          <rect x="90" y="114" width="84" height="14" fill="#FF3B1D" />
          <rect x="180" y="114" width="42" height="14" fill="rgba(255,255,255,0.22)" />
          <rect x="18" y="136" width="110" height="12" fill="rgba(255,255,255,0.12)" />
          <rect x="134" y="136" width="88" height="12" fill="rgba(255,255,255,0.12)" />
          <line x1="126" y1="106" x2="126" y2="158" stroke="#ffffff" strokeWidth="2" />
        </svg>
      )
    case 'short-film-scriptwriting':
      return (
        <svg className="srv-stage__svg" viewBox="0 0 240 180" fill="none">
          <rect x="16" y="42" width="208" height="96" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="16" y1="56" x2="224" y2="56" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          <line x1="16" y1="124" x2="224" y2="124" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          <circle cx="120" cy="90" r="24" stroke="#FF3B1D" strokeWidth="1.5" />
          <line x1="120" y1="58" x2="120" y2="122" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <line x1="88" y1="90" x2="152" y2="90" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
        </svg>
      )
    case 'books-literary':
      return (
        <svg className="srv-stage__svg" viewBox="0 0 240 180" fill="none">
          <path d="M120 34 C94 24 56 26 32 38 L32 146 C56 134 94 132 120 144 C146 132 184 134 208 146 L208 38 C184 26 146 24 120 34 Z" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="120" y1="34" x2="120" y2="144" stroke="#FF3B1D" strokeWidth="1.6" />
          <line x1="50" y1="60" x2="102" y2="58" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
          <line x1="50" y1="78" x2="102" y2="76" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
          <line x1="138" y1="58" x2="190" y2="60" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
          <line x1="138" y1="76" x2="190" y2="78" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
        </svg>
      )
    case 'photography':
      return (
        <svg className="srv-stage__svg" viewBox="0 0 240 180" fill="none">
          <circle cx="120" cy="90" r="64" stroke="#ffffff" strokeWidth="1.5" />
          <circle cx="120" cy="90" r="40" stroke="#FF3B1D" strokeWidth="1.5" strokeDasharray="6 6" />
          <circle cx="120" cy="90" r="14" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="36" y1="90" x2="56" y2="90" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="184" y1="90" x2="204" y2="90" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="120" y1="10" x2="120" y2="26" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="120" y1="154" x2="120" y2="170" stroke="#ffffff" strokeWidth="1.5" />
        </svg>
      )
    default:
      return (
        <svg className="srv-stage__svg" viewBox="0 0 240 180" fill="none">
          <rect x="46" y="24" width="148" height="132" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <circle cx="120" cy="90" r="52" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="46" y1="90" x2="194" y2="90" stroke="#FF3B1D" strokeWidth="1.5" />
          <line x1="120" y1="24" x2="120" y2="156" stroke="#FF3B1D" strokeWidth="1.5" />
          <rect x="108" y="78" width="24" height="24" fill="#FF3B1D" />
        </svg>
      )
  }
}

export default function ServicesSection({ onSelectService }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const prefersReducedMotion = useReducedMotion()
  const activeService = SERVICES_DATA[activeIndex]

  return (
    <section id="services" className="services-monolith" aria-labelledby="services-heading">
      <div className="mx-container">
        <div className="services-monolith__head">
          <div>
            <span className="mx-eyebrow">Capabilities — 08 Disciplines</span>
            <h2 id="services-heading" className="services-monolith__title">
              Engineered To Stand
              <br />
              <em>Completely Alone.</em>
            </h2>
          </div>

          <p className="services-monolith__lead">
            From custom websites, web software, and real-time 3D WebGL to human copywriting, video
            editing, and short-film scripting — explore every discipline below.
          </p>
        </div>

        <div className="services-monolith__layout">
          {/* Interactive Ledger List */}
          <div role="list">
            {SERVICES_DATA.map((service, idx) => {
              const isActive = idx === activeIndex
              return (
                <article
                  key={service.id}
                  role="listitem"
                  className={`srv-row ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                >
                  <button
                    type="button"
                    className="srv-row__trigger"
                    aria-expanded={isActive}
                    onClick={() => setActiveIndex(idx)}
                    data-cursor="INSPECT"
                  >
                    <span className="srv-row__num">{service.number}</span>
                    <span>
                      <span className="srv-row__name">{service.title}</span>
                      <span className="srv-row__tag">{service.tagline}</span>
                    </span>
                    <span className="srv-row__plus" aria-hidden="true">
                      <Plus size={16} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive ? (
                      <motion.div
                        key="details"
                        className="srv-row__expand"
                        initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
                      >
                        <p className="srv-row__desc">{service.description}</p>
                        <div className="srv-row__chips">
                          {service.deliverables.map((item) => (
                            <span key={item} className="srv-chip">
                              {item}
                            </span>
                          ))}
                        </div>
                        <button
                          type="button"
                          className="srv-row__cta"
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

          {/* Sticky Generative Blueprint Stage */}
          <aside className="srv-stage" aria-live="polite" aria-label="Selected capability schematic">
            <div className="srv-stage__head">
              <span>DISCIPLINE {activeService.number} / 08</span>
              <span>{activeService.shortTitle}</span>
            </div>

            <div className="srv-stage__art">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
                  style={{ width: '100%', display: 'grid', placeItems: 'center' }}
                >
                  <ServiceArtwork id={activeService.id} />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="srv-stage__body">
              <h3>{activeService.title}</h3>
              <p>{activeService.approach}</p>
              <button
                type="button"
                className="mx-btn mx-btn--primary"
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
