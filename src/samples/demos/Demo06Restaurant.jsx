import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, CheckCircle2, Flame, Sparkles, UtensilsCrossed } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import { LiquidWaveHeading, Pinned3DScrollStage } from './MotionPrimitives'

const HELIO_CHAPTERS = [
  {
    id: 'ch-solar',
    badge: 'SIGNATURE ELIXIR',
    outlineTitle: 'YUP, IT BITES',
    solidTitle: 'SLOW BURN.',
    copy: 'Real smoked Kashmiri chillies, cracked Tellicherry black pepper, and wild saffron threads. A slow build of heat that keeps you coming back.',
    image: '/media/india-jaisalmer-cinema.webp',
    cta: 'Reserve Table ↓',
  },
  {
    id: 'ch-small',
    badge: 'WOOD-FIRED KITCHEN',
    outlineTitle: 'MADE IN SMALL',
    solidTitle: 'BATCHES.',
    copy: 'Charred heirloom flatbreads, ember-roasted jackfruit, and slow-fermented tamarind glazes finished tableside over glowing tamarind wood.',
    image: '/media/india-diya-light.webp',
    cta: 'Explore Tasting Menu ↓',
  },
  {
    id: 'ch-heat',
    badge: 'SEVEN COURSES',
    outlineTitle: 'NOT YOUR AVERAGE',
    solidTitle: 'ALL GOOD HEAT.',
    copy: 'No shortcuts. Just pure open flame, heirloom spices, and seasonal coastal produce plated with theatrical precision.',
    image: '/media/india-alleppey-sunset.webp',
    cta: 'Book Tasting Seat ↓',
  },
]

const MENU = [
  { id: 1, name: 'Charred Kashmiri Chilli Consommé', course: 'Starter', diet: 'Vegan', price: 24, note: 'Smoked saffron oil, blistered shallots, ember broth' },
  { id: 2, name: 'Tamarind Wood-Fired Black Cod', course: 'Main', diet: 'Pescatarian', price: 46, note: 'Fermented kokum emulsion, crispy curry leaf, charred lime' },
  { id: 3, name: 'Heirloom Millet & Wild Morel Khichdi', course: 'Main', diet: 'Vegetarian', price: 38, note: 'Aged ghee froth, Tellicherry peppercorn jus' },
  { id: 4, name: 'Burnt Jaggery & Cardamom Mille-Feuille', course: 'Dessert', diet: 'Vegetarian', price: 21, note: 'Smoked vanilla cream, toasted pistachio praline' },
  { id: 5, name: 'Zero-Proof Solar Saffron Tonic', course: 'Pairing', diet: 'Vegan', price: 16, note: 'Cold-steeped saffron, smoked orange peel, botanical bitters' },
]

