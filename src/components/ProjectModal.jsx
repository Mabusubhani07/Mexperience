import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Info, X } from 'lucide-react'

export default function ProjectModal({ project, onClose, onEnquire }) {
  useEffect(() => {
    if (!project) return
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="mx-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="mx-modal"
            initial={{ opacity: 0, y: 34, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.48, ease: [0.19, 1, 0.22, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="mx-modal__close"
              onClick={onClose}
              aria-label="Close project detail view"
            >
              <X size={18} aria-hidden="true" />
            </button>

            <div className="mx-modal__hero">
              <img src={project.image} alt={project.imageAlt} />
            </div>

            <div className="mx-modal__body">
              <div className="portfolio__badges">
                <span className="mx-badge">{project.category}</span>
                <span className="mx-badge">{project.location}</span>
                <span className="mx-badge">{project.runtime}</span>
                {project.isReference ? (
                  <span className="mx-badge mx-badge--demo">Curated Mood Reference</span>
                ) : null}
              </div>

              <div>
                <h2
                  id="project-modal-title"
                  className="mx-heading"
                  style={{ fontSize: 'clamp(1.9rem, 1.35rem + 2.2vw, 3.2rem)' }}
                >
                  {project.title}
                </h2>
                <p style={{ fontSize: '0.82rem', color: 'var(--accent)', marginTop: '0.6rem' }}>
                  {project.credit}
                </p>
              </div>

              <div className="mx-modal__grid">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <p className="mx-lead" style={{ fontSize: '1.05rem' }}>
                    {project.shortDescription}
                  </p>
                  <p style={{ color: 'var(--muted)', fontSize: '0.96rem' }}>{project.fullStory}</p>

                  {project.isReference ? (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.6rem',
                        padding: '0.85rem 1rem',
                        borderRadius: '10px',
                        border: '1px solid rgba(166, 88, 48, 0.3)',
                        background: 'rgba(166, 88, 48, 0.08)',
                        fontSize: '0.84rem',
                        color: 'var(--text)',
                      }}
                    >
                      <Info size={16} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                      <span>
                        {project.note} Mexperience Studio never claims third-party photography or
                        unreleased writings as past commissions—this page communicates the artistic
                        tone we build for original client projects.
                      </span>
                    </div>
                  ) : null}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div>
                    <div className="mx-footer__col-title">Capabilities We Offer Here</div>
                    <div className="service-row__chips">
                      {project.disciplines.map((d) => (
                        <span key={d} className="service-chip">
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>

                  {project.secondaryImage ? (
                    <div
                      style={{
                        borderRadius: '12px',
                        overflow: 'hidden',
                        border: '1px solid var(--border)',
                        aspectRatio: '16 / 10',
                      }}
                    >
                      <img
                        src={project.secondaryImage}
                        alt={`Companion studio still for ${project.title}`}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        loading="lazy"
                      />
                    </div>
                  ) : null}
                </div>
              </div>

              <div style={{ paddingTop: '0.75rem', borderTop: '1px solid var(--border)' }}>
                <button
                  type="button"
                  className="mx-btn mx-btn--primary"
                  onClick={() => onEnquire(project.category)}
                >
                  <span>Commission Something Like This</span>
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
