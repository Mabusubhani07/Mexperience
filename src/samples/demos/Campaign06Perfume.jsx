import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Droplets, Plus, ShoppingBag, Sparkles } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import CinematicMediaStage from './CinematicMediaStage'
import { MistBokehIntro } from './UniqueIntros'

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`

const FRAGRANCES = [
  {
    id: 'rosee',
    name: 'Rosée',
    subtitle: 'FIRST LIGHT · EAU DE PARFUM',
    bg: '#FFF6F8',
    accent: '#6B1839',
    copy: 'A luminous bloom of Kannauj rose, white peach nectar, and sheer cashmere musk captured at dawn.',
    top: ['White Peach', 'Bergamot Zest', 88],
    heart: ['Kannauj Damask Rose', 'Peony Dew', 94],
    base: ['White Musk', 'Soft Cedarwood', 78],
  },
  {
    id: 'ambre',
    name: 'Ambre',
    subtitle: 'DUSK WOOD · EXTRAIT',
    bg: '#FDF6EC',
    accent: '#78350F',
    copy: 'Smoked Mysore sandalwood steeped in warm golden amber resin, roasted cardamom, and vanilla bean.',
    top: ['Green Cardamom', 'Saffron Mist', 82],
    heart: ['Golden Labdanum', 'Smoked Iris', 90],
    base: ['Mysore Sandalwood', 'Warm Amber', 96],
  },
  {
    id: 'vetiver',
    name: 'Vétiver',
    subtitle: 'RAIN MIST · EAU DE PARFUM',
    bg: '#F0FAF7',
    accent: '#065F46',
    copy: 'Crisp monsoon petrichor over wild khus roots, crushed neroli leaf, and cool mineral slate.',
    top: ['Neroli Leaf', 'Gondhoraj Lime', 91],
    heart: ['Monsoon Petrichor', 'Cypress Mist', 86],
    base: ['Wild Khus Vetiver', 'Oakmoss', 92],
  },
]

const VOLUMES = [
  { label: '30 ml Travel Flacon', price: 4800 },
  { label: '50 ml Signature Flacon', price: 7400 },
  { label: '100 ml Collector Flacon', price: 11900 },
]

export default function Campaign06Perfume({ onNavigatePath }) {
  const [fragIdx, setFragIdx] = useState(0)
  const [vol, setVol] = useState(VOLUMES[1])
  const [monogram, setMonogram] = useState('M.S.')
  const [bag, setBag] = useState([])
  const [ordered, setOrdered] = useState(false)

  const active = FRAGRANCES[fragIdx]

  return (
    <div className="mxd" style={{ background: active.bg, color: '#24141C', transition: 'background-color 0.7s ease' }}>
      <MistBokehIntro />
      <DemoBackPill onNavigatePath={onNavigatePath} light />

      <nav className="mxd-nav mxd-nav--light" style={{ background: 'rgba(255,255,255,0.88)' }}>
        <div className="mxd-nav__brand">
          <Droplets size={17} color={active.accent} />
          <span style={{ fontFamily: 'var(--f-bodoni)', letterSpacing: '0.18em' }}>NOÈME PARFUMS</span>
        </div>
        <div className="mxd-nav__links">
          <a href="#c06-hero">Fragrances</a>
          <a href="#c06-pyramid">Olfactory Pyramid</a>
          <a href="#c06-atelier">Monogram &amp; Order</a>
        </div>
        <a href="#c06-atelier" className="mxd-btn" style={{ background: active.accent, color: '#FFFFFF' }}>
          <ShoppingBag size={14} /> Bag ({bag.length})
        </a>
      </nav>

      {/* Noème Rosée Inspired Luminous Fragrance Film Opening */}
      <header id="c06-hero" className="mxd-sec" style={{ paddingTop: '7.5rem' }}>
        <div className="mxd-wrap mxd-2col" style={{ alignItems: 'center' }}>
          <CinematicMediaStage
            videoSrc="/media/commercials/06-perfume.mp4"
            expectedFile="06-perfume.mp4"
            poster="/media/demos/prod-perfume.jpg"
            alt="Noème Parfums luxury crystal flacon showcase"
            badge="06-PERFUME.MP4 · LIQUID FILM SLOT"
            aspect="4/3.4"
            scrollScrub
          />

          <div>
            <div className="mxd-pills" style={{ marginBottom: '1.5rem' }}>
              {FRAGRANCES.map((f, idx) => (
                <button
                  key={f.id}
                  type="button"
                  className="mxd-pill mxd-pill--light"
                  style={fragIdx === idx ? { background: f.accent, color: '#FFFFFF', borderColor: f.accent } : undefined}
                  onClick={() => setFragIdx(idx)}
                >
                  {f.name}
                </button>
              ))}
            </div>

            <span className="mxd-kicker" style={{ color: active.accent, letterSpacing: '0.24em' }}>
              <Sparkles size={13} /> {active.subtitle}
            </span>

            <AnimatePresence mode="wait">
              <motion.h1
                key={active.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45 }}
                style={{ fontFamily: 'var(--f-bodoni)', fontSize: 'clamp(3.6rem, 8vw, 7rem)', lineHeight: 0.94, fontWeight: 400, marginTop: '0.35rem', color: '#1F1218' }}
              >
                {active.name}
              </motion.h1>
            </AnimatePresence>

            <p style={{ marginTop: '1rem', maxWidth: '42ch', opacity: 0.78, lineHeight: 1.75 }}>{active.copy}</p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginTop: '1.75rem', flexWrap: 'wrap' }}>
              <strong style={{ fontFamily: 'var(--f-bodoni)', fontSize: '1.9rem', color: active.accent }}>{inr(vol.price)}</strong>
              <a href="#c06-atelier" className="mxd-btn" style={{ background: active.accent, color: '#FFFFFF' }}>
                Discover &amp; Engrave
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Interactive Olfactory Pyramid */}
      <section id="c06-pyramid" className="mxd-sec" style={{ background: '#FFFFFF' }}>
        <div className="mxd-wrap">
          <span className="mxd-kicker" style={{ color: active.accent }}>SCENT ARCHITECTURE</span>
          <h2 style={{ fontFamily: 'var(--f-bodoni)', fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)', fontWeight: 400, marginTop: '0.35rem', marginBottom: '2rem' }}>
            Olfactory Pyramid — {active.name}
          </h2>

          <div className="mxd-3col">
            {[
              ['TOP NOTES · 0–15 MIN', active.top],
              ['HEART NOTES · 1–4 HRS', active.heart],
              ['BASE NOTES · 6–12 HRS', active.base],
            ].map(([stage, [n1, n2, strength]]) => (
              <div key={stage} className="mxd-card mxd-card--light" style={{ background: active.bg }}>
                <span className="mxd-kicker" style={{ color: active.accent, fontSize: '0.66rem' }}>{stage}</span>
                <h3 style={{ fontFamily: 'var(--f-bodoni)', fontSize: '1.6rem', fontWeight: 400, marginTop: '0.5rem' }}>
                  {n1} &amp; {n2}
                </h3>
                <div style={{ marginTop: '1.1rem', height: 6, borderRadius: 999, background: 'rgba(36,20,28,0.1)', overflow: 'hidden' }}>
                  <div style={{ width: `${strength}%`, height: '100%', background: active.accent, transition: 'width 0.5s ease' }} />
                </div>
                <small style={{ display: 'block', marginTop: '0.45rem', opacity: 0.65 }}>Sillage Intensity: {strength}%</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Volume Selector, Live Bottle Monogram Engraving & Order */}
      <section id="c06-atelier" className="mxd-sec">
        <div className="mxd-wrap mxd-2col">
          <div className="mxd-card mxd-card--light">
            <span className="mxd-kicker" style={{ color: active.accent }}>BESPOKE FLACON STUDIO</span>
            <h3 style={{ fontFamily: 'var(--f-bodoni)', fontSize: '2rem', fontWeight: 400, marginTop: '0.35rem', marginBottom: '1.25rem' }}>
              Personalize Your Bottle
            </h3>

            <div className="mxd-pills" style={{ marginBottom: '1.25rem' }}>
              {VOLUMES.map((v) => (
                <button key={v.label} type="button" className="mxd-pill mxd-pill--light" style={vol.label === v.label ? { background: active.accent, color: '#FFFFFF', borderColor: active.accent } : undefined} onClick={() => setVol(v)}>
                  {v.label} · {inr(v.price)}
                </button>
              ))}
            </div>

            <label className="mxd-field">
              <span>Complimentary Gold-Leaf Glass Monogram</span>
              <input className="mxd-input mxd-input--light" maxLength={12} value={monogram} onChange={(e) => setMonogram(e.target.value)} placeholder="Initials e.g. A.K." />
            </label>

            <div className="s11-engraving-band" style={{ marginBottom: '1.25rem' }}>
              NOÈME · {active.name.toUpperCase()} · {monogram.trim() || 'EDITION 01'}
            </div>

            <button
              type="button"
              className="mxd-btn mxd-btn--full"
              style={{ background: active.accent, color: '#FFFFFF' }}
              onClick={() => {
                setOrdered(false)
                setBag((prev) => [...prev, { name: `Noème ${active.name} (${vol.label}, "${monogram.trim() || 'Plain'}")`, price: vol.price }])
              }}
            >
              <Plus size={15} /> Add to Fragrance Bag ({inr(vol.price)})
            </button>
          </div>

          <div className="mxd-card mxd-card--light">
            <span className="mxd-kicker" style={{ color: active.accent }}>BOUTIQUE BAG ({bag.length})</span>
            <h3 style={{ fontFamily: 'var(--f-bodoni)', fontSize: '1.8rem', fontWeight: 400, marginTop: '0.35rem', marginBottom: '1rem' }}>
              Your Selection
            </h3>
            {bag.length === 0 ? (
              <p style={{ opacity: 0.65 }}>Select a flacon size and monogram on the left to add to your gift box.</p>
            ) : (
              <>
                <div style={{ display: 'grid', gap: '0.65rem', marginBottom: '1.25rem' }}>
                  {bag.map((b, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.65rem', borderBottom: '1px solid rgba(36,20,28,0.1)', fontSize: '0.9rem' }}>
                      <span>{b.name}</span>
                      <strong>{inr(b.price)}</strong>
                    </div>
                  ))}
                </div>
                <button type="button" className="mxd-btn mxd-btn--full" style={{ background: '#1F1218', color: '#FFFFFF' }} onClick={() => { setOrdered(true); setBag([]) }}>
                  Complete Demo Order ({inr(bag.reduce((s, b) => s + b.price, 0))})
                </button>
              </>
            )}
            {ordered && (
              <div className="mxd-toast">
                <CheckCircle2 size={18} color="#15803D" />
                <span>Demo fragrance order confirmed — gift-wrapped with complimentary 2ml discovery vials.</span>
              </div>
            )}
          </div>
        </div>
      </section>

      <DemoStudioCredit brandName="Noème Parfums" onNavigatePath={onNavigatePath} light />
    </div>
  )
}
