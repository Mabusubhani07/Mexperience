import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Cpu, Layers, ShieldCheck, Sparkles } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import CinematicMediaStage from './CinematicMediaStage'
import { LaserMonolithIntro } from './UniqueIntros'

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`

const FINISHES = [
  { id: 'titanium', name: 'Natural Grade-5 Titanium', hex: '#A1A1AA' },
  { id: 'midnight', name: 'Obsidian Anodized', hex: '#18181B' },
  { id: 'cobalt', name: 'Deep Sapphire Slate', hex: '#1E3A8A' },
  { id: 'desert', name: 'Brushed Champagne Alloy', hex: '#C2A689' },
]

const STORAGES = [
  { label: '256 GB Unified', price: 119900 },
  { label: '512 GB Unified', price: 139900 },
  { label: '1 TB Pro Studio', price: 169900 },
]

const HARDWARE_LAYERS = [
  { id: 'glass', name: 'Sapphire-Ceramic Micro-OLED Display', spec: '2,800 nits peak · 1–120Hz ProMotion · 0.6mm bezel', offset: -64, bg: 'linear-gradient(135deg, #38BDF8, #1D4ED8)' },
  { id: 'silicon', name: 'A19 Pro 2nm Neural Silicon', spec: '48 TOPS on-device engine · Ray-traced GPU · 16-core NPU', offset: -22, bg: 'linear-gradient(135deg, #312E81, #1E1B4B)' },
  { id: 'vapor', name: 'Graphene Vapor Thermal Chamber', spec: 'Sustained 4K120 ProRes capture with zero throttling', offset: 22, bg: 'linear-gradient(135deg, #0F766E, #115E59)' },
  { id: 'frame', name: 'Aerospace Grade-5 Titanium Unibody', spec: 'CNC-milled solid billet · IP68 sealed · 184g total mass', offset: 64, bg: 'linear-gradient(135deg, #52525B, #27272A)' },
]

export default function Campaign11Technology({ onNavigatePath }) {
  const [exploded, setExploded] = useState(true)
  const [activeLayer, setActiveLayer] = useState(HARDWARE_LAYERS[1])
  const [finish, setFinish] = useState(FINISHES[0])
  const [storage, setStorage] = useState(STORAGES[1])
  const [ordered, setOrdered] = useState(false)

  return (
    <div className="mxd" style={{ background: '#F5F5F7', color: '#111113', fontFamily: 'var(--f-grotesk)' }}>
      <LaserMonolithIntro />
      <DemoBackPill onNavigatePath={onNavigatePath} light />

      <nav className="mxd-nav mxd-nav--light" style={{ background: 'rgba(245,245,247,0.9)' }}>
        <div className="mxd-nav__brand">
          <Cpu size={18} color="#2563EB" />
          <span>AURA HARDWARE</span>
        </div>
        <div className="mxd-nav__links">
          <a href="#c11-film">Keynote Film</a>
          <a href="#c11-explode">Exploded Architecture</a>
          <a href="#c11-buy">Configure</a>
        </div>
        <a href="#c11-buy" className="mxd-btn" style={{ background: '#111113', color: '#FFFFFF' }}>
          Pre-Order
        </a>
      </nav>

      {/* Apple-Style Flagship Product Film Opening */}
      <header id="c11-film" className="mxd-sec" style={{ paddingTop: '7.5rem', background: '#09090B', color: '#F5F5F7' }}>
        <div className="mxd-wrap">
          <div style={{ textAlign: 'center', maxWidth: '72ch', margin: '0 auto 2.5rem' }}>
            <span className="mxd-kicker" style={{ color: '#60A5FA' }}>
              <Sparkles size={13} /> GRADE-5 TITANIUM · 2NM NEURAL SILICON
            </span>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              style={{ fontFamily: 'var(--f-syne)', fontSize: 'clamp(3.2rem, 7.6vw, 6.8rem)', lineHeight: 0.92, fontWeight: 800, marginTop: '0.5rem' }}
            >
              AURA ONE <span style={{ color: '#60A5FA' }}>PRO.</span>
            </motion.h1>
            <p style={{ marginTop: '1rem', opacity: 0.78, fontSize: '1.05rem', lineHeight: 1.65 }}>
              Forged from solid titanium billet. Scroll-scrubbed studio hardware showcase wired to
              auto-play <code>/media/commercials/11-technology.mp4</code>. Starting at {inr(119900)}.
            </p>
          </div>

          {/* Dedicated Sleek Apple-Style Dark Titanium Device Showcase (Zero Car Image!) */}
          <div
            style={{
              position: 'relative',
              borderRadius: '28px',
              padding: 'clamp(2.25rem, 5vw, 4rem)',
              background: 'radial-gradient(circle at 50% 35%, rgba(59,130,246,0.22), #09090B 68%)',
              border: '1px solid rgba(255,255,255,0.12)',
              display: 'grid',
              placeItems: 'center',
              minHeight: '420px',
              overflow: 'hidden',
              marginBottom: '1.75rem',
            }}
          >
            <motion.div
              animate={{ rotateY: [-14, 14, -14], y: [0, -10, 0] }}
              transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                width: 'min(100%, 420px)',
                height: '220px',
                borderRadius: '34px',
                background: `linear-gradient(135deg, ${finish.hex} 0%, #27272A 48%, #09090B 100%)`,
                border: '2px solid rgba(255,255,255,0.28)',
                boxShadow: '0 40px 90px -20px rgba(37,99,235,0.45), inset 0 1px 18px rgba(255,255,255,0.35)',
                padding: '1.75rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.7rem', letterSpacing: '0.18em', color: '#93C5FD', fontWeight: 700 }}>
                <span>AURA ONE PRO · TITANIUM</span>
                <span>A19 NEURAL · 2NM</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                {[0, 1, 2].map((lens) => (
                  <span
                    key={lens}
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: '999px',
                      background: 'radial-gradient(circle at 35% 35%, #60A5FA, #0F172A 62%, #000000 100%)',
                      border: '2px solid rgba(255,255,255,0.28)',
                      boxShadow: 'inset 0 0 12px rgba(96,165,250,0.6)',
                    }}
                  />
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', opacity: 0.85 }}>
                <span>{finish.name}</span>
                <strong>{storage.label}</strong>
              </div>
              <div className="mx-noeme__sheen" />
            </motion.div>
          </div>

          <CinematicMediaStage
            videoSrc="/media/commercials/11-technology.mp4"
            expectedFile="11-technology.mp4"
            poster="/media/demos/design-campus.jpg"
            alt="Aura One Pro flagship studio hardware launch slot"
            badge="11-TECHNOLOGY.MP4 · HARDWARE ROTATION SLOT"
            aspect="16/7.5"
            scrollScrub
          />
        </div>
      </header>

      {/* Interactive Exploded-View Internal Hardware Dissector */}
      <section id="c11-explode" className="mxd-sec" style={{ background: '#FFFFFF' }}>
        <div className="mxd-wrap mxd-2col" style={{ alignItems: 'center' }}>
          <div style={{ padding: '3rem 2rem', borderRadius: '28px', background: '#09090B', color: '#FFFFFF', minHeight: '430px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="mxd-kicker" style={{ color: '#60A5FA' }}><Layers size={13} /> INTERNAL ARCHITECTURE</span>
              <button
                type="button"
                className="mxd-pill"
                style={{ background: exploded ? '#2563EB' : 'transparent', borderColor: '#60A5FA', color: '#FFFFFF' }}
                onClick={() => setExploded((v) => !v)}
              >
                {exploded ? 'Assemble Device' : 'Explode Layers'}
              </button>
            </div>

            <div style={{ position: 'relative', width: 'min(100%, 310px)', height: '240px', display: 'grid', placeItems: 'center', perspective: '900px' }}>
              {HARDWARE_LAYERS.map((layer) => {
                const selected = activeLayer.id === layer.id
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setActiveLayer(layer)}
                    style={{
                      position: 'absolute',
                      width: '250px',
                      height: '130px',
                      borderRadius: '20px',
                      background: layer.bg,
                      border: selected ? '2px solid #FFFFFF' : '1px solid rgba(255,255,255,0.28)',
                      color: '#FFFFFF',
                      fontWeight: 700,
                      fontSize: '0.72rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                      transform: `rotateX(52deg) rotateZ(-28deg) translateZ(${exploded ? -layer.offset : 0}px)`,
                      transition: 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease',
                      boxShadow: selected ? '0 24px 48px rgba(37,99,235,0.45)' : '0 14px 32px rgba(0,0,0,0.45)',
                    }}
                  >
                    {layer.name.split(' ')[0]}
                  </button>
                )
              })}
            </div>

            <small style={{ opacity: 0.65 }}>Click any separated layer to inspect specifications</small>
          </div>

          <div>
            <span className="mxd-kicker" style={{ color: '#2563EB' }}>PRECISION ENGINEERING</span>
            <h2 style={{ fontFamily: 'var(--f-syne)', fontSize: 'clamp(2.1rem, 4.4vw, 3.4rem)', marginTop: '0.4rem' }}>
              {activeLayer.name}
            </h2>
            <p style={{ marginTop: '0.85rem', fontSize: '1.02rem', opacity: 0.78, lineHeight: 1.7 }}>{activeLayer.spec}</p>

            <div style={{ display: 'grid', gap: '0.65rem', marginTop: '1.5rem' }}>
              {HARDWARE_LAYERS.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => {
                    setExploded(true)
                    setActiveLayer(l)
                  }}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.85rem 1.1rem',
                    borderRadius: '14px',
                    border: activeLayer.id === l.id ? '1px solid #2563EB' : '1px solid rgba(17,17,19,0.1)',
                    background: activeLayer.id === l.id ? '#EFF6FF' : '#F8FAFC',
                    color: '#111113',
                    fontFamily: 'inherit',
                    fontWeight: 600,
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                  }}
                >
                  <span>{l.name}</span>
                  <span style={{ color: '#2563EB' }}>Inspect →</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* India Finish & Storage Pre-Order Configurator */}
      <section id="c11-buy" className="mxd-sec">
        <div className="mxd-wrap mxd-2col">
          <div>
            <span className="mxd-kicker" style={{ color: '#2563EB' }}>CONFIGURE YOUR AURA ONE PRO</span>
            <h2 style={{ fontFamily: 'var(--f-syne)', fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)', marginTop: '0.35rem' }}>
              {inr(storage.price)}
            </h2>
            <p style={{ opacity: 0.72, marginTop: '0.4rem' }}>
              Or No-Cost EMI from <strong>{inr(Math.round(storage.price / 12))}/mo</strong> for 12 months. Incl. GST.
            </p>

            <div style={{ marginTop: '1.5rem' }}>
              <span className="mxd-kicker" style={{ opacity: 0.65, marginBottom: '0.6rem' }}>FINISH: {finish.name}</span>
              <div className="mxd-pills">
                {FINISHES.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className="mxd-pill mxd-pill--light"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', background: finish.id === f.id ? '#111113' : '#FFFFFF', color: finish.id === f.id ? '#FFFFFF' : '#111113' }}
                    onClick={() => setFinish(f)}
                  >
                    <span style={{ width: 12, height: 12, borderRadius: '999px', background: f.hex, display: 'inline-block' }} />
                    {f.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '1.35rem' }}>
              <span className="mxd-kicker" style={{ opacity: 0.65, marginBottom: '0.6rem' }}>STORAGE CAPACITY</span>
              <div className="mxd-pills">
                {STORAGES.map((st) => (
                  <button
                    key={st.label}
                    type="button"
                    className="mxd-pill mxd-pill--light"
                    style={storage.label === st.label ? { background: '#2563EB', color: '#FFFFFF', borderColor: '#2563EB' } : undefined}
                    onClick={() => setStorage(st)}
                  >
                    {st.label} · {inr(st.price)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mxd-card mxd-card--light">
            <span className="mxd-kicker" style={{ color: '#2563EB' }}><ShieldCheck size={13} /> INDIA PRE-ORDER SUMMARY</span>
            <h3 style={{ fontSize: '1.5rem', marginTop: '0.45rem' }}>Aura One Pro</h3>
            <p style={{ opacity: 0.72, marginTop: '0.3rem' }}>{finish.name} · {storage.label}</p>
            <div style={{ padding: '1rem', borderRadius: '14px', background: '#F5F5F7', marginBlock: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span>Total Payable (incl. GST)</span>
              <strong style={{ fontSize: '1.5rem', color: '#111113' }}>{inr(storage.price)}</strong>
            </div>
            <button type="button" className="mxd-btn mxd-btn--full" style={{ background: '#2563EB', color: '#FFFFFF' }} onClick={() => setOrdered(true)}>
              Reserve Demo Pre-Order
            </button>
            {ordered && (
              <div className="mxd-toast">
                <CheckCircle2 size={18} color="#15803D" />
                <span>Demo pre-order logged for Aura One Pro ({finish.name} · {storage.label} · {inr(storage.price)}).</span>
              </div>
            )}
          </div>
        </div>
      </section>

      <DemoStudioCredit brandName="Aura Hardware" onNavigatePath={onNavigatePath} light />
    </div>
  )
}