export default function Demo06Restaurant({ onNavigatePath }) {
  const [diet, setDiet] = useState('All')
  const [date, setDate] = useState('2026-11-18')
  const [time, setTime] = useState('20:00')
  const [party, setParty] = useState(2)
  const [guest, setGuest] = useState('')
  const [reserved, setReserved] = useState(null)

  const items = diet === 'All' ? MENU : MENU.filter((m) => m.diet === diet)

  return (
    <div className="mxdemo mxdemo-06" style={{ background: '#090706', color: '#FAF2E8' }}>
      <DemoBackPill onNavigatePath={onNavigatePath} />

      <nav className="mxdemo-nav">
        <div className="mxdemo-nav__brand">
          <Flame size={18} color="#FACC15" />
          <span>SAFFRON &amp; ASH</span>
        </div>
        <div className="mxdemo-nav__links">
          <a href="#sa-solar">Fire &amp; Spice</a>
          <a href="#sa-flare">Flare Pairing</a>
          <a href="#sa-menu">Tasting Menu</a>
          <a href="#sa-book">Reserve</a>
        </div>
        <a href="#sa-book" className="mxdemo-btn" style={{ background: '#FACC15', color: '#090706', fontWeight: 800 }}>
          Book Table
        </a>
      </nav>

      {/* Bold Helio&Co Inspired Opening Header */}
      <header className="mxdemo-06__hero" style={{ background: '#090706' }}>
        <img src="/media/india-jaisalmer-cinema.webp" alt="Saffron & Ash kitchen fire" className="mxdemo-06__bg" />
        <div className="mxdemo-06__veil" />
        <div className="mxdemo-container mxdemo-06__inner">
          <div className="mxdemo-06__floats">
            {['KASHMIRI CHILLI', 'TAMARIND EMBER', 'WILD SAFFRON', 'TELLICHERRY PEPPER'].map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 * i, duration: 0.6 }}
              >
                {tag}
              </motion.span>
            ))}
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ fontFamily: 'var(--font-display)', fontWeight: 900, letterSpacing: '-0.04em', color: '#FACC15' }}
          >
            SOLAR HEAT.
            <br />
            <span style={{ color: '#FAF2E8', fontFamily: 'var(--font-editorial)', fontStyle: 'italic', fontWeight: 400 }}>
              Open-Fire Gastronomy.
            </span>
          </motion.h1>
          <p>
            Scroll through our rotating house elixir and seven-course tasting narrative cooked
            exclusively over live wood embers.
          </p>
          <div className="mxdemo-hero-actions">
            <a href="#sa-book" className="mxdemo-btn" style={{ background: '#FACC15', color: '#090706', fontWeight: 800 }}>
              Reserve Tasting Counter
            </a>
            <a href="#sa-menu" className="mxdemo-btn mxdemo-btn--ghost">
              Inspect Menu
            </a>
          </div>
        </div>
      </header>

      {/* Reference Video 1 (HELIO&CO): Scroll-Pinned 3D Rotating Bottle + Bold Outline/Solid Typography */}
      <div id="sa-solar">
        <Pinned3DScrollStage
          shape="bottle"
          color="#E13A1A"
          accent="#FACC15"
          bg="#090706"
          textColor="#FAF2E8"
          chapters={HELIO_CHAPTERS}
          onChapterCta={() => {
            const el = document.getElementById('sa-book')
            if (el) el.scrollIntoView({ behavior: 'smooth' })
          }}
        />
      </div>

      {/* Reference Video 1 Finale: Bold Yellow "FLARE" Band with Liquid Wave Typography */}
      <section id="sa-flare" className="mxdemo-flare-band">
        <span className="mxdemo-eyebrow" style={{ color: '#090706' }}>
          <Sparkles size={13} /> HOUSE FERMENTED HEAT · EDITION 07
        </span>
        <div style={{ marginTop: '0.5rem' }}>
          <LiquidWaveHeading text="FLARE" accent="#090706" scale={20} />
        </div>
        <p>
          Golden heat. Sharp habanero and toasted saffron nectar. Our sunniest small-batch table
          elixir, poured warm alongside every tasting flight.
        </p>
        <a href="#sa-book" className="mxdemo-btn" style={{ background: '#090706', color: '#FACC15' }}>
          Reserve the Tasting Counter
        </a>
      </section>

      {/* Tasting Menu */}
      <section id="sa-menu" className="mxdemo-section">
        <div className="mxdemo-container">
          <div className="mxdemo-section-head">
            <div>
              <span className="mxdemo-eyebrow" style={{ color: '#FACC15' }}>
                <UtensilsCrossed size={13} /> AUTUMN TASTING MENU
              </span>
              <h2>Courses from the Hearth</h2>
            </div>
            <div className="mxdemo-pills">
              {['All', 'Vegan', 'Vegetarian', 'Pescatarian'].map((d) => (
                <button
                  key={d}
                  type="button"
                  className={`mxdemo-pill ${diet === d ? 'is-active' : ''}`}
                  style={diet === d ? { background: '#FACC15', color: '#090706', borderColor: '#FACC15' } : undefined}
                  onClick={() => setDiet(d)}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="mxdemo-grid-2">
            {items.map((m) => (
              <div key={m.id} className="mxdemo-card" style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
                <div>
                  <span className="mxdemo-eyebrow" style={{ color: '#FACC15' }}>
                    {m.course} · {m.diet}
                  </span>
                  <h4 style={{ marginTop: '0.25rem' }}>{m.name}</h4>
                  <p className="mxdemo-muted" style={{ marginTop: '0.3rem' }}>{m.note}</p>
                </div>
                <strong style={{ color: '#FACC15', fontSize: '1.2rem' }}>${m.price}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Table Reservation Desk */}
      <section id="sa-book" className="mxdemo-section mxdemo-section--tinted">
        <div className="mxdemo-container mxdemo-2col">
          <div>
            <span className="mxdemo-eyebrow" style={{ color: '#FACC15' }}>RESERVATIONS</span>
            <h2>Chef&rsquo;s Counter &amp; Dining Room</h2>
            <p className="mxdemo-muted" style={{ marginTop: '0.8rem', maxWidth: '44ch' }}>
              Intimate 28-seat dining room with live hearth theater. Demo table reservations confirm instantly.
            </p>
          </div>

          <form
            className="mxdemo-card"
            onSubmit={(e) => {
              e.preventDefault()
              setReserved({ guest: guest.trim() || 'Dinner Guest', date, time, party })
            }}
          >
            <div className="mxdemo-2col-tight">
              <label className="mxdemo-field">
                <span><Calendar size={13} /> Date</span>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </label>
              <label className="mxdemo-field">
                <span>Seating Time</span>
                <select value={time} onChange={(e) => setTime(e.target.value)}>
                  {['18:30', '19:30', '20:00', '21:15'].map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="mxdemo-2col-tight">
              <label className="mxdemo-field">
                <span>Party Size</span>
                <select value={party} onChange={(e) => setParty(Number(e.target.value))}>
                  {[1, 2, 4, 6].map((n) => (
                    <option key={n} value={n}>{n} Guests</option>
                  ))}
                </select>
              </label>
              <label className="mxdemo-field">
                <span>Guest Name</span>
                <input value={guest} onChange={(e) => setGuest(e.target.value)} placeholder="Your name" />
              </label>
            </div>
            <button type="submit" className="mxdemo-btn mxdemo-btn--full" style={{ background: '#FACC15', color: '#090706', fontWeight: 800 }}>
              Confirm Demo Table
            </button>
            {reserved && (
              <div className="mxdemo-success">
                <CheckCircle2 size={18} />
                <span>Table held for {reserved.guest} ({reserved.party} guests) on {reserved.date} at {reserved.time} (Demo).</span>
              </div>
            )}
          </form>
        </div>
      </section>

      <DemoStudioCredit onNavigatePath={onNavigatePath} />
    </div>
  )
}
