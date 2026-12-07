import { useState } from 'react'
import { motion } from 'framer-motion'
import { Compass, Globe, Plane, Plus, Trash2 } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import FisheyeLensGrid from './FisheyeLensGrid'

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
    tip: 'Glacier Express panoramic rail journeys through emerald valley peaks.',
    image: '/media/india-kerala-mist.webp',
    arc: 'M 54 58 Q 38 24 26 32',
    x: 26,
    y: 32,
  },
]

export default function Demo07Travel({ onNavigatePath }) {
  const [route, setRoute] = useState(ROUTES[0])
  const [nights, setNights] = useState(4)
  const [itinerary, setItinerary] = useState([
    'Day 01 — Arrive & sunset coastal promenade',
    'Day 02 — Guided architectural & culinary walk',
    'Day 03 — Private boat charter & golden hour overlook',
  ])
  const [newStop, setNewStop] = useState('')

  const tripTotal = route.flight + route.hotelNight * nights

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
          <a href="#s07-routes">Flight Map</a>
          <a href="#s07-planner">Itinerary Builder</a>
        </div>
        <a href="#s07-planner" className="mxd-btn" style={{ background: '#F97316', color: '#FFFFFF' }}>
          Plan Journey
        </a>
      </nav>

      {/* Panoramic Aerial Coastal Hero */}
      <header style={{ position: 'relative', minHeight: '86vh', display: 'flex', alignItems: 'flex-end', padding: '7.5rem 0 4rem', overflow: 'hidden', color: '#FFFFFF' }}>
        <img
          src="/media/demos/travel-horizon.jpg"
          alt="Meridian Travel aerial coastal horizon"
          className="site01__hero-photo"
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(12,74,110,0.22) 0%, rgba(12,74,110,0.58) 65%, rgba(12,74,110,0.88) 100%)',
          }}
        />
        <div className="mxd-wrap" style={{ position: 'relative', zIndex: 3 }}>
          <span className="mxd-kicker" style={{ color: '#FDBA74' }}>
            <Plane size={13} /> DEPARTING BENGALURU · MUMBAI · DELHI
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            style={{ fontFamily: 'var(--f-syne)', fontSize: 'clamp(3rem, 7vw, 6.2rem)', lineHeight: 0.96, fontWeight: 800, marginTop: '0.6rem' }}
          >
            Horizons Without
            <br />
            <span style={{ color: '#FDBA74' }}>Ordinary Routes.</span>
          </motion.h1>
          <p style={{ marginTop: '1.1rem', maxWidth: '48ch', opacity: 0.92, lineHeight: 1.7 }}>
            Explore direct international &amp; Himalayan routes on our interactive flight map,
            compare boutique stays in INR, and craft your custom day-by-day itinerary.
          </p>
        </div>
      </header>

      {/* Reference Video 4: Spherical Fisheye World Destinations Lens */}
      <FisheyeLensGrid
        title="Global Destinations Sphere"
        subtitle="Drag across the topographic globe lens. Click any destination to load live Indian fares & flight arcs below."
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

      {/* Interactive Animated SVG Flight Route Map on Bright Mediterranean Azure */}
      <section id="s07-routes" className="mxd-sec">
        <div className="mxd-wrap mxd-2col" style={{ alignItems: 'center' }}>
          <div>
            <span className="mxd-kicker" style={{ color: '#F97316' }}>LIVE ROUTE NAVIGATOR</span>
            <h2 style={{ fontFamily: 'var(--f-syne)', fontSize: 'clamp(2rem, 4.2vw, 3.2rem)', marginTop: '0.4rem', color: '#0C4A6E' }}>
              Select Your Destination
            </h2>

            <div className="mxd-pills" style={{ marginTop: '1.35rem', marginBottom: '1.5rem' }}>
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
                <span className="mxd-kicker" style={{ color: '#F97316' }}>{route.code}</span>
                <span style={{ fontSize: '0.78rem', opacity: 0.7 }}>{route.duration}</span>
              </div>
              <h3 style={{ fontFamily: 'var(--f-syne)', fontSize: '1.65rem', marginTop: '0.45rem', color: '#0C4A6E' }}>{route.name}</h3>
              <p style={{ opacity: 0.78, marginTop: '0.45rem', lineHeight: 1.6, fontSize: '0.92rem' }}>{route.tip}</p>

              <div style={{ display: 'grid', gap: '0.6rem', marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid rgba(12,74,110,0.12)', fontSize: '0.92rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ opacity: 0.72 }}>Return Economy / Premium Fare</span>
                  <strong style={{ color: '#0C4A6E' }}>{inr(route.flight)}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ opacity: 0.72 }}>{route.hotel} ({nights} nights)</span>
                  <strong>{inr(route.hotelNight * nights)}</strong>
                </div>
                <label className="mxd-field" style={{ marginTop: '0.5rem', marginBottom: 0 }}>
                  <span>Trip Length: {nights} Nights</span>
                  <input type="range" min="2" max="10" value={nights} onChange={(e) => setNights(Number(e.target.value))} style={{ accentColor: '#F97316' }} />
                </label>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.65rem', borderTop: '1px solid rgba(12,74,110,0.12)', fontSize: '1.2rem' }}>
                  <span>Estimated Total</span>
                  <strong style={{ color: '#F97316' }}>{inr(tripTotal)}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Crisp Animated SVG World Flight Radar */}
          <div className="mxd-card" style={{ padding: '1.5rem', background: '#0C4A6E', color: '#FFFFFF' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', fontSize: '0.74rem', opacity: 0.7 }}>
              <span><Compass size={13} style={{ display: 'inline', marginRight: 6 }} /> LIVE CORRIDOR RADAR</span>
              <span style={{ color: '#4ADEDE' }}>{route.code}</span>
            </div>
            <svg className="site07__route-svg" viewBox="0 0 100 72" style={{ width: '100%', borderRadius: '14px', background: 'radial-gradient(circle at 50% 45%, #0F2B46, #06121F)' }}>
              {/* Latitude/longitude grid */}
              {[18, 36, 54].map((y) => (
                <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="rgba(74,222,222,0.1)" strokeWidth="0.3" />
              ))}
              {[20, 40, 60, 80].map((x) => (
                <line key={x} x1={x} y1="0" x2={x} y2="72" stroke="rgba(74,222,222,0.1)" strokeWidth="0.3" />
              ))}

              {/* All flight arcs */}
              {ROUTES.map((r) => {
                const active = r.id === route.id
                return (
                  <g key={r.id} onClick={() => setRoute(r)} style={{ cursor: 'pointer' }}>
                    <path
                      d={r.arc}
                      fill="none"
                      stroke={active ? '#4ADEDE' : 'rgba(255,255,255,0.22)'}
                      strokeWidth={active ? '0.9' : '0.45'}
                      className={active ? 'arc-live' : ''}
                    />
                    <circle cx={r.x} cy={r.y} r={active ? '2.2' : '1.3'} fill={active ? '#4ADEDE' : '#94A3B8'} />
                    <text x={r.x} y={r.y - 3.5} textAnchor="middle" fill={active ? '#FFFFFF' : 'rgba(255,255,255,0.55)'} fontSize="2.8" fontWeight="700">
                      {r.name.split(',')[0]}
                    </text>
                  </g>
                )
              })}

              {/* India Departure Hub */}
              <circle cx="54" cy="58" r="2.2" fill="#FACC15" />
              <text x="54" y="64" textAnchor="middle" fill="#FACC15" fontSize="2.8" fontWeight="800">
                INDIA HUB
              </text>
            </svg>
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
              Add or remove daily experiences to tailor your journey before requesting a travel concierge quote.
            </p>
            <form onSubmit={addStop} style={{ display: 'flex', gap: '0.65rem', marginTop: '1.35rem' }}>
              <input
                className="mxd-input mxd-input--light"
                placeholder="e.g. Private ramen masterclass..."
                value={newStop}
                onChange={(e) => setNewStop(e.target.value)}
              />
              <button type="submit" className="mxd-btn" style={{ background: '#F97316', color: '#FFFFFF', flexShrink: 0 }}>
                <Plus size={15} /> Add Day
              </button>
            </form>
          </div>

          <div style={{ display: 'grid', gap: '0.75rem' }}>
            {itinerary.map((step, i) => (
              <div
                key={`${step}-${i}`}
                className="mxd-card mxd-card--light"
                style={{ padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}
              >
                <span style={{ fontSize: '0.94rem' }}>{step}</span>
                <button
                  type="button"
                  onClick={() => setItinerary((prev) => prev.filter((_, idx) => idx !== i))}
                  aria-label="Remove day"
                  style={{ width: 32, height: 32, borderRadius: '999px', border: '1px solid rgba(12,74,110,0.22)', background: 'transparent', color: '#0C4A6E', display: 'grid', placeItems: 'center', cursor: 'pointer' }}
                >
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
