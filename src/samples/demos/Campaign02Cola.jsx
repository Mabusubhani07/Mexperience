import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Droplets, Flame, Plus, ShoppingBag, Snowflake, Sparkles } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import CinematicMediaStage from './CinematicMediaStage'

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`

const COLA_CHAPTERS = [
  {
    num: '01',
    kicker: 'CHILLED TO 4°C',
    title: 'CRACK THE CAP.',
    copy: 'A sharp metallic hiss breaks the frost seal. Micro-carbonation awakens inside heavy flint glass.',
    bg: '#1A0407',
    accent: '#EF4444',
    liquidHeight: 18,
    pourStream: false,
    iceFloat: false,
    specs: null,
  },
  {
    num: '02',
    kicker: 'HIGH-VOL CARBONATION',
    title: 'POUR THE FIZZ.',
    copy: 'A continuous ribbon of spiced ruby caramel cascades smoothly down chilled crystal walls.',
    bg: '#2B060B',
    accent: '#F87171',
    liquidHeight: 54,
    pourStream: true,
    iceFloat: false,
    specs: null,
  },
  {
    num: '03',
    kicker: 'CRYSTAL TUMBLER',
    title: 'HIT THE ICE.',
    copy: 'Hand-cut clear ice cubes crackle on contact as fine effervescent mist rises above the rim.',
    bg: '#3B080F',
    accent: '#FCA5A5',
    liquidHeight: 78,
    pourStream: true,
    iceFloat: true,
    specs: null,
  },
  {
    num: '04',
    kicker: 'INDIAN BOTANICAL RECIPE',
    title: 'TASTE THE SPICE.',
    copy: 'Infused with real kola nut, Nagpur orange zest, roasted Ceylon cinnamon, and fresh Gondhoraj lime.',
    bg: '#FFF5F5',
    accent: '#DC2626',
    light: true,
    liquidHeight: 88,
    pourStream: false,
    iceFloat: true,
    specs: [
      ['CARBONATION', '4.2 Vol CO₂', 'Crisp micro-bubbles'],
      ['SERVE TEMP', '4°C Ideal', 'Ice-cold glass bottle'],
      ['BOTANICALS', '7 Real Spices', 'Zero synthetic caramel'],
    ],
  },
]

const VARIANTS = [
  { id: 'classic', name: 'Zinga Original Spice', desc: 'Bold kola nut, toasted cinnamon & crisp cane sugar.', price250: 40, crate: 449, color: '#DC2626' },
  { id: 'zero', name: 'Zinga Zero Sugar', desc: 'Full fiery fizz and botanical kick with 0 kcal.', price250: 40, crate: 449, color: '#111827' },
  { id: 'lime', name: 'Zinga Nimbu Twist', desc: 'Zesty Gondhoraj lime & black-salt summer refresher.', price250: 45, crate: 499, color: '#15803D' },
]

export default function Campaign02Cola({ onNavigatePath }) {
  const storyRef = useRef(null)
  const bubbleCanvasRef = useRef(null)
  const [chapterIdx, setChapterIdx] = useState(0)
  const [scrollP, setScrollP] = useState(0)
  const [variant, setVariant] = useState(VARIANTS[0])
  const [bag, setBag] = useState([])
  const [ordered, setOrdered] = useState(false)

  // Scroll-scrubbed chapter progress
  useEffect(() => {
    const onScroll = () => {
      const el = storyRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = Math.max(1, el.offsetHeight - window.innerHeight)
      const p = Math.max(0, Math.min(1, -rect.top / total))
      setScrollP(p)
      const idx = Math.min(COLA_CHAPTERS.length - 1, Math.floor(p * COLA_CHAPTERS.length))
      setChapterIdx(idx)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Real 60fps HTML5 Canvas Rising Effervescent Carbonation Bubbles
  useEffect(() => {
    const canvas = bubbleCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0
    const bubbles = Array.from({ length: 68 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.5 + Math.random() * 4.2,
      vy: 0.0018 + Math.random() * 0.0042,
      wobble: Math.random() * Math.PI * 2,
      alpha: 0.16 + Math.random() * 0.45,
    }))

    const resize = () => {
      canvas.width = canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 2)
      canvas.height = canvas.clientHeight * Math.min(window.devicePixelRatio || 1, 2)
    }
    resize()
    window.addEventListener('resize', resize)

    const tick = (t) => {
      rafId = requestAnimationFrame(tick)
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)

      for (const b of bubbles) {
        b.y -= b.vy
        if (b.y < -0.05) {
          b.y = 1.05
          b.x = Math.random()
        }
        const px = b.x * w + Math.sin(t * 0.002 + b.wobble) * 10
        const py = b.y * h
        ctx.beginPath()
        ctx.arc(px, py, b.r * (window.devicePixelRatio || 1), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 238, 238, ${b.alpha})`
        ctx.fill()
      }
    }
    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  const active = COLA_CHAPTERS[chapterIdx]

  return (
    <div className="mxd" style={{ background: '#FFF5F5', color: '#1F080B' }}>
      <DemoBackPill onNavigatePath={onNavigatePath} light={Boolean(active.light)} />

      <nav className="mxd-nav" style={{ background: 'rgba(185, 28, 28, 0.92)' }}>
        <div className="mxd-nav__brand">
          <Droplets size={18} color="#FEF08A" />
          <span style={{ fontFamily: 'var(--f-anton)', letterSpacing: '0.1em', fontSize: '1.1rem' }}>ZINGA COLA</span>
        </div>
        <div className="mxd-nav__links">
          <a href="#cola-story">Scroll Pour</a>
          <a href="#cola-film">TV Commercial</a>
          <a href="#cola-shop">Order Crates</a>
        </div>
        <a href="#cola-shop" className="mxd-btn" style={{ background: '#FFFFFF', color: '#B91C1C' }}>
          <ShoppingBag size={14} /> Bag ({bag.length})
        </a>
      </nav>

      {/* 4-Chapter Pinned Scroll-Scrubbed Cola Pour & Carbonation Experience */}
      <section
        id="cola-story"
        ref={storyRef}
        style={{
          position: 'relative',
          height: '340vh',
          background: active.bg,
          color: active.light ? '#1F080B' : '#FFF5F5',
          transition: 'background-color 0.7s ease, color 0.5s ease',
        }}
      >
        <div
          style={{
            position: 'sticky',
            top: 0,
            height: '100vh',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {/* Live 60fps Rising Carbonation Bubbles Canvas */}
          <canvas
            ref={bubbleCanvasRef}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1 }}
          />

          <div className="mxd-wrap mxd-2col" style={{ position: 'relative', zIndex: 3, alignItems: 'center' }}>
            {/* Left Synchronized Chapter Story */}
            <div>
              <span className="mxd-kicker" style={{ color: active.accent }}>
                <Sparkles size={13} /> CHAPTER {active.num} / 04 · {active.kicker}
              </span>
              <motion.h1
                key={active.num}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                style={{ fontFamily: 'var(--f-anton)', fontSize: 'clamp(3.2rem, 7.6vw, 6.8rem)', lineHeight: 0.9, marginTop: '0.5rem' }}
              >
                {active.title}
              </motion.h1>
              <p style={{ marginTop: '1rem', maxWidth: '42ch', fontSize: '1.05rem', lineHeight: 1.7, opacity: 0.85 }}>
                {active.copy}
              </p>

              {/* Chapter Scrub Indicator Dots */}
              <div style={{ display: 'flex', gap: '0.55rem', marginTop: '1.75rem', alignItems: 'center' }}>
                {COLA_CHAPTERS.map((c, idx) => (
                  <span
                    key={c.num}
                    style={{
                      width: idx === chapterIdx ? 36 : 10,
                      height: 10,
                      borderRadius: 999,
                      background: idx === chapterIdx ? active.accent : 'rgba(255,255,255,0.28)',
                      transition: 'all 0.35s ease',
                    }}
                  />
                ))}
                <small style={{ marginLeft: '0.5rem', opacity: 0.65, letterSpacing: '0.14em' }}>
                  SCROLL TO POUR ({Math.round(scrollP * 100)}%)
                </small>
              </div>

              {active.specs && (
                <div className="mxd-3col" style={{ marginTop: '1.75rem', gap: '0.75rem' }}>
                  {active.specs.map(([k, v, sub]) => (
                    <div key={k} className="mxd-card mxd-card--light" style={{ padding: '0.9rem' }}>
                      <small style={{ color: '#DC2626', fontSize: '0.62rem', fontWeight: 800, letterSpacing: '0.14em' }}>{k}</small>
                      <strong style={{ display: 'block', fontSize: '1.15rem', marginTop: '0.2rem' }}>{v}</strong>
                      <small style={{ opacity: 0.65, fontSize: '0.72rem' }}>{sub}</small>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right Interactive Glass Tumbler & Live Liquid Pour Choreography */}
            <div style={{ display: 'grid', placeItems: 'center' }}>
              <div
                style={{
                  position: 'relative',
                  width: 'min(100%, 320px)',
                  height: '420px',
                  borderRadius: '26px 26px 46px 46px',
                  border: active.light ? '3px solid rgba(185,28,28,0.24)' : '3px solid rgba(255,255,255,0.28)',
                  background: active.light ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.06)',
                  backdropFilter: 'blur(12px)',
                  overflow: 'hidden',
                  boxShadow: '0 40px 90px -28px rgba(0,0,0,0.6)',
                }}
              >
                {/* Live Pouring Ruby Stream */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: active.pourStream ? 18 : 0,
                    height: `${100 - active.liquidHeight + 12}%`,
                    background: 'linear-gradient(180deg, #991B1B, #DC2626, #450A0A)',
                    transition: 'width 0.45s ease, height 0.55s ease',
                    boxShadow: '0 0 24px rgba(239,68,68,0.65)',
                    zIndex: 2,
                  }}
                />

                {/* Rising Spiced Cola Liquid Level */}
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: `${active.liquidHeight}%`,
                    background: 'linear-gradient(180deg, #DC2626 0%, #7F1D1D 32%, #290407 100%)',
                    transition: 'height 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
                    zIndex: 3,
                  }}
                >
                  {/* Fizz Foam Collar */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 18,
                      background: 'linear-gradient(180deg, rgba(254,226,226,0.92), rgba(220,38,38,0.1))',
                    }}
                  />

                  {/* Floating Crystal Ice Cubes */}
                  {active.iceFloat && (
                    <>
                      <motion.div
                        animate={{ y: [0, -8, 0], rotate: [-12, -6, -12] }}
                        transition={{ duration: 3.4, repeat: Infinity }}
                        style={{ position: 'absolute', top: 24, left: '18%', width: 64, height: 64, borderRadius: 14, background: 'rgba(255,255,255,0.34)', border: '1px solid rgba(255,255,255,0.65)', backdropFilter: 'blur(4px)' }}
                      />
                      <motion.div
                        animate={{ y: [0, 7, 0], rotate: [16, 22, 16] }}
                        transition={{ duration: 4.1, repeat: Infinity }}
                        style={{ position: 'absolute', top: 38, right: '16%', width: 58, height: 58, borderRadius: 14, background: 'rgba(255,255,255,0.28)', border: '1px solid rgba(255,255,255,0.58)', backdropFilter: 'blur(4px)' }}
                      />
                    </>
                  )}
                </div>

                {/* Bottle Label Stamp */}
                <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', zIndex: 5, pointerEvents: 'none' }}>
                  <div style={{ padding: '0.65rem 1.35rem', borderRadius: 999, background: '#DC2626', color: '#FFFFFF', fontFamily: 'var(--f-anton)', fontSize: '1.5rem', letterSpacing: '0.08em', boxShadow: '0 14px 30px rgba(0,0,0,0.4)' }}>
                    ZINGA · 4°C
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scroll-Scrubbed TV Commercial Film Slot */}
      <section id="cola-film" className="mxd-sec" style={{ background: '#FFFFFF' }}>
        <div className="mxd-wrap mxd-2col" style={{ alignItems: 'center' }}>
          <CinematicMediaStage
            videoSrc="/media/commercials/02-cola.mp4"
            expectedFile="02-cola.mp4"
            poster="/media/demos/gourmet-dining.jpg"
            alt="Zinga Cola ice-cold commercial film slot"
            badge="02-COLA.MP4 · TV COMMERCIAL SLOT"
            aspect="16/10"
            scrollScrub
          />
          <div>
            <span className="mxd-kicker" style={{ color: '#DC2626' }}><Snowflake size={13} /> BOTTLED IN HEAVY GLASS</span>
            <h2 style={{ fontFamily: 'var(--f-anton)', fontSize: 'clamp(2.2rem, 4.6vw, 3.6rem)', marginTop: '0.35rem' }}>
              CRAFTED FOR REAL INDIAN SUMMERS
            </h2>
            <p style={{ marginTop: '0.85rem', opacity: 0.78, lineHeight: 1.7 }}>
              Zero high-fructose corn syrup. Brewed with roasted cane sugar, Nagpur citrus oils, and
              high-pressure micro-carbonation that holds its bite down to the very last sip.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Variant & Chilled Crate Store in INR */}
      <section id="cola-shop" className="mxd-sec" style={{ background: '#FEE2E2' }}>
        <div className="mxd-wrap">
          <span className="mxd-kicker" style={{ color: '#B91C1C' }}><Flame size={13} /> DIRECT CHILLER DELIVERY</span>
          <h2 style={{ fontFamily: 'var(--f-anton)', fontSize: 'clamp(2.2rem, 4.6vw, 3.6rem)', marginTop: '0.35rem', marginBottom: '2rem' }}>
            STOCK YOUR CHILLER
          </h2>

          <div className="mxd-3col">
            {VARIANTS.map((v) => (
              <article key={v.id} onClick={() => setVariant(v)} className="mxd-card mxd-card--light" style={{ cursor: 'pointer', borderColor: variant.id === v.id ? v.color : undefined }}>
                <span className="mxd-kicker" style={{ color: v.color }}>250 ML GLASS BOTTLE</span>
                <h3 style={{ fontFamily: 'var(--f-anton)', fontSize: '1.65rem', marginTop: '0.4rem' }}>{v.name}</h3>
                <p style={{ marginTop: '0.45rem', opacity: 0.74, fontSize: '0.9rem', lineHeight: 1.6 }}>{v.desc}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid rgba(31,8,11,0.1)' }}>
                  <div>
                    <small style={{ display: 'block', opacity: 0.6, fontSize: '0.7rem' }}>12-BOTTLE CRATE</small>
                    <strong style={{ fontSize: '1.35rem', color: v.color }}>{inr(v.crate)}</strong>
                  </div>
                  <button
                    type="button"
                    className="mxd-btn"
                    style={{ background: v.color, color: '#FFFFFF', padding: '0.55rem 1rem' }}
                    onClick={(e) => {
                      e.stopPropagation()
                      setOrdered(false)
                      setBag((prev) => [...prev, { name: `${v.name} (12-Crate)`, price: v.crate }])
                    }}
                  >
                    <Plus size={14} /> Add Crate
                  </button>
                </div>
              </article>
            ))}
          </div>

          {bag.length > 0 && (
            <div className="mxd-card mxd-card--light" style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <strong>Chiller Cart ({bag.length} crates)</strong>
                <div style={{ fontSize: '0.86rem', opacity: 0.72, marginTop: '0.2rem' }}>{bag.map((b) => b.name).join(' · ')}</div>
                <strong style={{ display: 'block', marginTop: '0.35rem', fontSize: '1.35rem', color: '#DC2626' }}>
                  Total: {inr(bag.reduce((s, b) => s + b.price, 0))}
                </strong>
              </div>
              <button type="button" className="mxd-btn" style={{ background: '#DC2626', color: '#FFFFFF' }} onClick={() => { setOrdered(true); setBag([]) }}>
                Confirm Demo Crate Order
              </button>
            </div>
          )}

          {ordered && (
            <div className="mxd-toast" style={{ background: '#FFFFFF' }}>
              <CheckCircle2 size={18} color="#15803D" />
              <span>Demo chilled crate order confirmed — zero real charge processed.</span>
            </div>
          )}
        </div>
      </section>

      <DemoStudioCredit brandName="Zinga Cola India" onNavigatePath={onNavigatePath} light />
    </div>
  )
}
