import { ArrowLeft, Sparkles } from 'lucide-react'

/**
 * Discreet floating gallery return pill + subtle industry-site footer credit:
 * "Designed & Developed by M Experience Studio"
 * Keeps each demo website 100% focused on its own industry identity.
 */
export function DemoBackPill({ onNavigatePath, light = false }) {
  return (
    <button
      type="button"
      className={`mxdemo-back-pill ${light ? 'is-light' : ''}`}
      onClick={() => onNavigatePath('/samples')}
      title="Return to M Experience Studio Sample Gallery"
    >
      <ArrowLeft size={13} aria-hidden="true" />
      <span>M Experience Gallery</span>
    </button>
  )
}

export function DemoStudioCredit({ brandName, onNavigatePath, light = false }) {
  return (
    <footer className={`mxdemo-credit-footer ${light ? 'is-light' : ''}`}>
      <div className="mxs-container mxdemo-credit-footer__inner">
        <span>© 2026 {brandName} · Interactive Demonstration Website</span>
        <button
          type="button"
          className="mxdemo-credit-link"
          onClick={() => onNavigatePath('/samples')}
        >
          <Sparkles size={13} aria-hidden="true" />
          <span>Designed &amp; Developed by M Experience Studio</span>
        </button>
      </div>
    </footer>
  )
}
