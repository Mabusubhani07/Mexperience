import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Minus, Plus, ShoppingBag, Sparkles, X } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import { InteractiveHotspotStage, Pinned3DScrollStage } from './MotionPrimitives'

const LOOKS = [
  {
    id: 'look-courtyard',
    name: 'The Courtyard Edit',
    image: '/media/india-alleppey-sunset.webp',
    items: [
      { id: 'lk-1', brand: 'ATELIER KALA', name: 'Hand-Cast Brass Diya Lamp', price: 280, priceLabel: '$280.00', x: 46, y: 34, thumb: '/media/india-diya-light.webp' },
      { id: 'lk-2', brand: 'LOOM ARCHIVE', name: 'Indigo Dyed Khadi Throw', price: 165, priceLabel: '$165.00', x: 64, y: 58, thumb: '/media/india-udaipur-pichola.webp' },
      { id: 'lk-3', brand: 'STONE CRAFT', name: 'Carved Travertine Tray', price: 140, priceLabel: '$140.00', x: 35, y: 74, thumb: '/media/india-thar-sunset.webp' },
    ],
  },
  {
    id: 'look-solstice',
    name: 'The Evening Study',
    image: '/media/india-diya-light.webp',
    items: [
      { id: 'lk-4', brand: 'ATELIER KALA', name: 'Spun Bronze Vessel 04', price: 320, priceLabel: '$320.00', x: 52, y: 42, thumb: '/media/india-diya-light.webp' },
      { id: 'lk-5', brand: 'PAPER HOUSE', name: 'Cotton-Rag Editorial Folio', price: 90, priceLabel: '$90.00', x: 32, y: 66, thumb: '/media/writing-fountain-pen.webp' },
      { id: 'lk-6', brand: 'SCENT LAB', name: 'Vetiver & Ash Ceramic Burner', price: 115, priceLabel: '$115.00', x: 68, y: 68, thumb: '/media/india-jaisalmer-cinema.webp' },
    ],
  },
  {
    id: 'look-monsoon',
    name: 'The Monsoon Gallery',
    image: '/media/india-kerala-mist.webp',
    items: [
      { id: 'lk-7', brand: 'ATELIER KALA', name: 'Teak & Cane Lounge Stool', price: 420, priceLabel: '$420.00', x: 48, y: 55, thumb: '/media/india-kerala-mist.webp' },
      { id: 'lk-8', brand: 'LOOM ARCHIVE', name: 'Unbleached Linen Cushion Pair', price: 130, priceLabel: '$130.00', x: 65, y: 38, thumb: '/media/writing-typewriter.webp' },
      { id: 'lk-9', brand: 'ATELIER KALA', name: 'Smoked Glass Carafe Set', price: 155, priceLabel: '$155.00', x: 36, y: 72, thumb: '/media/india-kolkata-rain.webp' },
    ],
  },
]

const P3D_CHAPTERS = [
  {
    id: 'ec-1',
    badge: 'SMALL BATCH OBJECTS',
    outlineTitle: 'HAND-CAST',
    solidTitle: 'PURE BRASS.',
    copy: 'Every vessel is sand-cast in small runs of forty, left unlacquered so it develops a living patina over decades.',
    image: '/media/india-diya-light.webp',
    cta: 'Explore Catalog ↓',
  },
  {
    id: 'ec-2',
    badge: 'TACTILE ARCHIVE',
    outlineTitle: 'BUILT TO',
    solidTitle: 'OUTLAST TRENDS.',
    copy: 'Paired with hand-loomed khadi textiles and raw stone platters curated directly from master craft ateliers.',
    image: '/media/india-thar-sunset.webp',
    cta: 'Try The Look ↑',
  },
]

