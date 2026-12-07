import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Calendar, CheckCircle2, Flame, Sparkles, UtensilsCrossed } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import CinematicMediaStage from './CinematicMediaStage'
import { HearthEmberIntro } from './UniqueIntros'

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`

const WHEEL_ELIXIRS = [
  { id: 'saffron', name: 'SAFFRON AND HONEY', short: 'Saffron', note: 'Cold-steeped Pampore saffron & wild Nilgiri forest honey', price: 650, img: '/media/demos/gourmet-dining.jpg', angle: 0 },
  { id: 'kokum', name: 'SMOKED KOKUM FIZZ', short: 'Kokum', note: 'Fermented Konkan kokum berries with charred Gondhoraj lime', price: 580, img: '/media/india-jaisalmer-cinema.webp', angle: -24 },
  { id: 'tamarind', name: 'TAMARIND & GINGER', short: 'Ginger', note: 'Slow-brewed raw ginger root, tamarind & roasted black pepper', price: 620, img: '/media/india-diya-light.webp', angle: -48 },
  { id: 'cardamom', name: 'CARDAMOM & CITRUS', short: 'Cardamom', note: 'Crushed Idukki green cardamom, smoked mandarin & botanical tonic', price: 690, img: '/media/india-alleppey-sunset.webp', angle: -72 },
]

const MENU = [
  { id: 1, name: 'Charred Kashmiri Chilli Consommé', course: 'First Course', diet: 'Vegan', price: 850, note: 'Smoked saffron oil, blistered shallots, slow-roasted ember broth' },
  { id: 2, name: 'Tamarind Wood-Fired Black Cod', course: 'Signature Main', diet: 'Pescatarian', price: 2450, note: 'Fermented Malabar kokum emulsion, crispy curry leaf, charred Gondhoraj lime' },
  { id: 3, name: 'Heirloom Millet & Wild Gucchi Morel Khichdi', course: 'Signature Main', diet: 'Vegetarian', price: 1850, note: 'Aged A2 ghee froth, Tellicherry black peppercorn jus, toasted pine nuts' },
  { id: 4, name: 'Smoked Nolen Gur & Cardamom Mille-Feuille', course: 'Dessert', diet: 'Vegetarian', price: 950, note: 'Charred vanilla bean cream, roasted Iranian pistachio praline' },
  { id: 5, name: 'Solar Saffron & Smoked Mandarin Elixir', course: 'Zero-Proof Pairing', diet: 'Vegan', price: 650, note: 'Cold-steeped Pampore saffron, charred orange peel, house botanical bitters' },
  { id: 6, name: 'Seven-Course Chef’s Hearth Tasting Menu', course: 'Full Experience', diet: 'Vegetarian', price: 5400, note: 'Complete open-fire progression served at our 14-seat live kitchen counter' },
]

export default function Demo06Restaurant({ onNavigatePath }) {
  const [diet, setDiet] = useState('All')
  const [wheelIdx, setWheelIdx] = useState(0)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [date, setDate] = useState('2026-11-18')
  const [time, setTime] = useState('8:00 PM')
  const [party, setParty] = useState(2)
  const [guest, setGuest] = useState('')
  const [reserved, setReserved] = useState(null)

  const items = diet === 'All' ? MENU : MENU.filter((m) => m.diet === diet)

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width - 0.5) * 10
    const y = ((e.clientY - r.top) / r.height - 0.5) * -10
    setTilt({ x, y })
  }

  return (
    <div className="mxd site06">
      <HearthEmberIntro />
      <DemoBackPill onNavigatePath={onNavigatePath} />

      <nav className="mxd-nav" style={{ background: 'rgba(45,14,22,0.9)' }}>
        <div className="mxd-nav__brand">
          <Flame size={18} color="#F59E0B" />
          <span>SAFFRON &amp; ASH · BENGALURU</span>
        </div>
        <div className="mxd-nav__links">
          <a href="#s06-fire">Live Hearth Video</a>
          <a href="#s06-menu">Tasting Menu</a>
          <a href="#s06-book">Reserve Table</a>
        </div>
        <a href="#s06-book" className="mxd-btn" style={{ background: '#F59E0B', color: '#2D0E16' }}>
          Book Table
        </a>
      </nav>

      {/* Cinematic Real Culinary Photography Hero with Subtle 3D Studio Tilt */}
      <header className="site06__hero">
        <div className="mxd-wrap mxd-2col" style={{ alignItems: 'center' }}>
          <div>
            <span className="mxd-kicker" style={{ color: '#E6A94D' }}>
              <Sparkles size={13} /> INDIRANAGAR, BENGALURU · LIVE WOOD-FIRE KITCHEN
            </span>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              style={{ fontFamily: 'var(--f-cormorant)', fontSize: 'clamp(3.4rem, 7.6vw, 6.8rem)', lineHeight: 0.92, fontWeight: 500, marginTop: '0.65rem' }}
            >
              Saffron, Smoke
              <br />
              <em style={{ color: '#E6A94D' }}>&amp; Slow Fire.</em>
            </motion.h1>
            <p style={{ marginTop: '1.25rem', maxWidth: '46ch', lineHeight: 1.7, opacity: 0.82, fontSize: '1.02rem' }}>
              Modern Indian open-hearth gastronomy cooked strictly over tamarind wood embers, paired
              with small-batch fermented spice elixirs. Tasting menus from {inr(5400)}.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '2rem' }}>
              <a href="#s06-book" className="mxd-btn" style={{ background: '#E6A94D', color: '#0D0907' }}>
                Reserve Tasting Counter
              </a>
              <a href="#s06-menu" className="mxd-btn" style={{ borderColor: 'rgba(250,242,230,0.28)', color: '#FAF2E6' }}>
                View Autumn Menu
              </a>
            </div>
          </div>

          <div
            onMouseMove={handleMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            style={{ perspective: '1000px' }}
          >
            <div
              style={{
                borderRadius: '26px',
                overflow: 'hidden',
                border: '1px solid rgba(230,169,77,0.3)',
                boxShadow: '0 36px 90px -24px rgba(0,0,0,0.85)',
                transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
                transition: 'transform 0.25s ease-out',
              }}
            >
              <img
                src="/media/demos/gourmet-dining.jpg"
                alt="Saffron & Ash wood-fired tasting course and amber spice elixir"
                style={{ width: '100%', aspectRatio: '16/11', objectFit: 'cover', display: 'block' }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Reference Video 3 (SUNBREW): Rotating Sunburst Radial Wheel for Artisanal Elixirs */}
      <section className="mx-sunbrew">
        <span className="mxd-kicker" style={{ color: '#D94E1F' }}>HOUSE FERMENTED ELIXIR BAR · CLICK TO ROTATE WHEEL</span>
        <AnimatePresence mode="wait">
          <motion.h2
            key={WHEEL_ELIXIRS[wheelIdx].id}
            className="mx-sunbrew__title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.45 }}
            style={{ marginTop: '0.5rem' }}
          >
            {WHEEL_ELIXIRS[wheelIdx].name}
          </motion.h2>
        </AnimatePresence>
        <p style={{ maxWidth: '50ch', margin: '0.6rem auto 0', opacity: 0.76 }}>
          {WHEEL_ELIXIRS[wheelIdx].note} · <strong style={{ color: '#D94E1F' }}>{inr(WHEEL_ELIXIRS[wheelIdx].price)}</strong>
        </p>

        <div className="mx-sunbrew__wheel-wrap">
          <div
            className="mx-sunbrew__disc"
            style={{ transform: `rotate(${-WHEEL_ELIXIRS[wheelIdx].angle}deg)` }}
          >
            {WHEEL_ELIXIRS.map((elx, idx) => (
              <div
                key={elx.id}
                className={`mx-sunbrew__spoke ${wheelIdx === idx ? 'is-active' : ''}`}
                style={{ transform: `rotate(${elx.angle}deg)` }}
                onClick={() => setWheelIdx(idx)}
              >
                <div className="mx-sunbrew__card">
                  <img src={elx.img} alt={elx.name} />
                  <span>{elx.short} · {inr(elx.price)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real Moving Fire & Roasting Video Inside Warm Porcelain Section */}
      <section id="s06-fire" className="mxd-sec" style={{ background: '#F7EFE4', color: '#2D0E16' }}>
        <div className="mxd-wrap mxd-2col" style={{ alignItems: 'center' }}>
          <CinematicMediaStage
            videoSrc="/media/commercials/08-restaurant.mp4"
            expectedFile="08-restaurant.mp4"
            poster="/media/demos/gourmet-dining.jpg"
            alt="Saffron & Ash wood-fired tasting course over glowing embers"
            badge="08-RESTAURANT.MP4 · CHEF FILM SLOT"
            aspect="16/10"
            scrollScrub
          />
          <div>
            <span className="mxd-kicker" style={{ color: '#B45309' }}>ZERO GAS BURNERS · PURE EMBER</span>
            <h2 style={{ fontFamily: 'var(--f-cormorant)', fontSize: 'clamp(2.4rem, 4.8vw, 3.8rem)', fontWeight: 500, marginTop: '0.4rem' }}>
              Roasted Live Over Glowing Wood
            </h2>
            <p style={{ marginTop: '0.85rem', opacity: 0.78, lineHeight: 1.7 }}>
              Watch whole Malabar peppercorns, Pampore saffron, and single-estate coffee beans
              roasted in cast iron directly over glowing embers before every evening service.
            </p>
            <div className="mxd-3col" style={{ marginTop: '1.5rem' }}>
              {[['28', 'Dining Seats'], ['7', 'Tasting Courses'], ['48h', 'Spice Infusions']].map(([v, l]) => (
                <div key={l} className="mxd-card mxd-card--light" style={{ padding: '1rem', textAlign: 'center' }}>
                  <strong style={{ fontFamily: 'var(--f-cormorant)', fontSize: '2rem', color: '#2D0E16' }}>{v}</strong>
                  <div style={{ fontSize: '0.72rem', opacity: 0.65 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Tasting Menu on Warm Porcelain White */}
      <section id="s06-menu" className="mxd-sec" style={{ background: '#FFFBF5', color: '#2D0E16' }}>
        <div className="mxd-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2.5rem' }}>
            <div>
              <span className="mxd-kicker" style={{ color: '#B45309' }}>
                <UtensilsCrossed size={13} /> AUTUMN HARVEST MENU
              </span>
              <h2 style={{ fontFamily: 'var(--f-cormorant)', fontSize: 'clamp(2.6rem, 5.2vw, 4.4rem)', fontWeight: 500, marginTop: '0.35rem' }}>
                Courses from the Hearth
              </h2>
            </div>
            <div className="mxd-pills">
              {['All', 'Vegan', 'Vegetarian', 'Pescatarian'].map((d) => (
                <button
                  key={d}
                  type="button"
                  className="mxd-pill mxd-pill--light"
                  style={diet === d ? { background: '#2D0E16', color: '#FFFBF5', borderColor: '#2D0E16' } : undefined}
                  onClick={() => setDiet(d)}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="mxd-2col">
            {items.map((m) => (
              <div key={m.id} className="site06__menu-row">
                <div>
                  <span className="mxd-kicker" style={{ color: '#B45309', fontSize: '0.66rem' }}>
                    {m.course} · {m.diet}
                  </span>
                  <h3 style={{ fontFamily: 'var(--f-cormorant)', fontSize: '1.75rem', fontWeight: 500, marginTop: '0.25rem' }}>
                    {m.name}
                  </h3>
                  <p style={{ opacity: 0.74, fontSize: '0.9rem', marginTop: '0.3rem', lineHeight: 1.55 }}>{m.note}</p>
                </div>
                <strong style={{ color: '#2D0E16', fontSize: '1.2rem', whiteSpace: 'nowrap' }}>{inr(m.price)}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Table Reservation Desk on Burgundy Wine */}
      <section id="s06-book" className="mxd-sec" style={{ background: '#2D0E16', color: '#FFFBF5' }}>
        <div className="mxd-wrap mxd-2col">
          <div>
            <span className="mxd-kicker" style={{ color: '#E6A94D' }}>TABLE RESERVATIONS</span>
            <h2 style={{ fontFamily: 'var(--f-cormorant)', fontSize: 'clamp(2.4rem, 5vw, 4rem)', fontWeight: 500, marginTop: '0.35rem' }}>
              Chef&rsquo;s Counter &amp; Dining Room
            </h2>
            <p style={{ marginTop: '0.9rem', opacity: 0.78, lineHeight: 1.7, maxWidth: '46ch' }}>
              An intimate 28-seat dining room in Indiranagar with unobstructed views of the open wood
              hearth. Evening seatings Tuesday through Sunday.
            </p>
          </div>

          <form
            className="mxd-card"
            style={{ borderColor: 'rgba(230,169,77,0.26)' }}
            onSubmit={(e) => {
              e.preventDefault()
              setReserved({ guest: guest.trim() || 'Dinner Guest', date, time, party })
            }}
          >
            <div className="mxd-field-grid">
              <label className="mxd-field">
                <span><Calendar size={12} /> Date</span>
                <input type="date" className="mxd-input" value={date} onChange={(e) => setDate(e.target.value)} />
              </label>
              <label className="mxd-field">
                <span>Seating Time</span>
                <select className="mxd-select" value={time} onChange={(e) => setTime(e.target.value)}>
                  {['7:00 PM', '8:00 PM', '9:15 PM'].map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mxd-field-grid">
              <label className="mxd-field">
                <span>Party Size</span>
                <select className="mxd-select" value={party} onChange={(e) => setParty(Number(e.target.value))}>
                  {[1, 2, 4, 6].map((n) => (
                    <option key={n} value={n}>{n} Guests</option>
                  ))}
                </select>
              </label>
              <label className="mxd-field">
                <span>Guest Full Name</span>
                <input className="mxd-input" value={guest} onChange={(e) => setGuest(e.target.value)} placeholder="Your name" />
              </label>
            </div>

            <button type="submit" className="mxd-btn mxd-btn--full" style={{ background: '#E6A94D', color: '#0D0907' }}>
              Confirm Demo Table Reservation
            </button>

            {reserved && (
              <div className="mxd-toast">
                <CheckCircle2 size={18} color="#22C55E" />
                <span>Table reserved for {reserved.guest} ({reserved.party} guests) on {reserved.date} at {reserved.time} (Demo).</span>
              </div>
            )}
          </form>
        </div>
      </section>

      <DemoStudioCredit brandName="Saffron & Ash" onNavigatePath={onNavigatePath} />
    </div>
  )
}
