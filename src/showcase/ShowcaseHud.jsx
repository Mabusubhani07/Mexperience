import { ArrowLeft } from 'lucide-react'
import { SHOWCASE_SITES } from './showcaseData'

export default function ShowcaseHud({ activeSlug, onNavigatePath, extraRight }) {
  return (
    <header className="mxv-hud">
      <div className="mxv-hud__group">
        <button
          type="button"
          className="mxv-pill"
          onClick={() => onNavigatePath('/samples')}
        >
          <ArrowLeft size={13} aria-hidden="true" />
          <span>All Samples</span>
        </button>
        <button
          type="button"
          className="mxv-pill"
          onClick={() => onNavigatePath('/')}
        >
          <span>Mexperience Studio</span>
        </button>
      </div>

      <nav className="mxv-hud__group mxv-hud-switcher" aria-label="Switch website sample">
        {SHOWCASE_SITES.map((s) => (
          <button
            key={s.slug}
            type="button"
            className={`mxv-pill ${s.slug === activeSlug ? 'mxv-pill--gold' : ''}`}
            onClick={() => onNavigatePath(s.path)}
          >
            {s.number}
          </button>
        ))}
      </nav>

      {extraRight ? <div className="mxv-hud__group">{extraRight}</div> : null}
    </header>
  )
}
