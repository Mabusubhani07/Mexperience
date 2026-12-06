import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, X } from 'lucide-react'

export default function ServiceModal({ service, onClose, onEnquire }) {
  useEffect(() => {
    if (!service) return
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [service, onClose])

  return (
    <AnimatePresence>
      {service ? (
        <motion.div
          className="mx-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="mx-modal"
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="mx-modal__close"
              onClick={onClose}
              aria-label="Close service details"
            >
              <X size={18} aria-hidden="true" />
            </button>

            <div className="mx-modal__hero">
              <img src={service.image} alt={service.imageAlt} />
            </div>

            <div className="mx-modal__body">
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
                Indian atmospheric mood reference ({service.imageLocation}) · Photo by{' '}
                {service.imageCredit} — not shot by Mexperience Studio.
              </div>
              <div>
                <span className="mx-eyebrow">Discipline {service.number} / 08</span>
                <h2
                  id="service-modal-title"
                  className="mx-heading"
                  style={{ fontSize: 'clamp(1.8rem, 1.3rem + 2vw, 3rem)', marginTop: '0.75rem' }}
                >
                  {service.title}
                </h2>
                <p
                  className="mx-editorial-italic"
                  style={{ fontSize: '1.35rem', color: 'var(--accent)', marginTop: '0.5rem' }}
                >
                  {service.tagline}
                </p>
              </div>

              <div className="mx-modal__grid">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <p className="mx-lead" style={{ fontSize: '1.05rem' }}>
                    {service.description}
                  </p>
                  <p style={{ color: 'var(--muted)', fontSize: '0.96rem' }}>{service.approach}</p>
                </div>

                <div>
                  <div className="mx-footer__col-title">Included Capabilities</div>
                  <ul
                    style={{
                      listStyle: 'none',
                      margin: 0,
                      padding: 0,
                      display: 'grid',
                      gap: '0.6rem',
                    }}
                  >
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.6rem',
                          fontSize: '0.92rem',
                          color: 'var(--text)',
                        }}
                      >
                        <Check size={14} color="var(--accent)" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div style={{ paddingTop: '0.75rem', borderTop: '1px solid var(--border)' }}>
                <button
                  type="button"
                  className="mx-btn mx-btn--primary"
                  onClick={() => onEnquire(service.title)}
                >
                  <span>Start a {service.shortTitle} Project</span>
                  <ArrowUpRight size={16} className="btn-arrow" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
