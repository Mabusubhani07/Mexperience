import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, CheckCircle2, ChevronDown, Minus, Plus, RotateCw, ShieldCheck, ShoppingBag, Sparkles, Truck, X } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import FisheyeLensGrid from './FisheyeLensGrid'

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`

const CATALOG = [
  {
    id: 'ak-knit',
    word: 'Knitwear',
    name: 'Cloud Cashmere-Wool Sweater',
    cat: 'Knitwear',
    price: 5499,
    img: '/media/demos/prod-sweater.jpg',
    bg: '#DDF2E5',
    orbColor: '#15803D',
    fabric: '420 GSM Mongolian Wool & Cashmere · Ludhiana Mill',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    note: 'Relaxed sculptural cowl silhouette knit to hold airy structure through crisp winter evenings.',
  },
  {
    id: 'ak-shoe',
    word: 'Footwear',
    name: 'Minimalist Calfskin Court Trainer',
    cat: 'Footwear',
    price: 9499,
    img: '/media/demos/prod-sneaker.jpg',
    bg: '#E8DDFA',
    orbColor: '#6D28D9',
    fabric: 'Full-Grain Italian Calfskin Upper · Stitched Cup Sole',
    sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
    note: 'Hand-lasted low-profile pure white sneaker lined in breathable vegetable-tanned leather.',
  },
  {
    id: 'ak-tote',
    word: 'Leather',
    name: 'Sculpted Horn-Handle Studio Tote',
    cat: 'Leather',
    price: 11900,
    img: '/media/demos/prod-tote.jpg',
    bg: '#FDE4D4',
    orbColor: '#C2410C',
    fabric: 'Artisanal Textured Hide & Carved Horn Top Handles',
    sizes: ['One Size'],
    note: 'Structured everyday atelier tote with brushed brass medallion hardware and suede lining.',
  },
  {
    id: 'ak-lamp',
    word: 'Lighting',
    name: 'Mid-Century Tripod Atelier Lamp',
    cat: 'Lighting',
    price: 7850,
    img: '/media/demos/prod-lamp.jpg',
    bg: '#FEF3C7',
    orbColor: '#B45309',
    fabric: 'Brushed Brass Gooseneck & Matte Pine Shade',
    sizes: ['One Size'],
    note: 'Numbered mid-century desk luminaire assembled in small batches of fifty in Bengaluru.',
  },
  {
    id: 'ak-perfume',
    word: 'Fragrance',
    name: 'Botanical Atelier Parfum Coffret',
    cat: 'Fragrance',
    price: 8950,
    img: '/media/demos/prod-perfume.jpg',
    bg: '#FCE4EC',
    orbColor: '#BE185D',
    fabric: 'Four Crystal Flacons in Hand-Polished Burl Wood Chest',
    sizes: ['4 × 30ml'],
    note: 'Collector fragrance bar blending vetiver, smoked cedar, wild rose, and Mysore sandalwood.',
  },
  {
    id: 'ak-look',
    word: 'Tailoring',
    name: 'The Monochrome Studio Ensemble',
    cat: 'Apparel',
    price: 12499,
    img: '/media/demos/fashion-lookbook.jpg',
    bg: '#E0F2FE',
    orbColor: '#0369A1',
    fabric: 'Heavy Ribbed Knit Crew + Tailored Indigo Denim',
    sizes: ['S', 'M', 'L', 'XL'],
    note: 'Complete city silhouette cut for clean movement and effortless daily layering.',
  },
]

const LOOKS = [
  {
    id: 'city-edit',
    name: 'The Bengaluru City Edit',
    image: '/media/demos/fashion-lookbook.jpg',
    items: [
      { id: 'ak-knit', brand: 'ATELIER KALA', name: 'Cloud Cashmere-Wool Sweater', price: 5499, x: 48, y: 33 },
      { id: 'ak-tote', brand: 'ATELIER KALA', name: 'Sculpted Horn-Handle Studio Tote', price: 11900, x: 64, y: 58 },
      { id: 'ak-shoe', brand: 'KALA FOOTWEAR', name: 'Minimalist Calfskin Court Trainer', price: 9499, x: 46, y: 88 },
    ],
  },
  {
    id: 'atelier-desk',
    name: 'The Object & Fragrance Study',
    image: '/media/demos/prod-perfume.jpg',
    items: [
      { id: 'ak-perfume', brand: 'KALA APOTHECARY', name: 'Botanical Atelier Parfum Coffret', price: 8950, x: 48, y: 48 },
      { id: 'ak-lamp', brand: 'KALA OBJECTS', name: 'Mid-Century Tripod Atelier Lamp', price: 7850, x: 72, y: 34 },
      { id: 'ak-tote', brand: 'ATELIER KALA', name: 'Sculpted Horn-Handle Studio Tote', price: 11900, x: 30, y: 66 },
    ],
  },
  {
    id: 'weekend-craft',
    name: 'The Gallery Weekend Capsule',
    image: '/media/demos/prod-tote.jpg',
    items: [
      { id: 'ak-tote', brand: 'ATELIER KALA', name: 'Sculpted Horn-Handle Studio Tote', price: 11900, x: 50, y: 46 },
      { id: 'ak-knit', brand: 'ATELIER KALA', name: 'Cloud Cashmere-Wool Sweater', price: 5499, x: 36, y: 70 },
      { id: 'ak-shoe', brand: 'KALA FOOTWEAR', name: 'Minimalist Calfskin Court Trainer', price: 9499, x: 68, y: 74 },
    ],
  },
]

const FAQS = [
  ['How fast is delivery across India?', 'Same-day courier dispatch in Bengaluru & Mumbai; 2–4 business days express air shipping pan-India via BlueDart.'],
  ['Can I exchange sizes easily?', 'Yes — complimentary doorstep size pickup and exchange within 14 days on all unworn garments.'],
  ['Where are Atelier Kala pieces crafted?', 'Partnering directly with family-run knitwear mills in Ludhiana, leather ateliers in Bengaluru, and perfumers in Kannauj.'],
]

export default function Demo04Ecommerce({ onNavigatePath }) {
  const [blendyIdx, setBlendyIdx] = useState(0)
  const [activeLookIdx, setActiveLookIdx] = useState(0)
  const [inspecting, setInspecting] = useState(true)
  const [activePin, setActivePin] = useState('ak-knit')
  const [cat, setCat] = useState('All')
  const [spinItem, setSpinItem] = useState(CATALOG[2])
  const [rot, setRot] = useState({ x: 0, y: -12 })
  const [dragging, setDragging] = useState(false)
  const [selectedSize, setSelectedSize] = useState('M')
  const [quickView, setQuickView] = useState(null)
  const [openFaq, setOpenFaq] = useState(0)
  const [bagOpen, setBagOpen] = useState(false)
  const [bag, setBag] = useState([{ id: 'ak-knit', name: 'Cloud Cashmere-Wool Sweater (M)', price: 5499, qty: 1 }])
  const [checkedOut, setCheckedOut] = useState(false)

  const activeHero = CATALOG[blendyIdx]
  const currentLook = LOOKS[activeLookIdx]
  const lookSum = currentLook.items.reduce((s, it) => s + it.price, 0)
  const lookBundle = Math.round(lookSum * 0.9)
  const bagIds = bag.map((b) => b.id)

  const addToBag = (item, size = '') => {
    setCheckedOut(false)
    const label = size ? `${item.name} (${size})` : item.name
    setBag((prev) => {
      const found = prev.find((x) => x.id === item.id)
      if (found) return prev.map((x) => (x.id === item.id ? { ...x, qty: x.qty + 1 } : x))
      return [...prev, { id: item.id, name: label, price: item.price, qty: 1 }]
    })
  }

  const addFullLook = () => {
    setCheckedOut(false)
    setBag((prev) => {
      let next = [...prev]
      for (const item of currentLook.items) {
        const discounted = Math.round(item.price * 0.9)
        const found = next.find((x) => x.id === item.id)
        if (found) next = next.map((x) => (x.id === item.id ? { ...x, qty: x.qty + 1 } : x))
        else next.push({ id: item.id, name: item.name, price: discounted, qty: 1 })
      }
      return next
    })
    setBagOpen(true)
  }

  const updateQty = (id, delta) => {
    setBag((prev) => prev.map((x) => (x.id === id ? { ...x, qty: x.qty + delta } : x)).filter((x) => x.qty > 0))
  }

  const bagCount = bag.reduce((s, x) => s + x.qty, 0)
  const bagTotal = bag.reduce((s, x) => s + x.price * x.qty, 0)
  const visibleCatalog = cat === 'All' ? CATALOG : CATALOG.filter((c) => c.cat === cat)

  return (
    <div className="mxd site04">
      <DemoBackPill onNavigatePath={onNavigatePath} light />

      <nav className="mxd-nav mxd-nav--light">
        <div className="mxd-nav__brand">
          <Sparkles size={17} color="#143628" />
          <span>ATELIER KALA</span>
        </div>
        <div className="mxd-nav__links">
          <a href="#s04-blendy">Color Studio</a>
          <a href="#s04-look">Try the Look</a>
          <a href="#s04-spin">3D Rotate</a>
          <a href="#s04-catalog">Collection ({CATALOG.length})</a>
        </div>
        <button type="button" className="mxd-btn" style={{ background: '#143628', color: '#FFFFFF' }} onClick={() => setBagOpen(true)}>
          <ShoppingBag size={14} /> Bag ({bagCount})
        </button>
      </nav>

      {/* Reference Video 3 (Blendy): Full-Viewport Color-Morphing Hero + Giant Behind Word + Bokeh Floating Orbs */}
      <header id="s04-blendy" className="mx-blendy" style={{ backgroundColor: activeHero.bg }}>
        <div className="mx-blendy__tabs">
          {CATALOG.slice(0, 5).map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`mx-blendy__tab ${blendyIdx === idx ? 'is-active' : ''}`}
              onClick={() => setBlendyIdx(idx)}
            >
              {item.word}
            </button>
          ))}
        </div>

        <div className="mx-blendy__stage">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeHero.word}
              className="mx-blendy__word"
              initial={{ opacity: 0, x: 90 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -90 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeHero.word}
            </motion.div>
          </AnimatePresence>

          {/* Depth-of-field floating orbs */}
          <div className="mx-blendy__orb mx-blendy__orb--1" style={{ background: activeHero.orbColor }}>NEW</div>
          <div className="mx-blendy__orb mx-blendy__orb--2" style={{ background: activeHero.orbColor }} />
          <div className="mx-blendy__orb mx-blendy__orb--3" style={{ background: activeHero.orbColor }}>{inr(activeHero.price)}</div>
          <div className="mx-blendy__orb mx-blendy__orb--4" style={{ background: activeHero.orbColor }} />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeHero.id}
              className="mx-blendy__center"
              initial={{ opacity: 0, y: 40, scale: 0.9, rotate: -5 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, y: -36, scale: 0.92, rotate: 5 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src={activeHero.img} alt={activeHero.name} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div style={{ position: 'relative', zIndex: 6, textAlign: 'center', maxWidth: '58ch' }}>
          <h1 className="site04__title" style={{ fontSize: 'clamp(1.8rem, 3.6vw, 2.8rem)', color: '#0F172A' }}>
            {activeHero.name}
          </h1>
          <p style={{ marginTop: '0.45rem', opacity: 0.78, fontSize: '0.94rem' }}>{activeHero.fabric}</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.8rem', marginTop: '1.25rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="mxd-btn"
              style={{ background: '#0F172A', color: '#FFFFFF' }}
              onClick={() => {
                addToBag(activeHero, activeHero.sizes[0])
                setBagOpen(true)
              }}
            >
              <Plus size={14} /> Add to Bag — {inr(activeHero.price)}
            </button>
            <a href="#s04-look" className="mxd-btn" style={{ background: 'rgba(255,255,255,0.75)', color: '#0F172A' }}>
              Try the Look ↓
            </a>
          </div>
        </div>
      </header>

      {/* Reference Video 4: 60fps Spherical Fisheye Lens Product Explorer */}
      <FisheyeLensGrid
        title="Spherical Collection Lens"
        subtitle="Glide or drag across the topographic sphere. Click any piece to inspect specs or toggle Zoom In."
        accent="#143628"
        bg="#F9FAFB"
        categories={['All', 'Knitwear', 'Footwear', 'Leather', 'Lighting', 'Fragrance', 'Apparel']}
        items={CATALOG.map((p) => ({
          id: p.id,
          title: p.name,
          category: p.cat,
          image: p.img,
          priceLabel: inr(p.price),
          raw: p,
        }))}
        onSelectItem={(item) => setQuickView(item.raw)}
      />

      {/* Section 2: "Try the Look." Studio Interactive Hotspot Stage (100% Clean Verified Photos) */}
      <section id="s04-look" className="site04__look-layout" style={{ marginTop: 0 }}>
        <div className="site04__stage">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
            <div>
              <span className="mxd-kicker" style={{ color: '#E04F33' }}>INTERACTIVE LOOKBOOK</span>
              <h2 className="site04__title" style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.4rem)', lineHeight: 1, marginTop: '0.35rem', color: '#143628' }}>
                Try the Look.
              </h2>
              <p style={{ marginTop: '0.4rem', fontSize: '0.92rem', opacity: 0.68 }}>
                Tap any numbered pin to inspect each piece or bundle the full look at 10% savings.
              </p>
            </div>
            <button type="button" className="mxd-pill mxd-pill--light" onClick={() => setInspecting((v) => !v)}>
              {inspecting ? 'Compare All Looks' : 'Inspect Pins'}
            </button>
          </div>

          <div className="site04__carousel">
            {LOOKS.map((look, idx) => {
              const isActive = idx === activeLookIdx
              const dist = Math.abs(idx - activeLookIdx)
              return (
                <div
                  key={look.id}
                  className={`site04__slide ${isActive ? 'is-active' : ''}`}
                  style={{
                    opacity: inspecting ? (isActive ? 1 : 0.25) : Math.max(0.45, 1 - dist * 0.25),
                    filter: isActive ? 'blur(0px)' : `blur(${inspecting ? 4.5 : 2}px)`,
                    transform: isActive ? 'scale(1)' : 'scale(0.84)',
                  }}
                  onClick={() => {
                    setActiveLookIdx(idx)
                    setInspecting(true)
                    setActivePin(look.items[0].id)
                  }}
                >
                  <div className="site04__frame">
                    <img src={look.image} alt={look.name} />
                    {isActive && inspecting && look.items.map((item, pinIdx) => {
                      const open = activePin === item.id
                      return (
                        <button
                          key={item.id}
                          type="button"
                          className="site04__pin"
                          style={{ left: `${item.x}%`, top: `${item.y}%`, background: open ? '#E04F33' : '#143628' }}
                          onClick={(e) => {
                            e.stopPropagation()
                            setActivePin(open ? null : item.id)
                          }}
                        >
                          {pinIdx + 1}
                          {open && (
                            <span className="site04__tooltip">
                              <strong style={{ display: 'block' }}>{item.name}</strong>
                              <small>{inr(item.price)}</small>
                            </span>
                          )}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mxd-pills">
            {LOOKS.map((l, idx) => (
              <button
                key={l.id}
                type="button"
                className="mxd-pill mxd-pill--light"
                style={idx === activeLookIdx ? { background: '#143628', color: '#FFFFFF', borderColor: '#143628' } : undefined}
                onClick={() => {
                  setActiveLookIdx(idx)
                  setActivePin(l.items[0].id)
                }}
              >
                0{idx + 1} · {l.name}
              </button>
            ))}
          </div>
        </div>

        <aside className="site04__rail">
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', opacity: 0.65, marginBottom: '1.25rem' }}>
              <span>IN THIS LOOK</span>
              <span>{currentLook.items.length} PIECES</span>
            </div>
            <div style={{ display: 'grid', gap: '0.85rem' }}>
              {currentLook.items.map((item, idx) => {
                const inBag = bagIds.includes(item.id)
                const focused = activePin === item.id
                return (
                  <div
                    key={item.id}
                    onMouseEnter={() => setActivePin(item.id)}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '42px minmax(0,1fr) 36px',
                      alignItems: 'center',
                      gap: '0.85rem',
                      padding: '0.85rem',
                      borderRadius: '14px',
                      background: '#FFFFFF',
                      border: focused ? '1px solid #143628' : '1px solid rgba(17,17,17,0.08)',
                    }}
                  >
                    <span style={{ width: 34, height: 34, borderRadius: '999px', background: focused ? '#E04F33' : '#EDF2EF', color: focused ? '#FFFFFF' : '#143628', fontSize: '0.78rem', fontWeight: 800, display: 'grid', placeItems: 'center' }}>
                      {idx + 1}
                    </span>
                    <div>
                      <small style={{ display: 'block', fontSize: '0.65rem', letterSpacing: '0.1em', opacity: 0.55 }}>{item.brand}</small>
                      <strong style={{ fontSize: '0.9rem' }}>{item.name}</strong>
                      <div style={{ fontSize: '0.85rem', marginTop: '0.15rem', color: '#143628', fontWeight: 700 }}>{inr(item.price)}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => addToBag(item)}
                      aria-label={`Add ${item.name}`}
                      style={{ width: 36, height: 36, borderRadius: '999px', border: '1px solid rgba(20,54,40,0.25)', background: inBag ? '#143628' : '#FFFFFF', color: inBag ? '#FFFFFF' : '#143628', display: 'grid', placeItems: 'center', cursor: 'pointer' }}
                    >
                      {inBag ? <Check size={14} /> : <Plus size={14} />}
                    </button>
                  </div>
                )
              })}
            </div>
          </div>

          <div style={{ paddingTop: '1.25rem', borderTop: '1px solid rgba(17,17,17,0.12)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1rem' }}>
              <div>
                <strong style={{ display: 'block', fontSize: '0.92rem' }}>Complete the look</strong>
                <small style={{ opacity: 0.6 }}>10% set savings applied</small>
              </div>
              <div style={{ textAlign: 'right' }}>
                <s style={{ fontSize: '0.8rem', opacity: 0.5, marginRight: '0.45rem' }}>{inr(lookSum)}</s>
                <strong style={{ fontSize: '1.2rem', color: '#143628' }}>{inr(lookBundle)}</strong>
              </div>
            </div>
            <button type="button" className="mxd-btn mxd-btn--full" style={{ background: '#143628', color: '#FFFFFF' }} onClick={addFullLook}>
              Add Full Look to Bag ({inr(lookBundle)})
            </button>
          </div>
        </aside>
      </section>

      {/* Section 3: Interactive Drag-to-Rotate 3D Product Viewer */}
      <section id="s04-spin" className="mxd-sec" style={{ background: '#F4F6F5' }}>
        <div className="mxd-wrap mxd-2col" style={{ alignItems: 'center' }}>
          <div
            className="mxd-spin-stage"
            onPointerDown={() => setDragging(true)}
            onPointerUp={() => setDragging(false)}
            onPointerLeave={() => setDragging(false)}
            onPointerMove={(e) => {
              if (!dragging) return
              setRot((prev) => ({
                x: Math.max(-22, Math.min(22, prev.x - e.movementY * 0.4)),
                y: Math.max(-42, Math.min(42, prev.y + e.movementX * 0.6)),
              }))
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', color: '#143628' }}>
              <span><RotateCw size={13} style={{ display: 'inline', marginRight: 6 }} /> DRAG TO ROTATE IN 3D</span>
              <span>{Math.round(rot.y)}° ANGLE</span>
            </div>

            <div className="mxd-spin-card" style={{ transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)` }}>
              <img src={spinItem.img} alt={spinItem.name} draggable={false} />
              <div className="mxd-spin-glare" style={{ background: `linear-gradient(${110 + rot.y * 2}deg, rgba(255,255,255,0.42), transparent 55%)` }} />
            </div>

            <div className="mxd-pills" style={{ justifyContent: 'center', marginTop: '1.25rem' }}>
              {CATALOG.slice(0, 5).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className="mxd-pill mxd-pill--light"
                  style={spinItem.id === p.id ? { background: '#143628', color: '#FFFFFF', borderColor: '#143628' } : undefined}
                  onClick={() => {
                    setSpinItem(p)
                    setSelectedSize(p.sizes[0])
                  }}
                >
                  {p.word}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="mxd-kicker" style={{ color: '#E04F33' }}>INTERACTIVE MATERIAL STUDIO</span>
            <h2 className="site04__title" style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.4rem)', marginTop: '0.4rem', color: '#143628' }}>
              {spinItem.name}
            </h2>
            <p style={{ marginTop: '0.65rem', fontSize: '0.88rem', fontWeight: 600, color: '#143628' }}>{spinItem.fabric}</p>
            <p style={{ marginTop: '0.75rem', opacity: 0.76, lineHeight: 1.7 }}>{spinItem.note}</p>

            <div style={{ marginTop: '1.35rem' }}>
              <span className="mxd-kicker" style={{ opacity: 0.6, marginBottom: '0.5rem' }}>SELECT SIZE</span>
              <div className="mxd-size-grid">
                {spinItem.sizes.map((sz) => (
                  <button key={sz} type="button" className={`mxd-size-btn ${selectedSize === sz ? 'is-active' : ''}`} onClick={() => setSelectedSize(sz)}>
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginTop: '1.75rem', flexWrap: 'wrap' }}>
              <strong style={{ fontSize: '1.75rem', color: '#143628' }}>{inr(spinItem.price)}</strong>
              <button type="button" className="mxd-btn" style={{ background: '#E04F33', color: '#FFFFFF' }} onClick={() => { addToBag(spinItem, selectedSize); setBagOpen(true) }}>
                <Plus size={15} /> Add Size {selectedSize}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: 6 Unique Products — Every Card Verified & Distinct */}
      <section id="s04-catalog" className="mxd-sec">
        <div className="mxd-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2.25rem' }}>
            <div>
              <span className="mxd-kicker" style={{ color: '#E04F33' }}>CURATED COLLECTION · 06 DISTINCT PIECES</span>
              <h2 className="site04__title" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)', marginTop: '0.35rem', color: '#143628' }}>
                Shop Individual Pieces
              </h2>
            </div>
            <div className="mxd-pills">
              {['All', 'Knitwear', 'Footwear', 'Leather', 'Lighting', 'Fragrance', 'Apparel'].map((c) => (
                <button key={c} type="button" className="mxd-pill mxd-pill--light" style={cat === c ? { background: '#143628', color: '#FFFFFF', borderColor: '#143628' } : undefined} onClick={() => setCat(c)}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="mxd-3col">
            {visibleCatalog.map((p) => (
              <article key={p.id} className="mxd-card mxd-card--light">
                <div onClick={() => setQuickView(p)} style={{ aspectRatio: '4/3', borderRadius: '14px', overflow: 'hidden', marginBottom: '1rem', background: p.bg, cursor: 'pointer' }}>
                  <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <span className="mxd-kicker" style={{ color: '#E04F33', fontSize: '0.66rem' }}>{p.cat}</span>
                <h3 style={{ marginTop: '0.35rem', fontSize: '1.12rem' }}>{p.name}</h3>
                <p style={{ fontSize: '0.82rem', opacity: 0.66, marginTop: '0.25rem' }}>{p.fabric}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.15rem', paddingTop: '0.9rem', borderTop: '1px solid rgba(15,23,42,0.08)' }}>
                  <strong style={{ fontSize: '1.15rem', color: '#143628' }}>{inr(p.price)}</strong>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button type="button" className="mxd-pill mxd-pill--light" onClick={() => setQuickView(p)}>Specs</button>
                    <button type="button" className="mxd-btn" style={{ background: '#143628', color: '#FFFFFF', padding: '0.55rem 1rem' }} onClick={() => { addToBag(p, p.sizes[0]); setBagOpen(true) }}>
                      <Plus size={14} /> Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Craft Provenance & FAQ */}
      <section className="mxd-sec" style={{ background: '#EDF2EF' }}>
        <div className="mxd-wrap mxd-2col">
          <div>
            <span className="mxd-kicker" style={{ color: '#143628' }}>INDIA MILL PROVENANCE</span>
            <h2 className="site04__title" style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.4rem)', marginTop: '0.35rem', color: '#143628' }}>
              Made Slow. Built to Last.
            </h2>
            <div style={{ display: 'grid', gap: '1rem', marginTop: '1.5rem' }}>
              <div className="mxd-card mxd-card--light" style={{ display: 'flex', gap: '0.9rem', alignItems: 'flex-start', padding: '1.25rem' }}>
                <Truck size={20} color="#E04F33" />
                <div><strong>Express Pan-India Courier</strong><p style={{ fontSize: '0.86rem', opacity: 0.72, marginTop: '0.2rem' }}>Complimentary insured delivery on orders above ₹4,000.</p></div>
              </div>
              <div className="mxd-card mxd-card--light" style={{ display: 'flex', gap: '0.9rem', alignItems: 'flex-start', padding: '1.25rem' }}>
                <ShieldCheck size={20} color="#143628" />
                <div><strong>Lifetime Care &amp; Repair</strong><p style={{ fontSize: '0.86rem', opacity: 0.72, marginTop: '0.2rem' }}>Complimentary mending &amp; leather conditioning at our Bengaluru atelier.</p></div>
              </div>
            </div>
          </div>

          <div className="mxd-accordion">
            {FAQS.map(([q, a], idx) => (
              <div key={q} className="mxd-acc-item">
                <button type="button" className="mxd-acc-trigger" onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}>
                  <span>{q}</span>
                  <ChevronDown size={16} style={{ transform: openFaq === idx ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s ease' }} />
                </button>
                {openFaq === idx && <div className="mxd-acc-body">{a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick-View Specs Modal */}
      <AnimatePresence>
        {quickView && (
          <motion.div className="mxd-drawer-backdrop" style={{ justifyContent: 'center', alignItems: 'center', padding: '1.5rem' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setQuickView(null)}>
            <motion.div className="mxd-card mxd-card--light" style={{ width: 'min(100%, 720px)', padding: '2rem' }} initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.94, opacity: 0 }} onClick={(e) => e.stopPropagation()}>
              <div className="mxd-2col" style={{ alignItems: 'center' }}>
                <img src={quickView.img} alt={quickView.name} style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', borderRadius: '16px' }} />
                <div>
                  <span className="mxd-kicker" style={{ color: '#E04F33' }}>{quickView.cat}</span>
                  <h3 className="site04__title" style={{ fontSize: '1.75rem', marginTop: '0.35rem', color: '#143628' }}>{quickView.name}</h3>
                  <p style={{ fontSize: '0.84rem', fontWeight: 600, marginTop: '0.4rem' }}>{quickView.fabric}</p>
                  <p style={{ fontSize: '0.88rem', opacity: 0.74, marginTop: '0.6rem', lineHeight: 1.6 }}>{quickView.note}</p>
                  <strong style={{ display: 'block', fontSize: '1.5rem', color: '#143628', marginTop: '1rem' }}>{inr(quickView.price)}</strong>
                  <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1rem' }}>
                    <button type="button" className="mxd-btn" style={{ background: '#143628', color: '#FFFFFF', flex: 1 }} onClick={() => { addToBag(quickView, quickView.sizes[0]); setQuickView(null); setBagOpen(true) }}>Add to Bag</button>
                    <button type="button" className="mxd-pill mxd-pill--light" onClick={() => setQuickView(null)}>Close</button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-Out Shopping Bag Drawer */}
      <AnimatePresence>
        {bagOpen && (
          <motion.div className="mxd-drawer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setBagOpen(false)}>
            <motion.aside className="mxd-drawer" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.35 }} onClick={(e) => e.stopPropagation()}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid rgba(17,17,17,0.1)' }}>
                  <h3 className="site04__title" style={{ fontSize: '1.5rem', color: '#143628' }}>Shopping Bag ({bagCount})</h3>
                  <button type="button" onClick={() => setBagOpen(false)} aria-label="Close bag" style={{ width: 36, height: 36, borderRadius: '999px', border: '1px solid rgba(17,17,17,0.2)', background: 'transparent', display: 'grid', placeItems: 'center', cursor: 'pointer' }}>
                    <X size={16} />
                  </button>
                </div>
                <div style={{ display: 'grid', gap: '1rem', marginTop: '1.25rem' }}>
                  {bag.length === 0 ? <p style={{ opacity: 0.6 }}>Your bag is empty.</p> : bag.map((item) => (
                    <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', paddingBottom: '0.85rem', borderBottom: '1px solid rgba(17,17,17,0.08)' }}>
                      <div>
                        <strong style={{ display: 'block', fontSize: '0.92rem' }}>{item.name}</strong>
                        <small style={{ opacity: 0.65 }}>{inr(item.price)} each</small>
                      </div>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(17,17,17,0.2)', borderRadius: '999px', padding: '0.2rem 0.5rem' }}>
                        <button type="button" onClick={() => updateQty(item.id, -1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}><Minus size={12} /></button>
                        <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>{item.qty}</span>
                        <button type="button" onClick={() => updateQty(item.id, 1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}><Plus size={12} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ paddingTop: '1rem', borderTop: '1px solid rgba(17,17,17,0.12)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '1.1rem' }}>
                  <span>Subtotal (incl. GST)</span>
                  <strong style={{ color: '#143628' }}>{inr(bagTotal)}</strong>
                </div>
                <button type="button" className="mxd-btn mxd-btn--full" style={{ background: '#143628', color: '#FFFFFF' }} disabled={!bag.length} onClick={() => { setCheckedOut(true); setBag([]) }}>
                  Complete Demo Order
                </button>
                {checkedOut && (
                  <div className="mxd-toast">
                    <CheckCircle2 size={16} color="#15803D" />
                    <span>Demo order confirmed — no payment charged.</span>
                  </div>
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <DemoStudioCredit brandName="Atelier Kala" onNavigatePath={onNavigatePath} light />
    </div>
  )
}
