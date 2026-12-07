import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Gem, Plus, ShoppingBag, Sparkles } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`

const ALLOYS = [
  { id: 'champagne', name: '18K Champagne Gold', filter: 'saturate(1.05) brightness(1.02)', add: 0 },
  { id: 'rose', name: '18K Jaipur Rose Gold', filter: 'hue-rotate(-18deg) saturate(1.25)', add: 18000 },
  { id: 'platinum', name: '950 Pure Platinum', filter: 'saturate(0.18) contrast(1.12) brightness(1.08)', add: 42000 },
]

const CARATS = [
  { id: '1ct', label: '1.00 ct · VVS1', price: 485000 },
  { id: '15ct', label: '1.50 ct · VVS1', price: 820000 },
  { id: '22ct', label: '2.20 ct · IF', price: 1420000 },
]

const PIECES = [
  { id: 'lumiere', name: 'Solitaire Lumière Ring', spec: 'GIA VVS1 · 58-Facet Brilliant', base: 485000 },
  { id: 'chandra', name: 'Chandra Pavé Tennis Bracelet', spec: '4.2 ct Total · Micro-Pavé', base: 640000 },
  { id: 'noor', name: 'Noor Heritage Choker Necklace', spec: 'Uncut Polki & Brilliant Halo', base: 1280000 },
]

export default function Demo11Jewelry({ onNavigatePath }) {
  const [alloy, setAlloy] = useState(ALLOYS[0])
  const [carat, setCarat] = useState(CARATS[0])
  const [glint, setGlint] = useState({ x: 50, y: 45, active: false })
  const [bag, setBag] = useState([])
  const [reserved, setReserved] = useState(false)

  const bespokePrice = carat.price + alloy.add

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setGlint({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
      active: true,
    })
  }

  return (
    <div className="mxd site11">
      <DemoBackPill onNavigatePath={onNavigatePath} />

      <nav className="mxd-nav">
        <div className="mxd-nav__brand">
          <Gem size={17} color="#E9C98B" />
          <span>ZAVERI ATELIER · MUMBAI &amp; BENGALURU</span>
        </div>
        <div className="mxd-nav__links">
          <a href="#s11-bespoke">Bespoke Solitaire</a>
          <a href="#s11-collection">Creations</a>
        </div>
        <a href="#s11-bag" className="mxd-btn" style={{ background: '#E9C98B', color: '#09080C' }}>
          <ShoppingBag size={14} /> Bag ({bag.length})
        </a>
      </nav>

      {/* Macro Haute-Joaillerie Solitaire Hero with Cursor-Reactive Light Caustics */}
      <header id="s11-bespoke" className="mxd-sec" style={{ paddingTop: '7.5rem' }}>
        <div className="mxd-wrap mxd-2col" style={{ alignItems: 'center' }}>
          <div>
            <span className="mxd-kicker" style={{ color: '#E9C98B' }}>
              <Sparkles size={13} /> HAUTE JOAILLERIE · BIS HALLMARKED &amp; GIA CERTIFIED
            </span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              style={{ fontFamily: 'var(--f-bodoni)', fontSize: 'clamp(3rem, 6.6vw, 5.8rem)', lineHeight: 0.94, fontWeight: 500, marginTop: '0.65rem' }}
            >
              Light Cut Into
              <br />
              <em style={{ color: '#E9C98B' }}>Eternity.</em>
            </motion.h1>
            <p style={{ marginTop: '1.1rem', maxWidth: '46ch', opacity: 0.78, lineHeight: 1.7 }}>
              Move your cursor across the diamond to inspect live prismatic light caustics, and
              tailor your bespoke alloy and carat grade below.
            </p>

            <div style={{ marginTop: '1.75rem' }}>
              <span className="mxd-kicker" style={{ color: '#E9C98B', marginBottom: '0.6rem' }}>PRECIOUS ALLOY</span>
              <div className="mxd-pills">
                {ALLOYS.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    className="mxd-pill"
                    style={alloy.id === a.id ? { background: '#E9C98B', color: '#09080C', borderColor: '#E9C98B' } : undefined}
                    onClick={() => setAlloy(a)}
                  >
                    {a.name}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '1.25rem' }}>
              <span className="mxd-kicker" style={{ color: '#E9C98B', marginBottom: '0.6rem' }}>SOLITAIRE CARAT</span>
              <div className="mxd-pills">
                {CARATS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className="mxd-pill"
                    style={carat.id === c.id ? { background: '#E9C98B', color: '#09080C', borderColor: '#E9C98B' } : undefined}
                    onClick={() => setCarat(c)}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap', marginTop: '2rem' }}>
              <div>
                <small style={{ display: 'block', opacity: 0.6, fontSize: '0.7rem', letterSpacing: '0.14em' }}>ATELIER VALUATION</small>
                <strong style={{ fontFamily: 'var(--f-bodoni)', fontSize: '2rem', color: '#E9C98B' }}>{inr(bespokePrice)}</strong>
              </div>
              <button
                type="button"
                className="mxd-btn"
                style={{ background: '#E9C98B', color: '#09080C' }}
                onClick={() => {
                  setReserved(false)
                  setBag((prev) => [...prev, { name: `Bespoke Solitaire (${carat.label}, ${alloy.name})`, price: bespokePrice }])
                }}
              >
                <Plus size={14} /> Add Bespoke Ring
              </button>
            </div>
          </div>

          <div
            className="site11__gem-stage"
            onMouseMove={onMove}
            onMouseLeave={() => setGlint((g) => ({ ...g, active: false }))}
          >
            <img
              src="/media/demos/diamond-solitaire.jpg"
              alt="Brilliant-cut solitaire diamond ring on obsidian velvet"
              style={{
                filter: alloy.filter,
                transform: glint.active ? 'scale(1.04)' : 'scale(1)',
              }}
            />
            <div
              className="site11__glint"
              style={{
                opacity: glint.active ? 0.9 : 0.25,
                background: `radial-gradient(circle at ${glint.x}% ${glint.y}%, rgba(255,250,235,0.45), rgba(233,201,139,0.16) 24%, transparent 52%)`,
              }}
            />
          </div>
        </div>
      </header>

      {/* Signature Creations & Boutique Bag */}
      <section id="s11-collection" className="mxd-sec" style={{ background: '#110F16', borderTop: '1px solid rgba(233,201,139,0.14)' }}>
        <div className="mxd-wrap">
          <span className="mxd-kicker" style={{ color: '#E9C98B' }}>HIGH JEWELRY VAULT</span>
          <h2 style={{ fontFamily: 'var(--f-bodoni)', fontSize: 'clamp(2.4rem, 5vw, 4rem)', fontWeight: 500, marginTop: '0.35rem', marginBottom: '2rem' }}>
            Signature Creations
          </h2>

          <div className="mxd-3col">
            {PIECES.map((p) => {
              const price = p.base + alloy.add
              return (
                <article key={p.id} className="mxd-card" style={{ borderColor: 'rgba(233,201,139,0.2)' }}>
                  <span className="mxd-kicker" style={{ color: '#E9C98B', fontSize: '0.66rem' }}>
                    {p.spec}
                  </span>
                  <h3 style={{ fontFamily: 'var(--f-bodoni)', fontStyle: 'italic', fontSize: '1.65rem', fontWeight: 500, marginTop: '0.5rem' }}>
                    {p.name}
                  </h3>
                  <p style={{ fontSize: '0.84rem', opacity: 0.68, marginTop: '0.35rem' }}>Crafted in {alloy.name}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.4rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                    <strong style={{ fontSize: '1.2rem', color: '#E9C98B' }}>{inr(price)}</strong>
                    <button
                      type="button"
                      className="mxd-btn"
                      style={{ background: '#E9C98B', color: '#09080C', padding: '0.55rem 1rem' }}
                      onClick={() => {
                        setReserved(false)
                        setBag((prev) => [...prev, { name: `${p.name} (${alloy.name})`, price }])
                      }}
                    >
                      <Plus size={14} /> Select
                    </button>
                  </div>
                </article>
              )
            })}
          </div>

          <div id="s11-bag" style={{ marginTop: '2.25rem' }}>
            {bag.length > 0 && (
              <div className="mxd-card" style={{ borderColor: '#E9C98B', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.25rem' }}>
                <div>
                  <span className="mxd-kicker" style={{ color: '#E9C98B' }}>PRIVATE BOUTIQUE BAG ({bag.length})</span>
                  <div style={{ marginTop: '0.4rem', fontSize: '0.92rem' }}>
                    {bag.map((b) => b.name).join(' · ')}
                  </div>
                  <strong style={{ display: 'block', marginTop: '0.4rem', fontSize: '1.3rem', color: '#E9C98B' }}>
                    Total: {inr(bag.reduce((s, b) => s + b.price, 0))}
                  </strong>
                </div>
                <button
                  type="button"
                  className="mxd-btn"
                  style={{ background: '#E9C98B', color: '#09080C' }}
                  onClick={() => {
                    setReserved(true)
                    setBag([])
                  }}
                >
                  Book Private Vault Viewing (Demo)
                </button>
              </div>
            )}

            {reserved && (
              <div className="mxd-toast">
                <CheckCircle2 size={18} color="#22C55E" />
                <span>Private boutique reservation logged — our gemologist will confirm your viewing (Demo).</span>
              </div>
            )}
          </div>
        </div>
      </section>

      <DemoStudioCredit brandName="Zaveri Atelier" onNavigatePath={onNavigatePath} />
    </div>
  )
}
