import { useState } from 'react'
import { Check, Copy, Grid2x2, Home, Palette } from 'lucide-react'

const TOKENS = [
  { name: 'Khadi Ivory', css: '--bg', hex: '#F5EFE6', role: 'Primary editorial canvas', contrast: 'AAA w/ Ink' },
  { name: 'Warm Cream', css: '--surface', hex: '#FBF8F3', role: 'Elevated cards & modals', contrast: 'AAA w/ Ink' },
  { name: 'Espresso Ink', css: '--text', hex: '#1C1815', role: 'Primary typography', contrast: '15.8:1' },
  { name: 'Indian Terracotta', css: '--accent', hex: '#A65830', role: 'Interactive highlight', contrast: '5.1:1 AA' },
  { name: 'Twilight Indigo', css: '--accent-secondary', hex: '#48496C', role: 'Secondary balance', contrast: '8.4:1 AAA' },
  { name: 'Deck Lime', css: '--deck-lime', hex: '#B9F542', role: 'Editorial presentation accent', contrast: '14.2:1 w/ Ink' },
]

const FONTS = [
  { id: 'display', label: 'Space Grotesk', family: 'var(--font-display)', role: 'Headlines & UI Telemetry' },
  { id: 'serif', label: 'Playfair Display Italic', family: 'var(--font-serif)', italic: true, role: 'Poetic Emphasis' },
  { id: 'editorial', label: 'Cormorant Garamond', family: 'var(--font-editorial)', italic: true, role: 'Manifesto & Pull Quotes' },
  { id: 'sans', label: 'Inter', family: 'var(--font-sans)', role: 'Long-Form Body Copy' },
]

export default function Design04BrandSystem({ onNavigatePath }) {
  const [specimenText, setSpecimenText] = useState('Where Stories Become Experiences.')
  const [fontSize, setFontSize] = useState(52)
  const [copiedHex, setCopiedHex] = useState('')

  const copyToken = (hex) => {
    navigator.clipboard?.writeText(hex).catch(() => {})
    setCopiedHex(hex)
    window.setTimeout(() => setCopiedHex(''), 1400)
  }

  return (
    <div className="mxd-brand-app">
      <header className="mxd-deck-bar mxd-deck-bar--dark">
        <div className="mxd-deck-bar__group">
          <button type="button" className="mxs-chrome-pill" onClick={() => onNavigatePath('/samples')}>
            <Grid2x2 size={14} />
            <span>Samples Gallery</span>
          </button>
          <button type="button" className="mxs-chrome-pill" onClick={() => onNavigatePath('/')}>
            <Home size={14} />
            <span>Main Site</span>
          </button>
        </div>

        <div className="mxd-deck-bar__counter" style={{ color: '#D6A77A' }}>
          <Palette size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />
          MEXPERIENCE STUDIO · LIVE DESIGN SYSTEM SPEC
        </div>

        <span style={{ fontSize: '0.72rem', opacity: 0.65 }}>CLICK ANY SWATCH TO COPY HEX</span>
      </header>

      <main className="mxd-brand-main">
        <section className="mxd-brand-hero">
          <span style={{ color: '#D6A77A', letterSpacing: '0.24em', fontSize: '0.72rem' }}>
            DESIGN SYSTEM · VERSION 2026
          </span>
          <h1>Interactive Brand Identity Specification.</h1>
          <p>
            Inspect live colour tokens, copy hex values, and test Mexperience Studio&apos;s
            typographic hierarchy with your own custom text below.
          </p>
        </section>

        {/* Colour Token Matrix */}
        <section className="mxd-brand-sec">
          <h2>01 · Colour Architecture</h2>
          <div className="mxd-token-grid">
            {TOKENS.map((tok) => (
              <button
                key={tok.hex}
                type="button"
                className="mxd-token-card"
                onClick={() => copyToken(tok.hex)}
              >
                <div className="mxd-token-swatch" style={{ background: tok.hex }} />
                <div className="mxd-token-info">
                  <div className="mxd-token-top">
                    <strong>{tok.name}</strong>
                    <span>
                      {copiedHex === tok.hex ? <Check size={13} /> : <Copy size={13} />} {tok.hex}
                    </span>
                  </div>
                  <small>{tok.css} · {tok.contrast}</small>
                  <p>{tok.role}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Live Editable Type Foundry Tester */}
        <section className="mxd-brand-sec">
          <div className="mxd-type-head">
            <h2>02 · Interactive Typography Specimen</h2>
            <div className="mxd-type-controls">
              <input
                type="text"
                value={specimenText}
                onChange={(e) => setSpecimenText(e.target.value)}
                aria-label="Type custom specimen text"
                placeholder="Type anything to preview..."
              />
              <label>
                {fontSize}px
                <input
                  type="range"
                  min="24"
                  max="84"
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                />
              </label>
            </div>
          </div>

          <div className="mxd-specimen-list">
            {FONTS.map((f) => (
              <div key={f.id} className="mxd-specimen-row">
                <div className="mxd-specimen-meta">
                  <strong>{f.label}</strong>
                  <span>{f.role}</span>
                </div>
                <div
                  className="mxd-specimen-sample"
                  style={{
                    fontFamily: f.family,
                    fontStyle: f.italic ? 'italic' : 'normal',
                    fontSize: `${fontSize}px`,
                  }}
                >
                  {specimenText || 'Mexperience Studio'}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
