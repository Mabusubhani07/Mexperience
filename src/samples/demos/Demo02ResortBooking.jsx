import { useEffect, useState } from 'react'
import { Calendar, CheckCircle2, Sparkles, Waves } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'

const SUITES = [
  {
    id: 'lake-villa',
    name: 'Lakefront Reflection Villa',
    size: '145 m² · Private Plunge Pool',
    rate: 28500,
    image: '/media/india-udaipur-pichola.webp',
    desc: 'Cantilevered marble deck over still twilight water with carved stone jharokhas and butler service.',
  },
  {
    id: 'mist-pavilion',
    name: 'Highland Mist Pavilion',
    size: '180 m² · Heated Infinity Deck',
    rate: 34000,
    image: '/media/india-kerala-mist.webp',
    desc: 'Elevated sanctuary opening directly onto panoramic valley clouds and cedar fragrance.',
  },
  {
    id: 'lagoon-suite',
    name: 'Backwater Sanctuary Suite',
    size: '120 m² · Private Jetty',
    rate: 24000,
    image: '/media/india-alleppey-sunset.webp',
    desc: 'Handcrafted teak interiors overlooking golden sunset ripples and quiet palm silhouettes.',
  },
]

export default function Demo02ResortBooking({ onNavigatePath }) {
  const [curtainsOpen, setCurtainsOpen] = useState(false)
  const [suite, setSuite] = useState(SUITES[0])
  const [checkIn, setCheckIn] = useState('2026-12-20')
  const [nights, setNights] = useState(3)
  const [guests, setGuests] = useState(2)
  const [confirmed, setConfirmed] = useState(false)

  useEffect(() => {
    const t = window.setTimeout(() => setCurtainsOpen(true), 420)
    return () => window.clearTimeout(t)
  }, [])

  const totalTariff = suite.rate * nights

  return (
    <div className="mxdemo mxdemo-02">
      <DemoBackPill onNavigatePath={onNavigatePath} light />

      {/* Silk Resort Curtains Opening */}
      <div className={`mxdemo-02__curtains ${curtainsOpen ? 'is-open' : ''}`} aria-hidden="true">
        <div className="mxdemo-02__silk mxdemo-02__silk--l" />
        <div className="mxdemo-02__silk mxdemo-02__silk--r" />
      </div>

      <nav className="mxdemo-nav is-light">
        <div className="mxdemo-logo">
          <Sparkles size={17} color="#C9965B" />
          <span>AARANYA PALACE</span>
        </div>
        <div className="mxdemo-nav__links">
          <a href="#d02-suites">Residences</a>
          <a href="#d02-reserve">Reserve Stay</a>
        </div>
      </nav>

      {/* Aerial Twilight Resort Hero */}
      <section className="mxdemo-02__hero">
        <img src="/media/india-udaipur-pichola.webp" alt="Aaranya Palace lakefront view" />
        <div className="mxdemo-02__veil" />
        <div className="mxs-container mxdemo-02__hero-inner">
          <span>UDAIPUR · LAKEFRONT HERITAGE SANCTUARY</span>
          <h1>
            Still Waters,
            <br />
            <em>Timeless Rest.</em>
          </h1>
          <p>
            Private sandstone villas, temperature-controlled infinity pools, and serene lakefront
            twilight curated for unhurried escapes.
          </p>
          <a href="#d02-reserve" className="mxdemo-btn" style={{ background: '#C9965B', color: '#1b2a2c' }}>
            <Calendar size={15} />
            <span>Reserve Your Villa</span>
          </a>
        </div>
      </section>

      {/* Suite Explorer + Pool Architecture */}
      <section id="d02-suites" className="mxdemo-sec">
        <div className="mxs-container">
          <div className="mxdemo-head-row">
            <div>
              <span className="mxdemo-kicker" style={{ color: '#C9965B' }}>
                PRIVATE VILLAS &amp; INFINITY POOLS
              </span>
              <h2>Explore Our Sanctuaries</h2>
            </div>
            <span className="mxdemo-pill" style={{ borderColor: '#C9965B', color: '#1b2a2c' }}>
              <Waves size={14} style={{ display: 'inline', marginRight: 6 }} />
              Heated Infinity Pool Included
            </span>
          </div>

          <div className="mxdemo-grid-3">
            {SUITES.map((s) => (
              <article
                key={s.id}
                className={`mxdemo-card is-light ${suite.id === s.id ? 'is-selected' : ''}`}
                onClick={() => {
                  setSuite(s)
                  setConfirmed(false)
                }}
              >
                <div className="mxdemo-card__img">
                  <img src={s.image} alt={s.name} loading="lazy" />
                </div>
                <div className="mxdemo-card__body">
                  <small>{s.size}</small>
                  <h3>{s.name}</h3>
                  <p>{s.desc}</p>
                  <strong>₹{s.rate.toLocaleString('en-IN')} / night</strong>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Booking Calendar & Tariff */}
      <section id="d02-reserve" className="mxdemo-sec mxdemo-sec--warm">
        <div className="mxs-container mxdemo-2col">
          <div>
            <span className="mxdemo-kicker" style={{ color: '#C9965B' }}>
              DIRECT RESERVATION DESK
            </span>
            <h2>{suite.name}</h2>
            <p style={{ opacity: 0.78, marginTop: '0.6rem' }}>{suite.desc}</p>
            <div className="mxdemo-feature-img" style={{ marginTop: '1.25rem' }}>
              <img src={suite.image} alt={suite.name} />
            </div>
          </div>

          <form
            className="mxdemo-panel is-light"
            onSubmit={(e) => {
              e.preventDefault()
              setConfirmed(true)
            }}
          >
            <h3>Plan Your Stay</h3>
            <label className="mxdemo-field">
              <span>Check-In Date</span>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => {
                  setCheckIn(e.target.value)
                  setConfirmed(false)
                }}
                className="mxdemo-input is-light"
              />
            </label>
            <div className="mxdemo-2col-tight">
              <label className="mxdemo-field">
                <span>Nights ({nights})</span>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={nights}
                  onChange={(e) => {
                    setNights(Number(e.target.value))
                    setConfirmed(false)
                  }}
                />
              </label>
              <label className="mxdemo-field">
                <span>Guests</span>
                <select
                  className="mxdemo-input is-light"
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                >
                  {[1, 2, 3, 4].map((g) => (
                    <option key={g} value={g}>
                      {g} Guest{g > 1 ? 's' : ''}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mxdemo-summary-line">
              <span>Estimated Stay ({nights} nights)</span>
              <strong style={{ fontSize: '1.35rem', color: '#1F3A3D' }}>
                ₹{totalTariff.toLocaleString('en-IN')}
              </strong>
            </div>

            <button
              type="submit"
              className="mxdemo-btn"
              style={{ width: '100%', background: '#1F3A3D', color: '#F7F2EA', justifyContent: 'center' }}
            >
              Confirm Demo Reservation
            </button>

            {confirmed ? (
              <div className="mxdemo-toast is-light">
                <CheckCircle2 size={16} />
                <span>
                  Reservation preview locked for {guests} guest(s) starting {checkIn} at {suite.name}.
                </span>
              </div>
            ) : null}
          </form>
        </div>
      </section>

      <DemoStudioCredit brandName="Aaranya Palace" onNavigatePath={onNavigatePath} light />
    </div>
  )
}
