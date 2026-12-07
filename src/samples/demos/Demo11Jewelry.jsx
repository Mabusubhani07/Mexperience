import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Gem, Plus, RotateCw, ShieldCheck, ShoppingBag, Sparkles } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import FisheyeLensGrid from './FisheyeLensGrid'
import CinematicMediaStage from './CinematicMediaStage'
import { AurelGoldScrollIntro } from './UniqueIntros'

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
  {
    id: 'lumiere',
    name: 'Solitaire Lumière Ring',
    spec: 'GIA VVS1 · 58-Facet Brilliant',
    base: 485000,
    img: '/media/demos/diamond-solitaire.jpg',
  },
  {
    id: 'chandra',
    name: 'Chandra Pavé Tennis Bracelet',
    spec: '4.2 ct Total · Hand-Set Pavé',
    base: 640000,
    img: '/media/demos/prod-bracelet.jpg',
  },
  {
    id: 'noor',
    name: 'Noor Indian Emerald Necklace',
    spec: 'Natural Zambian Emeralds & Diamonds',
    base: 1280000,
    img: '/media/demos/prod-necklace.jpg',
  },
]

export default function Demo11Jewelry({ onNavigatePath }) {
  const [alloy, setAlloy] = useState(ALLOYS[0])
  const [carat, setCarat] = useState(CARATS[0])
  const [ringSize, setRingSize] = useState('IN 14')
  const [engraving, setEngraving] = useState('Forever · 2026')
  const [glint, setGlint] = useState({ x: 50, y: 45, active: false })
  const [rot, setRot] = useState({ x: 0, y: 0 })
  const [bag, setBag] = useState([])
  const [reserved, setReserved] = useState(false)

  const bespokePrice = carat.price + alloy.add

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    setGlint({ x: px * 100, y: py * 100, active: true })
    setRot({ x: (py - 0.5) * -14, y: (px - 0.5) * 18 })
  }

  return (
    <div className="mxd site11">
      <DemoBackPill onNavigatePath={onNavigatePath} light />

      <nav className="mxd-nav mxd-nav--light" style={{ background: 'rgba(230,244,241,0.92)', color: '#064E3B' }}>
        <div className="mxd-nav__brand">
          <Gem size={17} color="#B8860B" />
          <span>ZAVERI ATELIER · MUMBAI &amp; BENGALURU</span>
        </div>
        <div className="mxd-nav__links">
          <a href="#s11-bespoke">Bespoke Solitaire</a>
          <a href="#s11-collection">Vault Creations</a>
          <a href="#s11-craft">Certification</a>
        </div>
        <a href="#s11-bag" className="mxd-btn" style={{ background: '#064E3B', color: '#E6F4F1' }}>
          <ShoppingBag size={14} /> Vault Bag ({bag.length})
        </a>
      </nav>

      {/* Reference Video 3 (Aurel): 6-Chapter Scroll-Pinned Gold Casting Sequence */}
      <AurelGoldScrollIntro
        onFindRing={() => {
          const el = document.getElementById('s11-bespoke')
          if (el) el.scrollIntoView({ behavior: 'smooth' })
        }}
      />

      {/* Reference Video 3 (Noème Rosée): Luminous Crystalline Editorial Opening */}
      <section className="mx-noeme">
        <div className="mxd-wrap mxd-2col" style={{ alignItems: 'center' }}>
          <CinematicMediaStage
            videoSrc="/media/commercials/05-jewelry.mp4"
            expectedFile="05-jewelry.mp4"
            poster="/media/demos/diamond-solitaire.jpg"
            alt="Zaveri Lumière brilliant-cut solitaire"
            badge="05-JEWELRY.MP4 · MACRO FILM SLOT"
            aspect="4/3.4"
            scrollScrub
          />
          <div>
            <span className="mxd-kicker" style={{ color: '#7C2D50', letterSpacing: '0.26em' }}>
              HAUTE JOAILLERIE · MAISON ZAVERI
            </span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              style={{ fontFamily: 'var(--f-bodoni)', fontSize: 'clamp(3.6rem, 8vw, 7rem)', lineHeight: 0.94, fontWeight: 400, marginTop: '0.4rem', color: '#1F161B' }}
            >
              Lumière
            </motion.h1>
            <p style={{ fontSize: '0.78rem', letterSpacing: '0.24em', color: '#B8860B', fontWeight: 700, marginTop: '0.45rem' }}>
              FIRST LIGHT · 58-FACET SOLITAIRE
            </p>
            <p style={{ marginTop: '1.15rem', maxWidth: '42ch', opacity: 0.78, lineHeight: 1.75 }}>
              A luminous study of ethically sourced VVS1 diamonds and hand-burnished 18K champagne
              gold — engineered to capture dawn light from every facet. From {inr(485000)}.
            </p>
            <a href="#s11-bespoke" className="mxd-btn" style={{ marginTop: '1.75rem', background: '#3B0E26', color: '#FFFFFF' }}>
              Discover Bespoke Studio
            </a>

            <div className="mxd-4col" style={{ marginTop: '2.25rem', gap: '0.75rem' }}>
              {[
                ['CUT', 'Ideal 58-Facet'],
                ['CLARITY', 'GIA VVS1'],
                ['COLOR', 'D Colorless'],
                ['PURITY', 'BIS HUID 18K'],
              ].map(([k, v]) => (
                <div key={k} style={{ padding: '0.8rem', borderRadius: '14px', background: '#FFFFFF', border: '1px solid rgba(31,22,27,0.08)' }}>
                  <small style={{ display: 'block', fontSize: '0.62rem', letterSpacing: '0.16em', color: '#B8860B', fontWeight: 700 }}>{k}</small>
                  <strong style={{ fontSize: '0.84rem', color: '#1F161B' }}>{v}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reference Video 4: Spherical Jeweler's Loupe Vault Explorer */}
      <FisheyeLensGrid
        title="Maison Vault Loupe Sphere"
        subtitle="Glide over the curved jeweler's lens to magnify haute-joaillerie pieces. Click any piece to reserve in your Vault Bag."
        accent="#064E3B"
        bg="#F4FAF8"
        categories={['All', 'Solitaires', 'Bracelets', 'Necklaces']}
        items={[
          { id: 'j1', title: 'Solitaire Lumière Ring', category: 'Solitaires', image: '/media/demos/diamond-solitaire.jpg', priceLabel: inr(485000 + alloy.add), raw: PIECES[0] },
          { id: 'j2', title: 'Chandra Pavé Bracelet', category: 'Bracelets', image: '/media/demos/prod-bracelet.jpg', priceLabel: inr(640000 + alloy.add), raw: PIECES[1] },
          { id: 'j3', title: 'Noor Emerald Necklace', category: 'Necklaces', image: '/media/demos/prod-necklace.jpg', priceLabel: inr(1280000 + alloy.add), raw: PIECES[2] },
          { id: 'j4', title: 'Atelier Fragrance Chest', category: 'Solitaires', image: '/media/demos/prod-perfume.jpg', priceLabel: inr(145000), raw: { name: 'Atelier Fragrance Chest', base: 145000 } },
        ]}
        onSelectItem={(item) => {
          setReserved(false)
          setBag((prev) => [...prev, { name: `${item.title} (${alloy.name})`, price: item.raw.base + alloy.add }])
          const el = document.getElementById('s11-bag')
          if (el) el.scrollIntoView({ behavior: 'smooth' })
        }}
      />

      {/* Heritage Celadon Mint & Emerald Bespoke Customizer with 3D Cursor-Rotating Solitaire */}
      <header id="s11-bespoke" className="mxd-sec">
        <div className="mxd-wrap mxd-2col" style={{ alignItems: 'center' }}>
          <div>
            <span className="mxd-kicker" style={{ color: '#B8860B' }}>
              <Sparkles size={13} /> HAUTE JOAILLERIE · BIS HALLMARKED &amp; GIA CERTIFIED
            </span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              style={{ fontFamily: 'var(--f-bodoni)', fontSize: 'clamp(3rem, 6.6vw, 5.8rem)', lineHeight: 0.94, fontWeight: 500, marginTop: '0.65rem', color: '#064E3B' }}
            >
              Light Cut Into
              <br />
              <em style={{ color: '#B8860B' }}>Eternity.</em>
            </motion.h1>
            <p style={{ marginTop: '1.1rem', maxWidth: '46ch', opacity: 0.8, lineHeight: 1.7 }}>
              Move across the solitaire to inspect real-time 3D tilt and prismatic fire, then tailor
              your alloy and carat weight below.
            </p>

            <div style={{ marginTop: '1.75rem' }}>
              <span className="mxd-kicker" style={{ color: '#064E3B', marginBottom: '0.6rem' }}>PRECIOUS ALLOY</span>
              <div className="mxd-pills">
                {ALLOYS.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    className="mxd-pill mxd-pill--light"
                    style={alloy.id === a.id ? { background: '#064E3B', color: '#FFFFFF', borderColor: '#064E3B' } : undefined}
                    onClick={() => setAlloy(a)}
                  >
                    {a.name}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '1.25rem' }}>
              <span className="mxd-kicker" style={{ color: '#064E3B', marginBottom: '0.6rem' }}>SOLITAIRE CARAT</span>
              <div className="mxd-pills">
                {CARATS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className="mxd-pill mxd-pill--light"
                    style={carat.id === c.id ? { background: '#B8860B', color: '#FFFFFF', borderColor: '#B8860B' } : undefined}
                    onClick={() => setCarat(c)}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '1.25rem' }}>
              <span className="mxd-kicker" style={{ color: '#064E3B', marginBottom: '0.6rem' }}>INDIAN RING SIZE &amp; BESPOKE ENGRAVING</span>
              <div className="mxd-size-grid" style={{ marginBottom: '0.85rem' }}>
                {['IN 10', 'IN 12', 'IN 14', 'IN 16', 'IN 18', 'IN 20'].map((sz) => (
                  <button key={sz} type="button" className={`mxd-size-btn ${ringSize === sz ? 'is-active' : ''}`} onClick={() => setRingSize(sz)}>
                    {sz}
                  </button>
                ))}
              </div>
              <input
                className="mxd-input mxd-input--light"
                maxLength={24}
                value={engraving}
                onChange={(e) => setEngraving(e.target.value)}
                placeholder="Type custom inner-band engraving..."
              />
              <div className="s11-engraving-band">
                {engraving.trim() || 'ZAVERI ATELIER'}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap', marginTop: '2rem' }}>
              <div>
                <small style={{ display: 'block', opacity: 0.65, fontSize: '0.7rem', letterSpacing: '0.14em' }}>ATELIER VALUATION</small>
                <strong style={{ fontFamily: 'var(--f-bodoni)', fontSize: '2rem', color: '#064E3B' }}>{inr(bespokePrice)}</strong>
              </div>
              <button
                type="button"
                className="mxd-btn"
                style={{ background: '#064E3B', color: '#FFFFFF' }}
                onClick={() => {
                  setReserved(false)
                  setBag((prev) => [...prev, { name: `Bespoke Solitaire (${carat.label}, ${alloy.name}, ${ringSize}, "${engraving.trim() || 'Plain'}")`, price: bespokePrice }])
                }}
              >
                <Plus size={14} /> Add Bespoke Ring
              </button>
            </div>
          </div>

          <div
            style={{ perspective: '1000px' }}
            onMouseMove={onMove}
            onMouseLeave={() => {
              setGlint((g) => ({ ...g, active: false }))
              setRot({ x: 0, y: 0 })
            }}
          >
            <div
              className="site11__gem-stage"
              style={{
                transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
                transition: 'transform 0.18s ease-out',
              }}
            >
              <span className="mxd-video-badge" style={{ background: 'rgba(6,78,59,0.82)' }}>
                <RotateCw size={12} /> 3D LOUPE VIEW
              </span>
              <img src="/media/demos/diamond-solitaire.jpg" alt="Brilliant-cut solitaire diamond ring" style={{ filter: alloy.filter }} />
              <div
                className="site11__glint"
                style={{
                  opacity: glint.active ? 0.9 : 0.25,
                  background: `radial-gradient(circle at ${glint.x}% ${glint.y}%, rgba(255,250,235,0.45), rgba(233,201,139,0.18) 25%, transparent 55%)`,
                }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Distinct Real Photography for EVERY Signature Creation */}
      <section id="s11-collection" className="mxd-sec" style={{ background: '#FFFFFF' }}>
        <div className="mxd-wrap">
          <span className="mxd-kicker" style={{ color: '#B8860B' }}>HIGH JEWELRY VAULT</span>
          <h2 style={{ fontFamily: 'var(--f-bodoni)', fontSize: 'clamp(2.4rem, 5vw, 4rem)', fontWeight: 500, marginTop: '0.35rem', marginBottom: '2rem', color: '#064E3B' }}>
            Signature Creations
          </h2>

          <div className="mxd-3col">
            {PIECES.map((p) => {
              const price = p.base + alloy.add
              return (
                <article key={p.id} className="mxd-card mxd-card--light">
                  <div style={{ aspectRatio: '4/3', borderRadius: '16px', overflow: 'hidden', marginBottom: '1.1rem', background: '#E6F4F1' }}>
                    <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <span className="mxd-kicker" style={{ color: '#B8860B', fontSize: '0.66rem' }}>{p.spec}</span>
                  <h3 style={{ fontFamily: 'var(--f-bodoni)', fontStyle: 'italic', fontSize: '1.65rem', fontWeight: 500, marginTop: '0.4rem', color: '#064E3B' }}>
                    {p.name}
                  </h3>
                  <p style={{ fontSize: '0.84rem', opacity: 0.68, marginTop: '0.3rem' }}>Crafted in {alloy.name}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid rgba(6,78,59,0.1)' }}>
                    <strong style={{ fontSize: '1.2rem', color: '#064E3B' }}>{inr(price)}</strong>
                    <button
                      type="button"
                      className="mxd-btn"
                      style={{ background: '#064E3B', color: '#FFFFFF', padding: '0.55rem 1rem' }}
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
              <div className="mxd-card mxd-card--light" style={{ borderColor: '#064E3B', background: '#E6F4F1', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.25rem' }}>
                <div>
                  <span className="mxd-kicker" style={{ color: '#064E3B' }}>PRIVATE VAULT BAG ({bag.length})</span>
                  <div style={{ marginTop: '0.4rem', fontSize: '0.92rem' }}>
                    {bag.map((b) => b.name).join(' · ')}
                  </div>
                  <strong style={{ display: 'block', marginTop: '0.4rem', fontSize: '1.35rem', color: '#064E3B' }}>
                    Total: {inr(bag.reduce((s, b) => s + b.price, 0))}
                  </strong>
                </div>
                <button type="button" className="mxd-btn" style={{ background: '#064E3B', color: '#FFFFFF' }} onClick={() => { setReserved(true); setBag([]) }}>
                  Book Private Vault Viewing (Demo)
                </button>
              </div>
            )}
            {reserved && (
              <div className="mxd-toast">
                <CheckCircle2 size={18} color="#15803D" />
                <span>Private vault viewing confirmed — our master gemologist will be in touch (Demo).</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Deep Certification & Buyback Section */}
      <section id="s11-craft" className="mxd-sec" style={{ background: '#064E3B', color: '#E6F4F1' }}>
        <div className="mxd-wrap mxd-3col">
          {[
            ['GIA & IGI CERTIFIED', 'Every solitaire above 0.50 ct arrives with laser-inscribed girdle certification and provenance dossier.'],
            ['BIS HUID HALLMARKED', '100% recycled 18K gold and 950 platinum hallmarked to Indian Bureau of Standards purity.'],
            ['LIFETIME BUYBACK & CARE', 'Complimentary annual ultrasonic polishing, prong inspection, and transparent lifetime upgrade value.'],
          ].map(([t, d]) => (
            <div key={t} className="mxd-card" style={{ borderColor: 'rgba(230,244,241,0.16)' }}>
              <ShieldCheck size={20} color="#FDE68A" />
              <h3 style={{ marginTop: '0.65rem', fontSize: '1.05rem', color: '#FDE68A' }}>{t}</h3>
              <p style={{ marginTop: '0.45rem', opacity: 0.82, fontSize: '0.9rem', lineHeight: 1.65 }}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <DemoStudioCredit brandName="Zaveri Atelier" onNavigatePath={onNavigatePath} light />
    </div>
  )
}
