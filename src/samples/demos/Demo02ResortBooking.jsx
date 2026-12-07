import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, CheckCircle2, Compass, Sparkles, Users, Waves } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import { CircularStamp, InteractiveHotspotStage, ScrollDrawPath } from './MotionPrimitives'

const SUITES = [
  {
    id: 'lake-pavilion',
    name: 'Lakefront Mirror Pavilion',
    size: '145 m² · Private Plunge Pool',
    rate: 680,
    image: '/media/india-udaipur-pichola.webp',
    desc: 'Cantilevered limestone terrace floating over calm morning water with teak louvers and private butler service.',
    items: [
      { id: 'lp-1', brand: 'SUITE SIGNATURE', name: 'Heated Infinity Plunge Pool', price: 180, priceLabel: '+$180 / stay', x: 34, y: 66 },
      { id: 'lp-2', brand: 'TERRACE', name: 'Private Sunset Shikara Transfer', price: 140, priceLabel: '+$140 / stay', x: 65, y: 42 },
      { id: 'lp-3', brand: 'DINING', name: 'Candlelit Floating Breakfast', price: 95, priceLabel: '+$95 / stay', x: 48, y: 30 },
    ],
  },
  {
    id: 'courtyard-villa',
    name: 'Sandstone Courtyard Villa',
    size: '210 m² · Walled Lotus Garden',
    rate: 920,
    image: '/media/india-alleppey-sunset.webp',
    desc: 'Hand-carved arches framing a private courtyard pool, marble soaking tub, and twilight firepit lounge.',
    items: [
      { id: 'cv-1', brand: 'SANCTUARY', name: 'Private Courtyard Lotus Pool', price: 210, priceLabel: '+$210 / stay', x: 52, y: 64 },
      { id: 'cv-2', brand: 'WELLNESS', name: 'In-Villa Ayurvedic Steam Ritual', price: 165, priceLabel: '+$165 / stay', x: 28, y: 44 },
      { id: 'cv-3', brand: 'CONCIERGE', name: 'Dedicated Royal Butler Suite', price: 120, priceLabel: '+$120 / stay', x: 70, y: 36 },
    ],
  },
  {
    id: 'mist-ridge',
    name: 'Misty Canopy Pool Residence',
    size: '260 m² · Panoramic Ridge View',
    rate: 1240,
    image: '/media/india-kerala-mist.webp',
    desc: 'Elevated sanctuary among tropical palms with an infinity reflection pool and private Ayurvedic spa room.',
    items: [
      { id: 'mr-1', brand: 'ELEVATION', name: 'Canopy Glass Observation Deck', price: 240, priceLabel: '+$240 / stay', x: 44, y: 38 },
      { id: 'mr-2', brand: 'THERAPY', name: 'Twilight Herbal Bath Setup', price: 130, priceLabel: '+$130 / stay', x: 64, y: 62 },
      { id: 'mr-3', brand: 'CELLAR', name: 'Curated Estate Tea & Wine Flight', price: 110, priceLabel: '+$110 / stay', x: 30, y: 58 },
    ],
  },
]

const RITUAL_STEPS = [
  {
    num: '01',
    title: 'Lake Arrival',
    desc: 'A silent timber boat glides across Lake Pichola directly to your private limestone pier as dusk lanterns ignite.',
  },
  {
    num: '02',
    title: 'Stone & Water Ritual',
    desc: 'Unwind in subterranean marble thermal baths infused with vetiver, wild sandalwood, and warm rain showers.',
  },
  {
    num: '03',
    title: 'Courtyard Gastronomy',
    desc: 'Seven heirloom courses cooked over slow charcoal beneath a carved sandstone pavilion lit solely by beeswax.',
  },
]

