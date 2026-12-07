import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Compass, Globe, Plane, Plus, Sun, Trash2 } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import FisheyeLensGrid from './FisheyeLensGrid'
import CinematicMediaStage from './CinematicMediaStage'

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`

const ROUTES = [
  {
    id: 'kyoto',
    code: 'BLR → KIX',
    name: 'Kyoto, Japan',
    flight: 44500,
    hotel: 'Cedar Ryokan Sanctuary',
    hotelNight: 21500,
    duration: '8h 40m · 1 Stop',
    weather: '18°C · Crisp Autumn',
    season: 'Oct – Nov · Mar – May',
    visa: 'Japan e-Visa (5 working days)',
    tip: 'Dawn bamboo groves, moss temple gardens, and private matcha ceremonies.',
    image: '/media/demos/travel-horizon.jpg',
    arc: 'M 54 58 Q 68 30 82 42',
    x: 82,
    y: 42,
  },
  {
    id: 'amalfi',
    code: 'BOM → NAP',
    name: 'Amalfi Coast, Italy',
    flight: 58900,
    hotel: 'Cliffside Limestone Villa',
    hotelNight: 32000,
    duration: '9h 15m · 1 Stop',
    weather: '24°C · Sunlit Breeze',
    season: 'May – Sep',
    visa: 'Schengen Visa Concierge Included',
    tip: 'Private Riva wooden boat charters along turquoise Tyrrhenian cliffs.',
    image: '/media/demos/travel-horizon.jpg',
    arc: 'M 52 56 Q 40 30 28 38',
    x: 28,
    y: 38,
  },
  {
    id: 'ladakh',
    code: 'DEL → IXL',
    name: 'Leh–Ladakh, India',
    flight: 14900,
    hotel: 'Indus Starlight Eco-Camp',
    hotelNight: 14500,
    duration: '1h 25m · Direct',
    weather: '12°C · Clear Mountain Sky',
    season: 'Jun – Sep',
    visa: 'Inner Line Permit Arranged',
    tip: 'High-altitude monastery passes, apricot orchards, and crystal night skies.',
    image: '/media/india-darjeeling-mist.webp',
    arc: 'M 54 58 Q 56 44 57 42',
    x: 57,
    y: 42,
  },
  {
    id: 'zurich',
    code: 'DEL → ZRH',
    name: 'Swiss Alps & Zurich',
    flight: 62400,
    hotel: 'Alpine Timber Chalet',
    hotelNight: 36000,
    duration: '8h 30m · Direct',
    weather: '14°C · Alpine Fresh',
    season: 'Apr – Oct · Dec – Feb',
    visa: 'Schengen Visa Concierge Included',
    tip: 'Glacier Express panoramic rail journeys through emerald valley peaks.',
    image: '/media/india-kerala-mist.webp',
    arc: 'M 54 58 Q 38 24 26 32',
    x: 26,
    y: 32,
  },
]

const CABINS = [
  { id: 'eco', label: 'Economy', mult: 1.0 },
  { id: 'biz', label: 'Business Flat-Bed', mult: 1.85 },
  { id: 'first', label: 'First Private Suite', mult: 2.9 },
]

export default function Demo07Travel({ onNavigatePath }) {
  const [shutterOpen, setShutterOpen] = useState(false)
  const [hub, setHub] = useState('Bengaluru (BLR)')
  const [route, setRoute] = useState(ROUTES[0])
  const [cabin, setCabin] = useState(CABINS[0])
  const [travellers, setTravellers] = useState(2)
  const [nights, setNights] = useState(5)
  const [itinerary, setItinerary] = useState([
    'Day 01 — Private tarmac transfer & sunset coastal promenade',
    'Day 02 — Guided architectural heritage & culinary market walk',
    'Day 03 — Private boat charter & golden-hour ridge overlook',
  ])
  const [newStop, setNewStop] = useState('')
  const [quoteSent, setQuoteSent] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setShutterOpen(true), 220)
    return () => clearTimeout(t)
  }, [])

  const flightCost = Math.round(route.flight * cabin.mult * travellers)
  const stayCost = route.hotelNight * nights
  const tripTotal = flightCost + stayCost

  const addStop = (e) => {
    e.preventDefault()
    if (!newStop.trim()) return
    setItinerary((prev) => [...prev, `Day 0${prev.length + 1} — ${newStop.trim()}`])
    setNewStop('')
  }

  return (
    <div className="mxd site07">
      <DemoBackPill onNavigatePath={onNavigatePath} light />

      <nav className="mxd-nav mxd-nav--light" style={{ background: 'rgba(240,249,255,0.92)', color: '#0C4A6E' }}>
        <div className="mxd-nav__brand">
          <Globe size={18} color="#F97316" />
          <span>MERIDIAN TRAVEL</span>
        </div>
        <div className="mxd-nav__links">
          <a href="#s07-sphere">Destinations Sphere</a>
          <a href="#s07-routes">Flight Radar</a>
          <a href="#s07-stays">Boutique Stays</a>
          <a href="#s07-planner">Itinerary Builder</a>
        </div>
        <a href="#s07-planner" className="mxd-btn" style={{ background: '#F97316', color: '#FFFFFF' }}>
          Plan Journey
        </a>
      </nav>

      {/* Cinematic Intro: Aircraft Window Shutter Reveal + Floating Live Fare Search Bar */}
      <header className="s07-window-reveal">
        <motion.div
          className="s07-shutter"
          initial={{ y: 0 }}
          animate={{ y: shutterOpen ? '-100%' : 0 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        />
        <img
          src="/media/demos/travel-horizon.jpg"
          alt="Meridian Travel aerial coastal horizon"
          className="site01__hero-photo"
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(12,74,110,0.28) 0%, rgba(12,74,110,0.62) 60%, rgba(12,74,110,0.92) 100%)',
          }}
        />

        <div className="mxd-wrap" style={{ position: 'relative', zIndex: 3 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '0.8rem' }}>
            <span className="mxd-kicker" style={{ color: '#FDBA74' }}>
              <Plane size={13} /> BESPOKE DEPARTURES FROM INDIA · {hub}
            </span>
            <span
              style={{
                padding: '0.4rem 0.9rem',
                borderRadius: '999px',
                background: 'rgba(255,255,255,0.16)',
                backdropFilter: 'blur(12px)',
                fontSize: '0.76rem',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
              }}
            >
              <Sun size={14} color="#FDBA74" /> {route.name} · {route.weather}
            </span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25 }}
            style={{ fontFamily: 'var(--f-syne)', fontSize: 'clamp(3rem, 7.2vw, 6.4rem)', lineHeight: 0.94, fontWeight: 800 }}
          >
            Horizons Without
            <br />
            <span style={{ color: '#FDBA74' }}>Ordinary Routes.</span>
          </motion.h1>

          {/* Interactive Live Boarding-Pass Search Bar */}
          <div className="s07-search-bar">
            <label className="mxd-field" style={{ marginBottom: 0 }}>
              <span>Departure Hub</span>
              <select className="mxd-select mxd-select--light" value={hub} onChange={(e) => setHub(e.target.value)}>
                <option>Bengaluru (BLR)</option>
                <option>Mumbai (BOM)</option>
                <option>New Delhi (DEL)</option>
              </select>
            </label>

            <label className="mxd-field" style={{ marginBottom: 0 }}>
              <span>Destination</span>
              <select
                className="mxd-select mxd-select--light"
                value={route.id}
                onChange={(e) => {
                  const found = ROUTES.find((r) => r.id === e.target.value)
                  if (found) setRoute(found)
                }}
              >
                {ROUTES.map((r) => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
            </label>

            <label className="mxd-field" style={{ marginBottom: 0 }}>
              <span>Cabin Class</span>
              <select
                className="mxd-select mxd-select--light"
                value={cabin.id}
                onChange={(e) => {
                  const found = CABINS.find((c) => c.id === e.target.value)
                  if (found) setCabin(found)
                }}
              >
                {CABINS.map((c) => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>
            </label>

            <label className="mxd-field" style={{ marginBottom: 0 }}>
              <span>Travellers ({travellers})</span>
              <select className="mxd-select mxd-select--light" value={travellers} onChange={(e) => setTravellers(Number(e.target.value))}>
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>{n} Traveller{n > 1 ? 's' : ''}</option>
                ))}
              </select>
            </label>

            <a href="#s07-routes" className="mxd-btn" style={{ background: '#F97316', color: '#FFFFFF', height: '46px' }}>
              {inr(tripTotal)} →
            </a>
          </div>
        </div>
      </header>

      {/* Moving Destination Ticker */}
      <div className="mxd-marquee" style={{ background: '#0C4A6E', color: '#E0F2FE' }}>
        <div className="mxd-marquee__track">
          <span>KYOTO AUTUMN · FROM ₹44,500</span>
          <span>✈</span>
          <span>AMALFI COAST · FROM ₹58,900</span>
          <span>✈</span>
          <span>LEH–LADAKH · FROM ₹14,900</span>
          <span>✈</span>
          <span>SWISS ALPS · FROM ₹62,400</span>
          <span>✈</span>
          <span>KYOTO AUTUMN · FROM ₹44,500</span>
          <span>✈</span>
          <span>AMALFI COAST · FROM ₹58,900</span>
        </div>
      </div>

      {/* Aerial Destination Film Slot */}
      <section className="mxd-sec" style={{ paddingBottom: 0 }}>
        <div className="mxd-wrap">
          <CinematicMediaStage
            videoSrc="/media/commercials/09-travel.mp4"
            expectedFile="09-travel.mp4"
            poster="/media/demos/travel-horizon.jpg"
            alt="Meridian Travel aerial destination film"
            badge="09-TRAVEL.MP4 · DESTINATION FILM SLOT"
            aspect="16/8.2"
            scrollScrub
          />
        </div>
      </section>

      {/* 60fps Spherical Fisheye World Destinations Lens */}
      <div id="s07-sphere">
        <FisheyeLensGrid
          title="Global Destinations Sphere"
          subtitle="Drag across the topographic globe lens. Click any destination to load live Indian fares & animated flight arcs."
          accent="#0C4A6E"
          bg="#F8FCFF"
          categories={['All', 'International', 'India']}
          items={[
            ...ROUTES.map((r) => ({
              id: r.id,
              title: r.name,
              category: r.id === 'ladakh' ? 'India' : 'International',
              image: r.image,
              priceLabel: `From ${inr(r.flight)}`,
              raw: r,
            })),
            { id: 'udaipur-extra', title: 'Udaipur Lakes, India', category: 'India', image: '/media/demos/luxury-resort.jpg', priceLabel: 'From ₹9,800', raw: ROUTES[2] },
            { id: 'alleppey-extra', title: 'Alleppey Backwaters', category: 'India', image: '/media/india-alleppey-sunset.webp', priceLabel: 'From ₹8,400', raw: ROUTES[2] },
          ]}
          onSelectItem={(item) => {
            if (item.raw) setRoute(item.raw)
            const el = document.getElementById('s07-routes')
            if (el) el.scrollIntoView({ behavior: 'smooth' })
          }}
        />
      </div>

      {/* Interactive Animated SVG Flight Route Radar + Live Fare Breakdown */}
      <section id="s07-routes" className="mxd-sec">
        <div className="mxd-wrap mxd-2col" style={{ alignItems: 'center' }}>
          <div>
            <span className="mxd-kicker" style={{ color: '#F97316' }}>LIVE CORRIDOR ESTIMATE</span>
            <h2 style={{ fontFamily: 'var(--f-syne)', fontSize: 'clamp(2rem, 4.2vw, 3.2rem)', marginTop: '0.4rem', color: '#0C4A6E' }}>
              {hub.split(' ')[0]} → {route.name}
            </h2>

            <div className="mxd-pills" style={{ marginTop: '1.2rem', marginBottom: '1.5rem' }}>
              {ROUTES.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  className="mxd-pill mxd-pill--light"
                  style={route.id === r.id ? { background: '#0C4A6E', color: '#FFFFFF', borderColor: '#0C4A6E' } : undefined}
                  onClick={() => setRoute(r)}
                >
                  {r.name}
                </button>
              ))}
            </div>

            <div className="mxd-card mxd-card--light">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="mxd-kicker" style={{ color: '#F97316' }}>{route.code} · {cabin.label}</span>
                <span style={{ fontSize: '0.78rem', opacity: 0.7 }}>{route.duration}</span>
              </div>
              <p style={{ opacity: 0.78, marginTop: '0.65rem', lineHeight: 1.6, fontSize: '0.92rem' }}>{route.tip}</p>

              <div style={{ display: 'grid', gap: '0.65rem', marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid rgba(12,74,110,0.12)', fontSize: '0.92rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ opacity: 0.72 }}>Return Flights ({travellers} × {cabin.label})</span>
                  <strong style={{ color: '#0C4A6E' }}>{inr(flightCost)}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ opacity: 0.72 }}>{route.hotel} ({nights} nights)</span>
                  <strong>{inr(stayCost)}</strong>
                </div>
                <label className="mxd-field" style={{ marginTop: '0.4rem', marginBottom: 0 }}>
                  <span>Trip Length: {nights} Nights</span>
                  <input type="range" min="2" max="10" value={nights} onChange={(e) => setNights(Number(e.target.value))} style={{ accentColor: '#F97316' }} />
                </label>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.65rem', borderTop: '1px solid rgba(12,74,110,0.12)', fontSize: '1.25rem' }}>
                  <span>Total Estimate</span>
                  <strong style={{ color: '#F97316' }}>{inr(tripTotal)}</strong>
                </div>
              </div>
            </div>
          </div>

          <div className="mxd-card" style={{ padding: '1.5rem', background: '#0C4A6E', color: '#FFFFFF' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', fontSize: '0.74rem', opacity: 0.8 }}>
              <span><Compass size={13} style={{ display: 'inline', marginRight: 6 }} /> LIVE CORRIDOR RADAR</span>
              <span style={{ color: '#FDBA74' }}>{route.code}</span>
            </div>
            <svg className="site07__route-svg" viewBox="0 0 100 72" style={{ width: '100%', borderRadius: '14px', background: 'radial-gradient(circle at 50% 45%, #0F3958, #061D30)' }}>
              {[18, 36, 54].map((y) => (
                <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="rgba(255,255,255,0.1)" strokeWidth="0.3" />
              ))}
              {[20, 40, 60, 80].map((x) => (
                <line key={x} x1={x} y1="0" x2={x} y2="72" stroke="rgba(255,255,255,0.1)" strokeWidth="0.3" />
              ))}
              {ROUTES.map((r) => {
                const active = r.id === route.id
                return (
                  <g key={r.id} onClick={() => setRoute(r)} style={{ cursor: 'pointer' }}>
                    <path d={r.arc} fill="none" stroke={active ? '#FDBA74' : 'rgba(255,255,255,0.22)'} strokeWidth={active ? '0.95' : '0.45'} className={active ? 'arc-live' : ''} />
                    <circle cx={r.x} cy={r.y} r={active ? '2.3' : '1.3'} fill={active ? '#F97316' : '#94A3B8'} />
                    <text x={r.x} y={r.y - 3.5} textAnchor="middle" fill={active ? '#FFFFFF' : 'rgba(255,255,255,0.58)'} fontSize="2.8" fontWeight="700">
                      {r.name.split(',')[0]}
                    </text>
                  </g>
                )
              })}
              <circle cx="54" cy="58" r="2.2" fill="#38BDF8" />
              <text x="54" y="64" textAnchor="middle" fill="#38BDF8" fontSize="2.8" fontWeight="800">INDIA HUB</text>
            </svg>
          </div>
        </div>
      </section>

      {/* Deep Section: Curated Stays, Best Season & Visa Readiness */}
      <section id="s07-stays" className="mxd-sec" style={{ background: '#FFFFFF' }}>
        <div className="mxd-wrap">
          <span className="mxd-kicker" style={{ color: '#F97316' }}>TRAVEL INTELLIGENCE</span>
          <h2 style={{ fontFamily: 'var(--f-syne)', fontSize: 'clamp(2rem, 4.2vw, 3.2rem)', marginTop: '0.35rem', marginBottom: '2rem', color: '#0C4A6E' }}>
            {route.name} — Stay &amp; Readiness Guide
          </h2>
          <div className="mxd-3col">
            <div className="mxd-card mxd-card--light" style={{ background: '#F0F9FF' }}>
              <span className="mxd-kicker" style={{ color: '#0C4A6E' }}>HAND-PICKED STAY</span>
              <h3 style={{ marginTop: '0.5rem', fontSize: '1.25rem' }}>{route.hotel}</h3>
              <p style={{ marginTop: '0.4rem', opacity: 0.76, fontSize: '0.9rem' }}>Private airport transfers, daily breakfast &amp; late checkout guaranteed.</p>
              <strong style={{ display: 'block', marginTop: '1rem', color: '#F97316', fontSize: '1.2rem' }}>{inr(route.hotelNight)} / night</strong>
            </div>
            <div className="mxd-card mxd-card--light" style={{ background: '#FFF7ED' }}>
              <span className="mxd-kicker" style={{ color: '#C2410C' }}>CLIMATE &amp; SEASON</span>
              <h3 style={{ marginTop: '0.5rem', fontSize: '1.25rem' }}>{route.weather}</h3>
              <p style={{ marginTop: '0.4rem', opacity: 0.76, fontSize: '0.9rem' }}>Ideal travel window: <strong>{route.season}</strong></p>
            </div>
            <div className="mxd-card mxd-card--light" style={{ background: '#F0FDF4' }}>
              <span className="mxd-kicker" style={{ color: '#15803D' }}>VISA &amp; PERMITS</span>
              <h3 style={{ marginTop: '0.5rem', fontSize: '1.25rem' }}>{route.visa}</h3>
              <p style={{ marginTop: '0.4rem', opacity: 0.76, fontSize: '0.9rem' }}>Dedicated Indian passport documentation desk handles all filings.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Day-by-Day Itinerary Builder */}
      <section id="s07-planner" className="mxd-sec" style={{ background: '#E0F2FE' }}>
        <div className="mxd-wrap mxd-2col">
          <div>
            <span className="mxd-kicker" style={{ color: '#F97316' }}>CUSTOM TRIP PLANNER</span>
            <h2 style={{ fontFamily: 'var(--f-syne)', fontSize: 'clamp(2rem, 4.2vw, 3.2rem)', marginTop: '0.35rem', color: '#0C4A6E' }}>
              {route.name} Itinerary
            </h2>
            <p style={{ opacity: 0.78, marginTop: '0.65rem', lineHeight: 1.65 }}>
              Add daily rituals or dining reservations, then lock your demo concierge quote in INR.
            </p>
            <form onSubmit={addStop} style={{ display: 'flex', gap: '0.65rem', marginTop: '1.35rem' }}>
              <input className="mxd-input mxd-input--light" placeholder="e.g. Private tea ceremony or mountain rail..." value={newStop} onChange={(e) => setNewStop(e.target.value)} />
              <button type="submit" className="mxd-btn" style={{ background: '#F97316', color: '#FFFFFF', flexShrink: 0 }}>
                <Plus size={15} /> Add Day
              </button>
            </form>
            <button type="button" className="mxd-btn" style={{ marginTop: '1rem', background: '#0C4A6E', color: '#FFFFFF' }} onClick={() => setQuoteSent(true)}>
              Save &amp; Request Concierge Quote ({inr(tripTotal)})
            </button>
            {quoteSent && (
              <div className="mxd-toast">
                <CheckCircle2 size={18} color="#15803D" />
                <span>Demo itinerary saved for {route.name} ({nights} nights · {travellers} travellers · {inr(tripTotal)}).</span>
              </div>
            )}
          </div>

          <div style={{ display: 'grid', gap: '0.75rem' }}>
            {itinerary.map((step, i) => (
              <div key={`${step}-${i}`} className="mxd-card mxd-card--light" style={{ padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontSize: '0.94rem' }}>{step}</span>
                <button type="button" onClick={() => setItinerary((prev) => prev.filter((_, idx) => idx !== i))} aria-label="Remove day" style={{ width: 32, height: 32, borderRadius: '999px', border: '1px solid rgba(12,74,110,0.22)', background: 'transparent', color: '#0C4A6E', display: 'grid', placeItems: 'center', cursor: 'pointer' }}>
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DemoStudioCredit brandName="Meridian Travel" onNavigatePath={onNavigatePath} light />
    </div>
  )
}
