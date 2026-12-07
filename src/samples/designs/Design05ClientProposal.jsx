import { useState } from 'react'
import { Check, Grid2x2, Home, MessageCircle, Printer } from 'lucide-react'
import { studioConfig } from '../../config/studioConfig'

const SCOPE_ITEMS = [
  { id: 'copy', name: 'Brand Story & Website Copywriting', weeks: 1, minInr: 18000, maxInr: 35000 },
  { id: 'design', name: 'Custom Editorial UI & Visual Direction', weeks: 2, minInr: 35000, maxInr: 65000 },
  { id: 'dev', name: 'React + GSAP + Framer Motion Build', weeks: 2, minInr: 45000, maxInr: 90000 },
  { id: '3d', name: 'Interactive 3D / Three.js Showcase Module', weeks: 2, minInr: 40000, maxInr: 85000 },
  { id: 'film', name: 'Short-Form Reel / Post-Production Direction', weeks: 1, minInr: 25000, maxInr: 55000 },
]

export default function Design05ClientProposal({ onNavigatePath }) {
  const [selected, setSelected] = useState(['copy', 'design', 'dev'])
  const [clientName, setClientName] = useState('Sample Client Brief (Editable)')

  const toggleItem = (id) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const chosen = SCOPE_ITEMS.filter((i) => selected.includes(i.id))
  const totalWeeks = chosen.reduce((acc, i) => acc + i.weeks, 0)
  const totalMin = chosen.reduce((acc, i) => acc + i.minInr, 0)
  const totalMax = chosen.reduce((acc, i) => acc + i.maxInr, 0)

  const waProposalUrl = `https://wa.me/${studioConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hello Mexperience Studio, I built a sample scope on your Proposal Deck for "${clientName}": ${chosen
      .map((c) => c.name)
      .join(', ')} (Est. ${totalWeeks} weeks). Let's discuss!`
  )}`

  return (
    <div className="mxd-proposal-app">
      <header className="mxd-deck-bar mxd-no-print">
        <div className="mxd-deck-bar__group">
          <button type="button" className="mxd-btn-light" onClick={() => onNavigatePath('/samples')}>
            <Grid2x2 size={14} />
            <span>Samples Gallery</span>
          </button>
          <button type="button" className="mxd-btn-light" onClick={() => onNavigatePath('/')}>
            <Home size={14} />
            <span>Main Site</span>
          </button>
        </div>

        <div className="mxd-deck-bar__counter">INTERACTIVE PROPOSAL DECK · PRINT-READY</div>

        <button type="button" className="mxd-btn-dark" onClick={() => window.print()}>
          <Printer size={14} />
          <span>Print / Save PDF</span>
        </button>
      </header>

      <main className="mxd-proposal-sheet">
        <div className="mxd-proposal-head">
          <div>
            <span className="mxd-proposal-kicker">MEXPERIENCE STUDIO · INDICATIVE PROJECT PROPOSAL</span>
            <h1>Creative Scope &amp; Delivery Blueprint.</h1>
          </div>
          <label className="mxd-proposal-client">
            <span>Prepared For (Editable)</span>
            <input
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              aria-label="Client name"
            />
          </label>
        </div>

        <p className="mxd-proposal-note">
          Select deliverables below to preview an illustrative timeline and budget range. Figures
          are demonstration planning estimates—final quotes are tailored after discovery.
        </p>

        <div className="mxd-proposal-grid">
          <div className="mxd-proposal-list">
            {SCOPE_ITEMS.map((item) => {
              const on = selected.includes(item.id)
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`mxd-scope-row ${on ? 'is-on' : ''}`}
                  onClick={() => toggleItem(item.id)}
                >
                  <span className="mxd-scope-check">{on ? <Check size={14} /> : null}</span>
                  <div>
                    <strong>{item.name}</strong>
                    <small>~{item.weeks} week(s) · Indicative ₹{item.minInr.toLocaleString('en-IN')} – ₹{item.maxInr.toLocaleString('en-IN')}</small>
                  </div>
                </button>
              )
            })}
          </div>

          <aside className="mxd-proposal-summary">
            <span className="mxd-proposal-kicker">ESTIMATED SUMMARY</span>
            <div className="mxd-proposal-stat">
              <span>Selected Modules</span>
              <strong>{chosen.length} / {SCOPE_ITEMS.length}</strong>
            </div>
            <div className="mxd-proposal-stat">
              <span>Estimated Timeline</span>
              <strong>{totalWeeks || 1} Weeks</strong>
            </div>
            <div className="mxd-proposal-stat">
              <span>Indicative Investment Band</span>
              <strong>
                ₹{totalMin.toLocaleString('en-IN')} – ₹{totalMax.toLocaleString('en-IN')}
              </strong>
            </div>
            <a
              href={waProposalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mxd-btn-dark mxd-no-print"
              style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}
            >
              <MessageCircle size={15} />
              <span>Discuss This Scope on WhatsApp</span>
            </a>
          </aside>
        </div>
      </main>
    </div>
  )
}