const PRODUCTS = [
  { id: 'lamp', name: 'Sculpted Brass Vessel 04', cat: 'Lighting', price: 320, color: '#D9A16B', img: '/media/india-diya-light.webp' },
  { id: 'vase', name: 'Obsidian Stone Amphora', cat: 'Ceramics', price: 240, color: '#94A3B8', img: '/media/india-thar-sunset.webp' },
  { id: 'throw', name: 'Hand-Loomed Indigo Khadi', cat: 'Textiles', price: 165, color: '#60A5FA', img: '/media/india-udaipur-pichola.webp' },
  { id: 'folio', name: 'Archival Cotton Desk Folio', cat: 'Desk', price: 110, color: '#C08457', img: '/media/writing-fountain-pen.webp' },
]

export default function Demo04Ecommerce({ onNavigatePath }) {
  const [cat, setCat] = useState('All')
  const [bagOpen, setBagOpen] = useState(false)
  const [bag, setBag] = useState([{ id: 'lamp', name: 'Sculpted Brass Vessel 04', price: 320, qty: 1 }])
  const [checkedOut, setCheckedOut] = useState(false)

  const visible = cat === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.cat === cat)

  const addToBag = (item) => {
    setCheckedOut(false)
    setBag((prev) => {
      const existing = prev.find((x) => x.id === item.id)
      if (existing) return prev.map((x) => (x.id === item.id ? { ...x, qty: x.qty + 1 } : x))
      return [...prev, { id: item.id, name: item.name, price: item.price, qty: 1 }]
    })
    setBagOpen(true)
  }

  const addFullLook = (look) => {
    setCheckedOut(false)
    setBag((prev) => {
      let next = [...prev]
      for (const item of look.items) {
        const existing = next.find((x) => x.id === item.id)
        if (existing) {
          next = next.map((x) => (x.id === item.id ? { ...x, qty: x.qty + 1 } : x))
        } else {
          next.push({ id: item.id, name: item.name, price: Math.round(item.price * 0.9), qty: 1 })
        }
      }
      return next
    })
    setBagOpen(true)
  }

  const updateQty = (id, delta) => {
    setBag((prev) =>
      prev
        .map((x) => (x.id === id ? { ...x, qty: x.qty + delta } : x))
        .filter((x) => x.qty > 0)
    )
  }

  const bagCount = bag.reduce((s, x) => s + x.qty, 0)
  const bagTotal = bag.reduce((s, x) => s + x.price * x.qty, 0)

  return (
    <div className="mxdemo mxdemo-04" style={{ background: '#FFFFFF', color: '#111111' }}>
      <DemoBackPill onNavigatePath={onNavigatePath} light />

      <nav className="mxdemo-nav mxdemo-nav--light">
        <div className="mxdemo-nav__brand">
          <Sparkles size={17} color="#111111" />
          <span>ATELIER KALA</span>
        </div>
        <div className="mxdemo-nav__links">
          <a href="#kala-look">Try the Look</a>
          <a href="#kala-3d">3D Craft</a>
          <a href="#kala-shop">All Objects</a>
        </div>
        <button
          type="button"
          className="mxdemo-btn"
          style={{ background: '#111111', color: '#FFFFFF' }}
          onClick={() => setBagOpen(true)}
        >
          <ShoppingBag size={14} /> Bag ({bagCount})
        </button>
      </nav>

      {/* Reference Video 2: "Try the Look." Depth-of-Field Carousel + Numbered Hotspot Pins + Shoppable Rail */}
      <div id="kala-look" style={{ paddingTop: '4.5rem' }}>
        <InteractiveHotspotStage
          title="Try the Look."
          subtitle="Styled object compositions, head to surface. Click the center scene to inspect numbered pins."
          looks={LOOKS}
          accent="#111111"
          theme="light"
          addedIds={bag.map((b) => b.id)}
          onAddItem={addToBag}
          onAddFullLook={addFullLook}
        />
      </div>

      {/* Reference Video 1: Pinned 3D Scroll-Rotating Sculptural Vessel */}
      <div id="kala-3d">
        <Pinned3DScrollStage
          shape="vessel"
          color="#C78A4F"
          accent="#F3D19C"
          bg="#0E0F12"
          textColor="#F7F4EE"
          chapters={P3D_CHAPTERS}
          onChapterCta={() => {
            const el = document.getElementById('kala-shop')
            if (el) el.scrollIntoView({ behavior: 'smooth' })
          }}
        />
      </div>

      {/* Interactive Catalog */}
      <section id="kala-shop" className="mxdemo-section" style={{ background: '#F8F7F4', color: '#111111' }}>
        <div className="mxdemo-container">
          <div className="mxdemo-section-head">
            <div>
              <span className="mxdemo-eyebrow" style={{ color: '#8C6239' }}>OBJECT EDITION 04</span>
              <h2>Shop Individual Pieces</h2>
            </div>
            <div className="mxdemo-pills">
              {['All', 'Lighting', 'Ceramics', 'Textiles', 'Desk'].map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`mxdemo-pill ${cat === c ? 'is-active' : ''}`}
                  style={cat === c ? { background: '#111111', color: '#FFFFFF', borderColor: '#111111' } : { color: '#111111', borderColor: 'rgba(0,0,0,0.2)' }}
                  onClick={() => setCat(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="mxdemo-grid-4">
            {visible.map((p) => (
              <article key={p.id} className="mxdemo-card mxdemo-card--light">
                <div style={{ aspectRatio: '4/3', borderRadius: '14px', overflow: 'hidden', marginBottom: '1rem' }}>
                  <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <span className="mxdemo-eyebrow" style={{ color: '#8C6239' }}>{p.cat}</span>
                <h4 style={{ marginTop: '0.25rem' }}>{p.name}</h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                  <strong>${p.price}</strong>
                  <button
                    type="button"
                    className="mxdemo-btn"
                    style={{ background: '#111111', color: '#FFFFFF' }}
                    onClick={() => addToBag(p)}
                  >
                    <Plus size={14} /> Add
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Slide-out Shopping Bag Drawer */}
      <AnimatePresence>
        {bagOpen && (
          <motion.div
            className="mxdemo-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBagOpen(false)}
          >
            <motion.aside
              className="mxdemo-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mxdemo-drawer__head">
                <h3>Shopping Bag ({bagCount})</h3>
                <button type="button" className="mxdemo-icon-btn" onClick={() => setBagOpen(false)} aria-label="Close bag">
                  <X size={18} />
                </button>
              </div>

              <div className="mxdemo-drawer__items">
                {bag.length === 0 ? (
                  <p className="mxdemo-muted">Your bag is empty. Add a piece or complete a look.</p>
                ) : (
                  bag.map((item) => (
                    <div key={item.id} className="mxdemo-drawer__row">
                      <div>
                        <strong>{item.name}</strong>
                        <p className="mxdemo-muted">${item.price} each</p>
                      </div>
                      <div className="mxdemo-qty">
                        <button type="button" onClick={() => updateQty(item.id, -1)} aria-label="Decrease quantity"><Minus size={13} /></button>
                        <span>{item.qty}</span>
                        <button type="button" onClick={() => updateQty(item.id, 1)} aria-label="Increase quantity"><Plus size={13} /></button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="mxdemo-drawer__foot">
                <div className="mxdemo-meta-row" style={{ justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                  <span>Subtotal</span>
                  <strong>${bagTotal.toLocaleString()}</strong>
                </div>
                <button
                  type="button"
                  className="mxdemo-btn mxdemo-btn--gold mxdemo-btn--full"
                  disabled={!bag.length}
                  onClick={() => {
                    setCheckedOut(true)
                    setBag([])
                  }}
                >
                  Complete Demo Order
                </button>
                {checkedOut && (
                  <div className="mxdemo-success" style={{ marginTop: '0.8rem' }}>
                    <CheckCircle2 size={16} />
                    <span>Demo order confirmed — no payment was charged.</span>
                  </div>
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <DemoStudioCredit onNavigatePath={onNavigatePath} light />
    </div>
  )
}