export default function Demo02ResortBooking({ onNavigatePath }) {
  const [curtainsOpen, setCurtainsOpen] = useState(false)
  const [selectedSuite, setSelectedSuite] = useState(SUITES[0])
  const [checkIn, setCheckIn] = useState('2026-11-14')
  const [nights, setNights] = useState(3)
  const [guests, setGuests] = useState(2)
  const [guestName, setGuestName] = useState('')
  const [selectedAddons, setSelectedAddons] = useState([])
  const [confirmed, setConfirmed] = useState(null)

  useEffect(() => {
    const t = setTimeout(() => setCurtainsOpen(true), 240)
    return () => clearTimeout(t)
  }, [])

  const toggleAddon = (item) => {
    setSelectedAddons((prev) =>
      prev.some((a) => a.id === item.id) ? prev.filter((a) => a.id !== item.id) : [...prev, item]
    )
  }

  const addFullSuitePackage = (suite) => {
    setSelectedSuite(suite)
    setSelectedAddons(suite.items)
    const el = document.getElementById('aaranya-reserve')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const addonTotal = selectedAddons.reduce((s, a) => s + a.price, 0)
  const grandTotal = selectedSuite.rate * nights + addonTotal

  const handleReserve = (e) => {
    e.preventDefault()
    setConfirmed({
      suite: selectedSuite.name,
      checkIn,
      nights,
      guests,
      guestName: guestName.trim() || 'Honored Guest',
      total: grandTotal,
      addons: selectedAddons.length,
    })
  }

  return (
    <div className="mxdemo mxdemo-02">
      <DemoBackPill onNavigatePath={onNavigatePath} light />

      <nav className="mxdemo-nav mxdemo-nav--light">
        <div className="mxdemo-nav__brand">
          <Compass size={18} color="#C9965B" />
          <span>AARANYA PALACE</span>
        </div>
        <div className="mxdemo-nav__links">
          <a href="#aaranya-inspect">Inspect Suites</a>
          <a href="#aaranya-ritual">The Stay</a>
          <a href="#aaranya-reserve">Reservations</a>
        </div>
        <a href="#aaranya-reserve" className="mxdemo-btn mxdemo-btn--gold">
          Reserve Suite
        </a>
      </nav>

      {/* Silk Curtain Opening into Lakefront Resort */}
      <header className="mxdemo-02__hero">
        <img
          src="/media/india-udaipur-pichola.webp"
          alt="Aaranya Palace lakefront view"
          className="mxdemo-02__hero-img"
        />
        <div className="mxdemo-02__hero-scrim" />

        <motion.div
          className="mxdemo-02__curtain mxdemo-02__curtain--left"
          initial={{ x: 0 }}
          animate={{ x: curtainsOpen ? '-100%' : 0 }}
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.div
          className="mxdemo-02__curtain mxdemo-02__curtain--right"
          initial={{ x: 0 }}
          animate={{ x: curtainsOpen ? '100%' : 0 }}
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
        />

        <div className="mxdemo-container mxdemo-02__hero-copy">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '2rem' }}>
            <div>
              <span className="mxdemo-eyebrow" style={{ color: '#F6DDB3' }}>
                <Sparkles size={13} /> UDAIPUR · PRIVATE LAKEFRONT SANCTUARY
              </span>
              <h1>
                Where Still Water
                <br />
                Meets Quiet Luxury.
              </h1>
              <p>
                Thirty-two heritage pavilions, heated limestone infinity pools, and candlelit courtyards
                crafted for unhurried rest.
              </p>
              <div className="mxdemo-hero-actions">
                <a href="#aaranya-inspect" className="mxdemo-btn mxdemo-btn--gold">
                  Inspect Suites
                </a>
                <a href="#aaranya-reserve" className="mxdemo-btn mxdemo-btn--ghost-light">
                  Check Availability
                </a>
              </div>
            </div>
            <CircularStamp
              text="AARANYA PALACE • UDAIPUR • LAKEFRONT SANCTUARY • "
              color="#F6DDB3"
              size={112}
            />
          </div>
        </div>
      </header>

      {/* Interactive Depth-of-Field Suite Explorer with Hotspot Pins */}
      <div id="aaranya-inspect">
        <InteractiveHotspotStage
          title="Explore the Suites."
          subtitle="Select a residence, then click to inspect private amenities and tailor your stay."
          looks={SUITES}
          accent="#1F3A3D"
          theme="light"
          addedIds={selectedAddons.map((a) => a.id)}
          onAddItem={toggleAddon}
          onAddFullLook={addFullSuitePackage}
        />
      </div>

      {/* Scroll-Drawn Journey Ribbon */}
      <div id="aaranya-ritual">
        <ScrollDrawPath
          eyebrow="ARRIVAL TO TWILIGHT"
          heading="A Quiet Choreography of Rest"
          strokeColor="#C9965B"
          nodeBg="#1F3A3D"
          nodeText="#F7F2EA"
          theme="light"
          steps={RITUAL_STEPS}
        />
      </div>

      {/* Interactive Reservation Desk */}
      <section id="aaranya-reserve" className="mxdemo-section mxdemo-02__tint">
        <div className="mxdemo-container mxdemo-2col">
          <div>
            <span className="mxdemo-eyebrow" style={{ color: '#8C6239' }}>
              <Waves size={14} /> PRIVATE CONCIERGE DESK
            </span>
            <h2>Reserve Your Sanctuary</h2>
            <p className="mxdemo-muted" style={{ marginTop: '0.85rem', maxWidth: '46ch' }}>
              Every reservation includes private lake transfer, morning courtyard breakfast, and
              tailored wellness rituals.
            </p>
            <div className="mxdemo-02__highlights">
              <div><strong>32</strong><span>Private Pavilions</span></div>
              <div><strong>42m</strong><span>Heated Infinity Pool</span></div>
              <div><strong>24/7</strong><span>Dedicated Butler</span></div>
            </div>
            {selectedAddons.length > 0 && (
              <div className="mxdemo-card mxdemo-card--light" style={{ marginTop: '1.5rem' }}>
                <span className="mxdemo-eyebrow" style={{ color: '#8C6239' }}>
                  SELECTED STAY ENHANCEMENTS ({selectedAddons.length})
                </span>
                <ul style={{ marginTop: '0.6rem', paddingLeft: '1.1rem', lineHeight: 1.7 }}>
                  {selectedAddons.map((a) => (
                    <li key={a.id}>{a.name} — ${a.price}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <form className="mxdemo-card mxdemo-card--light" onSubmit={handleReserve}>
            <h3>Interactive Booking Calendar</h3>
            <label className="mxdemo-field">
              <span>Selected Residence</span>
              <select
                value={selectedSuite.id}
                onChange={(e) => {
                  const found = SUITES.find((s) => s.id === e.target.value)
                  if (found) setSelectedSuite(found)
                }}
              >
                {SUITES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} — ${s.rate}/night
                  </option>
                ))}
              </select>
            </label>

            <div className="mxdemo-2col-tight">
              <label className="mxdemo-field">
                <span><Calendar size={13} /> Check-in Date</span>
                <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
              </label>
              <label className="mxdemo-field">
                <span>Nights ({nights})</span>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={nights}
                  onChange={(e) => setNights(Number(e.target.value))}
                />
              </label>
            </div>

            <div className="mxdemo-2col-tight">
              <label className="mxdemo-field">
                <span><Users size={13} /> Guests</span>
                <select value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </label>
              <label className="mxdemo-field">
                <span>Primary Guest Name</span>
                <input
                  type="text"
                  placeholder="Your full name"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                />
              </label>
            </div>

            <div className="mxdemo-02__summary">
              <span>{nights} nights + {selectedAddons.length} enhancements</span>
              <strong>${grandTotal.toLocaleString()}</strong>
            </div>

            <button type="submit" className="mxdemo-btn mxdemo-btn--gold mxdemo-btn--full">
              Request Reservation (Demo)
            </button>

            {confirmed && (
              <div className="mxdemo-success mxdemo-success--light">
                <CheckCircle2 size={18} />
                <div>
                  <strong>Demo Reservation Logged for {confirmed.guestName}</strong>
                  <p>
                    {confirmed.suite} · {confirmed.checkIn} ({confirmed.nights} nights, {confirmed.guests}{' '}
                    guests) · ${confirmed.total.toLocaleString()}
                  </p>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>

      <DemoStudioCredit onNavigatePath={onNavigatePath} light />
    </div>
  )
}
