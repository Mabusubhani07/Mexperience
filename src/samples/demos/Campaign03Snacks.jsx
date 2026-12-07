import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Flame, Plus, ShoppingBag, Sparkles } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import CinematicMediaStage from './CinematicMediaStage'

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`

const FLAVORS = [
  {
    id: 'masala',
    word: 'MASALA',
    name: 'Fiery Masala Crunch',
    bg: '#FFE4DC',
    accent: '#DC2626',
    spice: 92,
    crunch: 98,
    tang: 84,
    notes: 'Roasted Guntur chilli, black salt, toasted cumin & smoky mango powder.',
    img: '/media/demos/gourmet-dining.jpg',
  },
  {
    id: 'chatka',
    word: 'CHATKA',
    name: 'Green Chilli Chatka',
    bg: '#E3F8DC',
    accent: '#15803D',
    spice: 86,
    crunch: 96,
    tang: 94,
    notes: 'Crushed green bird’s-eye chilli, fresh lime zest & crispy rice-corn puffs.',
    img: '/media/india-jaisalmer-cinema.webp',
  },
  {
    id: 'tandoori',
    word: 'SMOKE',
    name: 'Tandoori Ember Twist',
    bg: '#FEF0D5',
    accent: '#C2410C',
    spice: 78,
    crunch: 95,
    tang: 76,
    notes: 'Charcoal-smoked Kashmiri paprika, roasted garlic & spiced butter glaze.',
    img: '/media/india-diya-light.webp',
  },
  {
    id: 'pudina',
    word: 'ZING!',
    name: 'Himalayan Pudina Zing',
    bg: '#DCFCE7',
    accent: '#047857',
    spice: 62,
    crunch: 99,
    tang: 96,
    notes: 'Garden mint leaves, chaat masala, roasted coriander & cooling sea salt.',
    img: '/media/india-alleppey-sunset.webp',
  },
]

const PACKS = [
  { id: 'pocket', label: 'Pocket Crunch (45g)', price: 20 },
  { id: 'party', label: 'Party Share Pack (115g)', price: 50 },
  { id: 'combo', label: 'Mega 6-Flavor Box (6 × 90g)', price: 299 },
]

export default function Campaign03Snacks({ onNavigatePath }) {
  const [flavorIdx, setFlavorIdx] = useState(0)
  const [pack, setPack] = useState(PACKS[2])
  const [cart, setCart] = useState([])
  const [ordered, setOrdered] = useState(false)

  const active = FLAVORS[flavorIdx]

  return (
    <div className="mxd" style={{ background: '#FFFDF9', color: '#1F120E' }}>
      <DemoBackPill onNavigatePath={onNavigatePath} light />

      <nav className="mxd-nav mxd-nav--light" style={{ background: 'rgba(255,253,249,0.92)' }}>
        <div className="mxd-nav__brand">
          <Flame size={18} color="#DC2626" />
          <span>CRUNCHA! INDIA</span>
        </div>
        <div className="mxd-nav__links">
          <a href="#c03-burst">Flavor Burst</a>
          <a href="#c03-film">Slow-Mo Commercial</a>
          <a href="#c03-packs">Order Packs</a>
        </div>
        <a href="#c03-packs" className="mxd-btn" style={{ background: active.accent, color: '#FFFFFF' }}>
          <ShoppingBag size={14} /> Cart ({cart.length})
        </a>
      </nav>

      {/* Kurkure-Style Vibrant Color-Morphing Flavor Burst Opening */}
      <header id="c03-burst" className="mx-blendy" style={{ backgroundColor: active.bg }}>
        <div className="mx-blendy__tabs">
          {FLAVORS.map((f, idx) => (
            <button
              key={f.id}
              type="button"
              className={`mx-blendy__tab ${flavorIdx === idx ? 'is-active' : ''}`}
              style={flavorIdx === idx ? { background: f.accent, borderColor: f.accent } : undefined}
              onClick={() => setFlavorIdx(idx)}
            >
              {f.name}
            </button>
          ))}
        </div>

        <div className="mx-blendy__stage">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.word}
              className="mx-blendy__word"
              initial={{ opacity: 0, scale: 0.85, x: 80 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 1.08, x: -80 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{ fontFamily: 'var(--f-anton)', letterSpacing: '0.02em' }}
            >
              {active.word}
            </motion.div>
          </AnimatePresence>

          <div className="mx-blendy__orb mx-blendy__orb--1" style={{ background: active.accent }}>CRUNCH</div>
          <div className="mx-blendy__orb mx-blendy__orb--2" style={{ background: active.accent }} />
          <div className="mx-blendy__orb mx-blendy__orb--3" style={{ background: active.accent }}>₹20+</div>
          <div className="mx-blendy__orb mx-blendy__orb--4" style={{ background: active.accent }} />

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              className="mx-blendy__center"
              initial={{ opacity: 0, rotate: -14, scale: 0.84 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 14, scale: 0.86 }}
              transition={{ duration: 0.45 }}
            >
              <img src={active.img} alt={active.name} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div style={{ position: 'relative', zIndex: 6, textAlign: 'center', maxWidth: '58ch' }}>
          <span className="mxd-kicker" style={{ color: active.accent }}>
            <Sparkles size={13} /> 100% RICE &amp; CORN PUFFS · ZERO TRANS FAT
          </span>
          <h1 style={{ fontFamily: 'var(--f-anton)', fontSize: 'clamp(2.2rem, 4.6vw, 3.6rem)', marginTop: '0.35rem', color: '#1F120E' }}>
            {active.name}
          </h1>
          <p style={{ marginTop: '0.45rem', opacity: 0.8 }}>{active.notes}</p>
        </div>
      </header>

      {/* Scroll-Scrubbed Slow-Mo Snack Burst Commercial Film */}
      <section id="c03-film" className="mxd-sec">
        <div className="mxd-wrap mxd-2col" style={{ alignItems: 'center' }}>
          <CinematicMediaStage
            videoSrc="/media/commercials/03-snacks.mp4"
            expectedFile="03-snacks.mp4"
            poster="/media/demos/gourmet-dining.jpg"
            alt="Cruncha slow-motion masala burst commercial"
            badge="03-SNACKS.MP4 · SLOW-MO BURST SLOT"
            aspect="16/10"
            scrollScrub
          />

          <div>
            <span className="mxd-kicker" style={{ color: active.accent }}>TASTE TELEMETRY</span>
            <h2 style={{ fontFamily: 'var(--f-anton)', fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)', marginTop: '0.35rem' }}>
              CRUNCH METER: {active.name.toUpperCase()}
            </h2>
            <p style={{ marginTop: '0.75rem', opacity: 0.78, lineHeight: 1.7 }}>
              Drop <code>03-snacks.mp4</code> into <code>public/media/commercials/</code> to drive
              slow-motion packet-burst frames directly as visitors scroll past the flavor gauges.
            </p>

            <div style={{ display: 'grid', gap: '1rem', marginTop: '1.5rem' }}>
              {[
                ['Chilli Heat', active.spice],
                ['Audible Crunch', active.crunch],
                ['Chatpata Tang', active.tang],
              ].map(([label, val]) => (
                <div key={label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: 700, marginBottom: '0.35rem' }}>
                    <span>{label}</span>
                    <span style={{ color: active.accent }}>{val}%</span>
                  </div>
                  <div style={{ height: 10, borderRadius: 999, background: '#F3ECE4', overflow: 'hidden' }}>
                    <div style={{ width: `${val}%`, height: '100%', background: active.accent, transition: 'width 0.45s ease' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pack Sizes & Instant Order in INR */}
      <section id="c03-packs" className="mxd-sec" style={{ background: active.bg, transition: 'background-color 0.6s ease' }}>
        <div className="mxd-wrap">
          <span className="mxd-kicker" style={{ color: active.accent }}>CHOOSE YOUR PACK</span>
          <h2 style={{ fontFamily: 'var(--f-anton)', fontSize: 'clamp(2.2rem, 4.6vw, 3.6rem)', marginTop: '0.35rem', marginBottom: '2rem' }}>
            ORDER CRUNCHA! PACKS
          </h2>

          <div className="mxd-3col">
            {PACKS.map((pk) => (
              <div
                key={pk.id}
                onClick={() => setPack(pk)}
                className="mxd-card mxd-card--light"
                style={{ cursor: 'pointer', borderColor: pack.id === pk.id ? active.accent : undefined }}
              >
                <span className="mxd-kicker" style={{ color: active.accent }}>{active.name}</span>
                <h3 style={{ fontSize: '1.25rem', marginTop: '0.45rem' }}>{pk.label}</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.25rem' }}>
                  <strong style={{ fontSize: '1.65rem', color: active.accent }}>{inr(pk.price)}</strong>
                  <button
                    type="button"
                    className="mxd-btn"
                    style={{ background: active.accent, color: '#FFFFFF', padding: '0.55rem 1rem' }}
                    onClick={(e) => {
                      e.stopPropagation()
                      setOrdered(false)
                      setCart((prev) => [...prev, { name: `${active.name} · ${pk.label}`, price: pk.price }])
                    }}
                  >
                    <Plus size={14} /> Add
                  </button>
                </div>
              </div>
            ))}
          </div>

          {cart.length > 0 && (
            <div className="mxd-card mxd-card--light" style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <strong>Snack Box ({cart.length} packs)</strong>
                <div style={{ fontSize: '0.86rem', opacity: 0.72, marginTop: '0.2rem' }}>{cart.map((c) => c.name).join(' · ')}</div>
                <strong style={{ display: 'block', marginTop: '0.35rem', fontSize: '1.35rem', color: active.accent }}>
                  Total: {inr(cart.reduce((s, c) => s + c.price, 0))}
                </strong>
              </div>
              <button type="button" className="mxd-btn" style={{ background: '#1F120E', color: '#FFFFFF' }} onClick={() => { setOrdered(true); setCart([]) }}>
                Place Demo Snack Order
              </button>
            </div>
          )}

          {ordered && (
            <div className="mxd-toast" style={{ background: '#FFFFFF' }}>
              <CheckCircle2 size={18} color="#15803D" />
              <span>Demo snack order placed! Fresh batch dispatch simulated.</span>
            </div>
          )}
        </div>
      </section>

      <DemoStudioCredit brandName="Cruncha! Foods India" onNavigatePath={onNavigatePath} light />
    </div>
  )
}
