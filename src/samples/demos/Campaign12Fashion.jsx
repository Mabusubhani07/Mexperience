import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Plus, ShoppingBag, Sparkles } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import CinematicMediaStage from './CinematicMediaStage'
import FisheyeLensGrid from './FisheyeLensGrid'
import { EditorialNotesIntro } from './UniqueIntros'

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`

const RUNWAY_LOOKS = [
  { id: 'f1', num: 'LOOK 01', name: 'Monochrome Knit & Tailored Denim', cat: 'Ready-to-Wear', price: 14900, img: '/media/demos/fashion-lookbook.jpg', detail: 'Architectural charcoal wool-knit over tailored Japanese selvedge silhouette.' },
  { id: 'f2', num: 'LOOK 02', name: 'Sculpted Horn-Handle Atelier Tote', cat: 'Leather Goods', price: 11900, img: '/media/demos/prod-tote.jpg', detail: 'Hand-stitched textured hide structured with carved natural horn handles.' },
  { id: 'f3', num: 'LOOK 03', name: 'Cloud Cashmere Draped Cowl', cat: 'Knitwear', price: 7850, img: '/media/demos/prod-sweater.jpg', detail: '420 GSM soft-brushed cashmere wool engineered for fluid runway movement.' },
  { id: 'f4', num: 'LOOK 04', name: 'Minimalist Calfskin Court Trainer', cat: 'Footwear', price: 9499, img: '/media/demos/prod-sneaker.jpg', detail: 'Pure white Italian calfskin finished with concealed waxed laces.' },
]

export default function Campaign12Fashion({ onNavigatePath }) {
  const [activeLook, setActiveLook] = useState(RUNWAY_LOOKS[0])
  const [size, setSize] = useState('M')
  const [bag, setBag] = useState([])
  const [ordered, setOrdered] = useState(false)

  const addLook = (look) => {
    setOrdered(false)
    setBag((prev) => [...prev, { name: `${look.name} (${size})`, price: look.price }])
  }

  return (
    <div className="mxd" style={{ background: '#FBFBF9', color: '#1F1815' }}>
      <EditorialNotesIntro />
      <DemoBackPill onNavigatePath={onNavigatePath} light />

      <nav className="mxd-nav mxd-nav--light" style={{ background: 'rgba(251,251,249,0.92)' }}>
        <div className="mxd-nav__brand">
          <Sparkles size={17} color="#C83E2B" />
          <span style={{ fontFamily: 'var(--f-bodoni)', letterSpacing: '0.16em' }}>MAISON KALA COUTURE</span>
        </div>
        <div className="mxd-nav__links">
          <a href="#c12-film">Runway Film</a>
          <a href="#c12-sphere">Couture Sphere</a>
          <a href="#c12-looks">Silhouettes</a>
        </div>
        <a href="#c12-bag" className="mxd-btn" style={{ background: '#1F1815', color: '#FBFBF9' }}>
          <ShoppingBag size={14} /> Bag ({bag.length})
        </a>
      </nav>

      {/* Architectural Fashion Film Opening */}
      <header id="c12-film" className="mxd-sec" style={{ paddingTop: '7.5rem' }}>
        <div className="mxd-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2.25rem' }}>
            <div>
              <span className="mxd-kicker" style={{ color: '#C83E2B' }}>AUTUMN / WINTER ARCHITECTURAL FILM · MUMBAI</span>
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                style={{ fontFamily: 'var(--f-bodoni)', fontSize: 'clamp(3.2rem, 7.6vw, 6.8rem)', lineHeight: 0.9, fontWeight: 400, marginTop: '0.5rem' }}
              >
                Movement in
                <br />
                <em style={{ color: '#C83E2B' }}>Quiet Form.</em>
              </motion.h1>
            </div>
            <p style={{ maxWidth: '40ch', opacity: 0.76, lineHeight: 1.7 }}>
              Scroll-scrubbed runway film stage wired to auto-play{' '}
              <code>/media/commercials/12-fashion.mp4</code>. Hand-finished silhouettes from {inr(7850)}.
            </p>
          </div>

          <CinematicMediaStage
            videoSrc="/media/commercials/12-fashion.mp4"
            expectedFile="12-fashion.mp4"
            poster="/media/demos/fashion-lookbook.jpg"
            alt="Maison Kala Couture architectural runway film"
            badge="12-FASHION.MP4 · RUNWAY FILM SLOT"
            aspect="16/8.2"
            scrollScrub
          />
        </div>
      </header>

      {/* 60fps Spherical Couture Archive Lens */}
      <div id="c12-sphere">
        <FisheyeLensGrid
          title="Couture Silhouette Sphere"
          subtitle="Glide across the editorial archive. Click any silhouette to inspect fabric notes or reserve."
          accent="#C83E2B"
          bg="#F6F4F0"
          categories={['All', 'Ready-to-Wear', 'Leather Goods', 'Knitwear', 'Footwear']}
          items={RUNWAY_LOOKS.map((l) => ({
            id: l.id,
            title: l.name,
            category: l.cat,
            image: l.img,
            priceLabel: inr(l.price),
            raw: l,
          }))}
          onSelectItem={(item) => {
            if (item.raw) setActiveLook(item.raw)
            const el = document.getElementById('c12-looks')
            if (el) el.scrollIntoView({ behavior: 'smooth' })
          }}
        />
      </div>

      {/* Selected Runway Look Detail & Private Trunk Show Bag */}
      <section id="c12-looks" className="mxd-sec">
        <div className="mxd-wrap">
          <div className="mxd-2col" style={{ alignItems: 'center', marginBottom: '2.5rem' }}>
            <div style={{ borderRadius: '24px', overflow: 'hidden', aspectRatio: '4/3.4', background: '#F2EFEA' }}>
              <img src={activeLook.img} alt={activeLook.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>

            <div className="mxd-card mxd-card--light">
              <span className="mxd-kicker" style={{ color: '#C83E2B' }}>{activeLook.num} · {activeLook.cat}</span>
              <h2 style={{ fontFamily: 'var(--f-bodoni)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 400, marginTop: '0.45rem' }}>
                {activeLook.name}
              </h2>
              <p style={{ marginTop: '0.75rem', opacity: 0.76, lineHeight: 1.7 }}>{activeLook.detail}</p>

              <div className="mxd-size-grid" style={{ marginTop: '1.25rem' }}>
                {['XS', 'S', 'M', 'L', 'XL'].map((sz) => (
                  <button key={sz} type="button" className={`mxd-size-btn ${size === sz ? 'is-active' : ''}`} style={size === sz ? { background: '#1F1815', borderColor: '#1F1815' } : undefined} onClick={() => setSize(sz)}>
                    {sz}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.75rem', paddingTop: '1.25rem', borderTop: '1px solid rgba(31,24,21,0.1)' }}>
                <strong style={{ fontFamily: 'var(--f-bodoni)', fontSize: '1.8rem' }}>{inr(activeLook.price)}</strong>
                <button type="button" className="mxd-btn" style={{ background: '#C83E2B', color: '#FFFFFF' }} onClick={() => addLook(activeLook)}>
                  <Plus size={14} /> Add Look ({size})
                </button>
              </div>
            </div>
          </div>

          <div className="mxd-4col">
            {RUNWAY_LOOKS.map((l) => (
              <article key={l.id} onClick={() => setActiveLook(l)} className="mxd-card mxd-card--light" style={{ cursor: 'pointer', padding: '1rem', borderColor: activeLook.id === l.id ? '#C83E2B' : undefined }}>
                <img src={l.img} alt={l.name} style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', borderRadius: '12px', marginBottom: '0.75rem' }} />
                <small style={{ color: '#C83E2B', fontWeight: 700 }}>{l.num}</small>
                <h4 style={{ fontSize: '0.96rem', marginTop: '0.2rem' }}>{l.name}</h4>
                <strong style={{ display: 'block', marginTop: '0.4rem' }}>{inr(l.price)}</strong>
              </article>
            ))}
          </div>

          <div id="c12-bag" style={{ marginTop: '2rem' }}>
            {bag.length > 0 && (
              <div className="mxd-card mxd-card--light" style={{ borderColor: '#1F1815', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <span className="mxd-kicker" style={{ color: '#C83E2B' }}>ATELIER ORDER BAG ({bag.length})</span>
                  <div style={{ marginTop: '0.35rem', fontSize: '0.9rem' }}>{bag.map((b) => b.name).join(' · ')}</div>
                  <strong style={{ display: 'block', marginTop: '0.35rem', fontSize: '1.35rem' }}>
                    Total: {inr(bag.reduce((s, b) => s + b.price, 0))}
                  </strong>
                </div>
                <button type="button" className="mxd-btn" style={{ background: '#1F1815', color: '#FFFFFF' }} onClick={() => { setOrdered(true); setBag([]) }}>
                  Confirm Demo Couture Order
                </button>
              </div>
            )}
            {ordered && (
              <div className="mxd-toast">
                <CheckCircle2 size={18} color="#15803D" />
                <span>Demo couture reservation confirmed — bespoke fitting concierge notified.</span>
              </div>
            )}
          </div>
        </div>
      </section>

      <DemoStudioCredit brandName="Maison Kala Couture" onNavigatePath={onNavigatePath} light />
    </div>
  )
}
