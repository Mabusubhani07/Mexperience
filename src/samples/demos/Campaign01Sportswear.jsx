import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Flame, Plus, ShoppingBag, Sparkles, Zap } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import CinematicMediaStage from './CinematicMediaStage'
import { TrackStopwatchIntro } from './UniqueIntros'

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`

const CHAPTERS = [
  {
    id: 'sprint',
    num: '01',
    title: 'URBAN SPRINT',
    sub: '05:30 AM · MG Road Flyover · Tracking Shot',
    copy: 'Zero drag warp-knit mesh engineered to vent heat at 18 km/h across humid Indian mornings.',
    metric: '188g Featherweight',
  },
  {
    id: 'strike',
    num: '02',
    title: 'CARBON STRIKE',
    sub: 'Macro Road Contact · 1000fps Slow-Mo',
    copy: 'Full-length forked carbon propulsion plate returning 87% energy on every heel-to-toe transition.',
    metric: '87% Energy Return',
  },
  {
    id: 'airtime',
    num: '03',
    title: 'AIRTIME VELOCITY',
    sub: 'Elevated Stride · Concrete Stadium',
    copy: 'Dual-density supercritical nitrogen foam tuned for marathon distance without bottoming out.',
    metric: '42.2 km Race Ready',
  },
]

const GEAR = [
  { id: 'sp-shoe', name: 'Veloce Carbon Pro 3.0', cat: 'Race Footwear', price: 14999, img: '/media/demos/prod-sneaker.jpg', sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'] },
  { id: 'sp-knit', name: 'Thermo-Regulate Warmup Knit', cat: 'Performance Apparel', price: 5499, img: '/media/demos/prod-sweater.jpg', sizes: ['S', 'M', 'L', 'XL'] },
  { id: 'sp-kit', name: 'Monochrome City Run Ensemble', cat: 'Full Kit', price: 11499, img: '/media/demos/fashion-lookbook.jpg', sizes: ['S', 'M', 'L', 'XL'] },
]

export default function Campaign01Sportswear({ onNavigatePath }) {
  const [chapter, setChapter] = useState(CHAPTERS[0])
  const [size, setSize] = useState('UK 9')
  const [bag, setBag] = useState([])
  const [ordered, setOrdered] = useState(false)

  const addItem = (item) => {
    setOrdered(false)
    setBag((prev) => [...prev, { name: `${item.name} (${size})`, price: item.price }])
  }

  return (
    <div className="mxd" style={{ background: '#FFFFFF', color: '#0F172A', fontFamily: 'var(--f-grotesk)' }}>
      <TrackStopwatchIntro />
      <DemoBackPill onNavigatePath={onNavigatePath} light />

      <nav className="mxd-nav mxd-nav--light">
        <div className="mxd-nav__brand">
          <Zap size={18} color="#2563EB" />
          <span>VELOCE ATHLETICS</span>
        </div>
        <div className="mxd-nav__links">
          <a href="#c01-film">Campaign Film</a>
          <a href="#c01-scenes">3 Scenes</a>
          <a href="#c01-shop">Race Collection</a>
        </div>
        <a href="#c01-bag" className="mxd-btn" style={{ background: '#2563EB', color: '#FFFFFF' }}>
          <ShoppingBag size={14} /> Bag ({bag.length})
        </a>
      </nav>

      {/* Scroll-Scrubbed Adidas-Style Athletic Campaign Opening */}
      <header id="c01-film" className="mxd-sec" style={{ paddingTop: '7rem', background: '#F8FAFC' }}>
        <div className="mxd-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2rem' }}>
            <div>
              <span className="mxd-kicker" style={{ color: '#2563EB' }}>
                <Sparkles size={13} /> VELOCE 2026 COMMERCIAL CAMPAIGN · BENGALURU STREETS
              </span>
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                style={{ fontFamily: 'var(--f-anton)', fontSize: 'clamp(3.6rem, 9vw, 8rem)', lineHeight: 0.88, marginTop: '0.5rem', color: '#0F172A' }}
              >
                OUTRUN <span style={{ color: '#2563EB' }}>GRAVITY.</span>
              </motion.h1>
            </div>
            <p style={{ maxWidth: '40ch', opacity: 0.76, lineHeight: 1.65 }}>
              Scroll-synchronized athletic commercial stage wired to auto-play{' '}
              <code>/media/commercials/01-sportswear.mp4</code>. Carbon-plated race footwear from {inr(14999)}.
            </p>
          </div>

          <CinematicMediaStage
            videoSrc="/media/commercials/01-sportswear.mp4"
            expectedFile="01-sportswear.mp4"
            poster="/media/demos/fitness-athlete.jpg"
            alt="Veloce Athletics urban sprint campaign"
            badge="01-SPORTSWEAR.MP4 · SCROLL-SCRUB READY"
            aspect="16/8.5"
            scrollScrub
          >
            <div style={{ position: 'absolute', bottom: '1.25rem', left: '1.25rem', right: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', padding: '0.9rem 1.25rem', borderRadius: '16px', background: 'rgba(15,23,42,0.82)', backdropFilter: 'blur(12px)', color: '#FFFFFF', zIndex: 4 }}>
              <div>
                <small style={{ color: '#60A5FA', fontSize: '0.68rem', letterSpacing: '0.16em', fontWeight: 700 }}>SCENE {chapter.num} · {chapter.sub}</small>
                <div style={{ fontSize: '1.05rem', fontWeight: 700 }}>{chapter.title} — {chapter.metric}</div>
              </div>
              <a href="#c01-shop" className="mxd-btn" style={{ background: '#2563EB', color: '#FFFFFF', padding: '0.6rem 1.2rem' }}>
                Shop The Film
              </a>
            </div>
          </CinematicMediaStage>
        </div>
      </header>

      {/* Moving Kinetic Athletic Ticker */}
      <div className="mxd-marquee" style={{ background: '#2563EB', color: '#FFFFFF' }}>
        <div className="mxd-marquee__track">
          <span>CARBON PRO 3.0 · 188G</span>
          <span>⚡</span>
          <span>87% ENERGY RETURN</span>
          <span>⚡</span>
          <span>ENGINEERED FOR INDIAN ASPHALT</span>
          <span>⚡</span>
          <span>FREE EXPRESS SHIPPING</span>
          <span>⚡</span>
          <span>CARBON PRO 3.0 · 188G</span>
          <span>⚡</span>
          <span>87% ENERGY RETURN</span>
        </div>
      </div>

      {/* Synchronized Campaign Scene Storyboard */}
      <section id="c01-scenes" className="mxd-sec">
        <div className="mxd-wrap">
          <span className="mxd-kicker" style={{ color: '#2563EB' }}>DIRECTOR&rsquo;S CUT CHAPTERS</span>
          <h2 style={{ fontFamily: 'var(--f-anton)', fontSize: 'clamp(2.2rem, 4.6vw, 3.6rem)', marginTop: '0.35rem', marginBottom: '2rem' }}>
            INSIDE THE COMMERCIAL
          </h2>
          <div className="mxd-3col">
            {CHAPTERS.map((ch) => (
              <article
                key={ch.id}
                onClick={() => setChapter(ch)}
                className="mxd-card mxd-card--light"
                style={{ cursor: 'pointer', borderColor: chapter.id === ch.id ? '#2563EB' : undefined, background: chapter.id === ch.id ? '#EFF6FF' : '#FFFFFF' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontFamily: 'var(--f-anton)', fontSize: '2.2rem', color: '#2563EB' }}>{ch.num}</strong>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0F172A' }}>{ch.metric}</span>
                </div>
                <h3 style={{ fontFamily: 'var(--f-anton)', fontSize: '1.65rem', marginTop: '0.5rem' }}>{ch.title}</h3>
                <small style={{ display: 'block', opacity: 0.6, marginTop: '0.2rem' }}>{ch.sub}</small>
                <p style={{ marginTop: '0.65rem', fontSize: '0.9rem', lineHeight: 1.65, opacity: 0.78 }}>{ch.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Race Collection Shopping */}
      <section id="c01-shop" className="mxd-sec" style={{ background: '#F1F5F9' }}>
        <div className="mxd-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2rem' }}>
            <div>
              <span className="mxd-kicker" style={{ color: '#2563EB' }}><Flame size={13} /> FEATURED IN THE FILM</span>
              <h2 style={{ fontFamily: 'var(--f-anton)', fontSize: 'clamp(2.2rem, 4.6vw, 3.6rem)', marginTop: '0.35rem' }}>
                RACE DAY GEAR
              </h2>
            </div>
            <div className="mxd-size-grid">
              {['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'].map((sz) => (
                <button key={sz} type="button" className={`mxd-size-btn ${size === sz ? 'is-active' : ''}`} style={size === sz ? { background: '#2563EB', borderColor: '#2563EB' } : undefined} onClick={() => setSize(sz)}>
                  {sz}
                </button>
              ))}
            </div>
          </div>

          <div className="mxd-3col">
            {GEAR.map((g) => (
              <article key={g.id} className="mxd-card mxd-card--light">
                <div style={{ aspectRatio: '4/3', borderRadius: '14px', overflow: 'hidden', marginBottom: '1rem', background: '#F8FAFC' }}>
                  <img src={g.img} alt={g.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <span className="mxd-kicker" style={{ color: '#2563EB', fontSize: '0.66rem' }}>{g.cat}</span>
                <h3 style={{ fontSize: '1.15rem', marginTop: '0.3rem' }}>{g.name}</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.1rem', paddingTop: '0.9rem', borderTop: '1px solid rgba(15,23,42,0.08)' }}>
                  <strong style={{ fontSize: '1.2rem' }}>{inr(g.price)}</strong>
                  <button type="button" className="mxd-btn" style={{ background: '#0F172A', color: '#FFFFFF', padding: '0.55rem 1rem' }} onClick={() => addItem(g)}>
                    <Plus size={14} /> Add ({size})
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div id="c01-bag" style={{ marginTop: '2rem' }}>
            {bag.length > 0 && (
              <div className="mxd-card mxd-card--light" style={{ borderColor: '#2563EB', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <span className="mxd-kicker" style={{ color: '#2563EB' }}>KIT BAG ({bag.length})</span>
                  <div style={{ marginTop: '0.35rem', fontSize: '0.92rem' }}>{bag.map((b) => b.name).join(' · ')}</div>
                  <strong style={{ display: 'block', marginTop: '0.35rem', fontSize: '1.35rem' }}>
                    Total: {inr(bag.reduce((s, b) => s + b.price, 0))}
                  </strong>
                </div>
                <button type="button" className="mxd-btn" style={{ background: '#2563EB', color: '#FFFFFF' }} onClick={() => { setOrdered(true); setBag([]) }}>
                  Complete Demo Order
                </button>
              </div>
            )}
            {ordered && (
              <div className="mxd-toast">
                <CheckCircle2 size={18} color="#15803D" />
                <span>Demo sportswear order confirmed — free express dispatch across India.</span>
              </div>
            )}
          </div>
        </div>
      </section>

      <DemoStudioCredit brandName="Veloce Athletics" onNavigatePath={onNavigatePath} light />
    </div>
  )
}
