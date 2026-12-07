import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, CheckCircle2, Flame, Sparkles, UtensilsCrossed } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`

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
      <DemoBackPill onNavigatePath={onNavigatePath} />

      <nav className="mxd-nav">
        <div className="mxd-nav__brand">
          <Flame size={18} color="#E6A94D" />
          <span>SAFFRON &amp; ASH · BENGALURU</span>
        </div>
        <div className="mxd-nav__links">
          <a href="#s06-craft">The Hearth</a>
          <a href="#s06-menu">Tasting Menu</a>
          <a href="#s06-book">Reserve Table</a>
        </div>
        <a href="#s06-book" className="mxd-btn" style={{ background: '#E6A94D', color: '#0D0907' }}>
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

      {/* Hearth Philosophy Strip */}
      <section id="s06-craft" className="mxd-sec" style={{ background: '#140E0B', borderBlock: '1px solid rgba(230,169,77,0.14)' }}>
        <div className="mxd-wrap mxd-3col">
          {[
            ['PAMPORE SAFFRON', 'Single-estate crimson threads harvested in October and cold-infused for 48 hours.'],
            ['TAMARIND EMBERS', 'Zero gas burners — every course is roasted, smoked, or finished over glowing hardwood.'],
            ['SMALL-BATCH ELIXIRS', 'House-fermented kokum, roasted chilli, and wild citrus pairings poured tableside.'],
          ].map(([title, copy]) => (
            <div key={title} className="mxd-card" style={{ borderColor: 'rgba(230,169,77,0.18)' }}>
              <strong style={{ fontFamily: 'var(--f-syne)', color: '#E6A94D', fontSize: '0.88rem', letterSpacing: '0.1em' }}>
                {title}
              </strong>
              <p style={{ marginTop: '0.65rem', opacity: 0.78, lineHeight: 1.65, fontSize: '0.94rem' }}>{copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Tasting Menu */}
      <section id="s06-menu" className="mxd-sec">
        <div className="mxd-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2.5rem' }}>
            <div>
              <span className="mxd-kicker" style={{ color: '#E6A94D' }}>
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
                  className="mxd-pill"
                  style={diet === d ? { background: '#E6A94D', color: '#0D0907', borderColor: '#E6A94D' } : undefined}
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
                  <span className="mxd-kicker" style={{ color: '#E6A94D', fontSize: '0.66rem' }}>
                    {m.course} · {m.diet}
                  </span>
                  <h3 style={{ fontFamily: 'var(--f-cormorant)', fontSize: '1.75rem', fontWeight: 500, marginTop: '0.25rem' }}>
                    {m.name}
                  </h3>
                  <p style={{ opacity: 0.72, fontSize: '0.9rem', marginTop: '0.3rem', lineHeight: 1.55 }}>{m.note}</p>
                </div>
                <strong style={{ color: '#E6A94D', fontSize: '1.2rem', whiteSpace: 'nowrap' }}>{inr(m.price)}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Table Reservation Desk */}
      <section id="s06-book" className="mxd-sec" style={{ background: '#140E0B' }}>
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
