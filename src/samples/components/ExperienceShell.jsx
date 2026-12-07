import { ArrowLeft, ArrowRight, Grid2x2, Home } from 'lucide-react'
import { BRAND_WORLDS } from '../samplesData'

export default function ExperienceShell({
  experience,
  onNavigatePath,
  light = false,
  navItems = [
    { label: 'Services', href: '#world-services' },
    { label: 'Approach', href: '#world-approach' },
    { label: 'Showcase', href: '#world-concepts' },
    { label: 'Contact', href: '#world-contact' },
  ],
  children,
}) {
  const currentIndex = BRAND_WORLDS.findIndex((e) => e.id === experience.id)
  const prevExp = BRAND_WORLDS[(currentIndex - 1 + BRAND_WORLDS.length) % BRAND_WORLDS.length]
  const nextExp = BRAND_WORLDS[(currentIndex + 1) % BRAND_WORLDS.length]

  const jumpTo = (e, href) => {
    e.preventDefault()
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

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
            <span>12 Worlds</span>
          </button>
          <button
            type="button"
            className="mxs-chrome-pill mxs-chrome-pill--subtle"
            onClick={() => onNavigatePath('/')}
            title="Return to Mexperience Studio Home"
          >
            <Home size={14} aria-hidden="true" />
            <span>Main Site</span>
          </button>
        </div>

        <nav className="mxs-exp-chrome__center" aria-label={`${experience.title} section navigation`}>
          <span className="mxs-chrome-num">{experience.number}/12</span>
          <span className="mxs-chrome-title">{experience.title}</span>
          <span className="mxs-chrome-sep" aria-hidden="true">
            |
          </span>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mxs-chrome-nav-link"
              onClick={(e) => jumpTo(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mxs-exp-chrome__right">
          <button
            type="button"
            className="mxs-chrome-icon"
            onClick={() => onNavigatePath(prevExp.path)}
            aria-label={`Previous world: ${prevExp.title}`}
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
