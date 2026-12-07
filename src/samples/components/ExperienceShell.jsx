import { ArrowLeft, ArrowRight, Grid2x2, Home } from 'lucide-react'
import { EXPERIENCES } from '../samplesData'

export default function ExperienceShell({ experience, onNavigatePath, light = false, children }) {
  const currentIndex = EXPERIENCES.findIndex((e) => e.id === experience.id)
  const prevExp = EXPERIENCES[(currentIndex - 1 + EXPERIENCES.length) % EXPERIENCES.length]
  const nextExp = EXPERIENCES[(currentIndex + 1) % EXPERIENCES.length]

  return (
    <div className={`mxs-exp-root ${light ? 'mxs-exp-root--light' : ''}`}>
      <header className={`mxs-exp-chrome ${light ? 'is-light' : ''}`} role="banner">
        <div className="mxs-exp-chrome__left">
          <button
            type="button"
            className="mxs-chrome-pill"
            onClick={() => onNavigatePath('/samples')}
          >
            <Grid2x2 size={14} aria-hidden="true" />
            <span>Gallery</span>
          </button>
          <button
            type="button"
            className="mxs-chrome-pill mxs-chrome-pill--subtle"
            onClick={() => onNavigatePath('/')}
            title="Return to Mexperience Studio Home"
          >
            <Home size={14} aria-hidden="true" />
            <span>Studio Home</span>
          </button>
        </div>

        <div className="mxs-exp-chrome__center">
          <span className="mxs-chrome-num">{experience.number} / 10</span>
          <span className="mxs-chrome-sep" aria-hidden="true">
            ·
          </span>
          <span className="mxs-chrome-title">{experience.title}</span>
        </div>

        <div className="mxs-exp-chrome__right">
          <button
            type="button"
            className="mxs-chrome-icon"
            onClick={() => onNavigatePath(prevExp.path)}
            aria-label={`Previous experience: ${prevExp.title}`}
            title={`Prev: ${prevExp.title}`}
          >
            <ArrowLeft size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="mxs-chrome-pill"
            onClick={() => onNavigatePath(nextExp.path)}
          >
            <span>Next: {nextExp.title}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="mxs-exp-body">{children}</div>
    </div>
  )
}
