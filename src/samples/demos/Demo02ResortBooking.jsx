import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, CheckCircle2, Compass, Sparkles, Users, Waves } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import CinematicMediaStage from './CinematicMediaStage'

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`

const SUITES = [
  {
    id: 'lake-pavilion',
    name: 'Lakefront Mirror Pavilion',
    size: '145 sq.m · Private Heated Plunge Pool',
    rate: 34000,
    image: '/media/demos/luxury-resort.jpg',
    desc: 'Cantilevered Dholpur sandstone terrace floating directly over Lake Pichola with teak louvers and 24-hour butler service.',
    perks: ['Private sunset shikara arrival', 'Morning floating breakfast', 'Marble soaking tub'],
  },
  {
    id: 'courtyard-villa',
    name: 'Royal Courtyard Haveli Suite',
    size: '210 sq.m · Walled Lotus Garden',
    rate: 48500,
    image: '/media/india-udaipur-pichola.webp',
    desc: 'Hand-carved jharokha arches enclosing a tranquil private pool courtyard, starlight firepit, and dedicated heritage butler.',
    perks: ['Private heated courtyard pool', 'In-suite Ayurvedic steam ritual', 'Evening courtyard musician'],
  },
  {
    id: 'canopy-residence',
    name: 'Maharani Panoramic Pool Residence',
    size: '285 sq.m · Dual Terraces & Spa Room',
    rate: 74000,
    image: '/media/india-alleppey-sunset.webp',
    desc: 'Our flagship two-bedroom palace residence overlooking water and Aravalli hills with an infinity reflection pool and private cellar.',
    perks: ['Chauffeured luxury airport transfer', '7-course private lakeside dinner', 'Dedicated wellness therapist'],
  },
]

export default function Demo02ResortBooking({ onNavigatePath }) {
  const [curtainsOpen, setCurtainsOpen] = useState(false)
  const [selectedSuite, setSelectedSuite] = useState(SUITES[0])
  const [checkIn, setCheckIn] = useState('2026-11-14')
  const [nights, setNights] = useState(3)
  const [guests, setGuests] = useState(2)
  const [guestName, setGuestName] = useState('')
  const [confirmed, setConfirmed] = useState(null)

  useEffect(() => {
    const t = setTimeout(() => setCurtainsOpen(true), 260)
    return () => clearTimeout(t)
  }, [])

  const subtotal = selectedSuite.rate * nights
  const taxes = Math.round(subtotal * 0.18)
  const total = subtotal + taxes

  const handleReserve = (e) => {
    e.preventDefault()
    setConfirmed({
      suite: selectedSuite.name,
      checkIn,
      nights,
      guests,
      guestName: guestName.trim() || 'Honoured Guest',
      total,
    })
  }

  return (
    <div className="mxd site02">
      <DemoBackPill onNavigatePath={onNavigatePath} light />

      <nav className="mxd-nav mxd-nav--light" style={{ background: 'rgba(235,242,237,0.92)', color: '#0E3B3C' }}>
        <div className="mxd-nav__brand">
          <Compass size={18} color="#C46D3B" />
          <span>AARANYA PALACE · UDAIPUR</span>
        </div>
        <div className="mxd-nav__links">
          <a href="#s02-suites">Palace Suites</a>
          <a href="#s02-experiences">Wellness &amp; Dining</a>
          <a href="#s02-reserve">Reservations</a>
        </div>
        <a href="#s02-reserve" className="mxd-btn" style={{ background: '#0E3B3C', color: '#EBF2ED' }}>
          Reserve Stay
        </a>
      </nav>

      {/* Parting Silk Curtains Over Photorealistic Udaipur Palace Aerial */}
      <header className="site02__hero">
        <img
          src="/media/demos/luxury-resort.jpg"
          alt="Aaranya Palace Udaipur twilight infinity pool"
          className="site01__hero-photo"
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(16,28,30,0.28) 0%, rgba(16,28,30,0.68) 65%, rgba(16,28,30,0.92) 100%)',
          }}
        />

        <motion.div
          className="site02__curtain site02__curtain--left"
          initial={{ x: 0 }}
          animate={{ x: curtainsOpen ? '-100%' : 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.div
          className="site02__curtain site02__curtain--right"
          initial={{ x: 0 }}
          animate={{ x: curtainsOpen ? '100%' : 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />

        <div className="mxd-wrap" style={{ position: 'relative', zIndex: 3 }}>
          <span className="mxd-kicker" style={{ color: '#F5D6A3' }}>
            <Sparkles size={13} /> LAKE PICHOLA, UDAIPUR · HERITAGE SANCTUARY
          </span>
          <h1 className="site02__serif" style={{ fontSize: 'clamp(3.2rem, 7.6vw, 6.8rem)', marginTop: '0.6rem' }}>
            Where Still Water
            <br />
            <em>Meets Quiet Royalty.</em>
          </h1>
          <p style={{ marginTop: '1.15rem', maxWidth: '48ch', fontSize: '1.05rem', lineHeight: 1.7, opacity: 0.9 }}>
            Thirty-two hand-carved lakeside pavilions, heated limestone infinity pools, and candlelit
            courtyards crafted for unhurried rest. Stays from {inr(34000)}/night.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem', marginTop: '2rem' }}>
            <a href="#s02-suites" className="mxd-btn" style={{ background: '#C9965B', color: '#141D1E' }}>
              Explore Suites
            </a>
            <a href="#s02-reserve" className="mxd-btn" style={{ borderColor: 'rgba(255,255,255,0.45)', color: '#FFFFFF' }}>
              Check Availability
            </a>
          </div>
        </div>
      </header>

      {/* Aerial Drone Commercial Film Slot */}
      <section className="mxd-sec" style={{ paddingBottom: 0 }}>
        <div className="mxd-wrap">
          <CinematicMediaStage
            videoSrc="/media/commercials/04-resort.mp4"
            expectedFile="04-resort.mp4"
            poster="/media/demos/luxury-resort.jpg"
            alt="Aaranya Palace aerial drone approach"
            badge="04-RESORT.MP4 · DRONE FILM SLOT"
            aspect="16/8.2"
            scrollScrub
          />
        </div>
      </section>

      {/* Asymmetrical Editorial Suite Showcase */}
      <section id="s02-suites" className="mxd-sec">
        <div className="mxd-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2.5rem' }}>
            <div>
              <span className="mxd-kicker" style={{ color: '#A66D32' }}>PRIVATE PAVILIONS</span>
              <h2 className="site02__serif" style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)', marginTop: '0.35rem' }}>
                Select Your Sanctuary
              </h2>
            </div>
            <div className="mxd-pills">
              {SUITES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className="mxd-pill mxd-pill--light"
                  style={selectedSuite.id === s.id ? { background: '#1D393B', color: '#F6F1E8', borderColor: '#1D393B' } : undefined}
                  onClick={() => setSelectedSuite(s)}
                >
                  {s.name.split(' ')[0]} · {inr(s.rate)}
                </button>
              ))}
            </div>
          </div>

          <div className="mxd-2col" style={{ alignItems: 'center' }}>
            <motion.div
              key={selectedSuite.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55 }}
              style={{ borderRadius: '24px', overflow: 'hidden', aspectRatio: '16/11', boxShadow: '0 32px 70px -30px rgba(25,40,42,0.35)' }}
            >
              <img src={selectedSuite.image} alt={selectedSuite.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </motion.div>

            <div className="mxd-card mxd-card--light">
              <span className="mxd-kicker" style={{ color: '#A66D32' }}>{selectedSuite.size}</span>
              <h3 className="site02__serif" style={{ fontSize: 'clamp(2rem, 3.8vw, 3rem)', marginTop: '0.45rem' }}>
                {selectedSuite.name}
              </h3>
              <p style={{ marginTop: '0.9rem', lineHeight: 1.7, opacity: 0.78 }}>{selectedSuite.desc}</p>

              <ul style={{ marginTop: '1.25rem', paddingLeft: '1.15rem', display: 'grid', gap: '0.45rem', opacity: 0.85, fontSize: '0.92rem' }}>
                {selectedSuite.perks.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.75rem', paddingTop: '1.25rem', borderTop: '1px solid rgba(25,40,42,0.1)' }}>
                <div>
                  <small style={{ display: 'block', opacity: 0.6, fontSize: '0.72rem', letterSpacing: '0.12em' }}>TARIFF PER NIGHT</small>
                  <strong style={{ fontSize: '1.65rem', color: '#1D393B' }}>{inr(selectedSuite.rate)}</strong>
                </div>
                <a href="#s02-reserve" className="mxd-btn" style={{ background: '#C9965B', color: '#141D1E' }}>
                  Reserve This Suite
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Heritage Rituals + Wellness Tariff */}
      <section id="s02-experiences" className="mxd-sec" style={{ background: '#0E3B3C', color: '#EBF2ED' }}>
        <div className="mxd-wrap">
          <span className="mxd-kicker" style={{ color: '#E9B18A' }}>WELLNESS, LAKE &amp; GASTRONOMY</span>
          <h2 className="site02__serif" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)', marginTop: '0.35rem', marginBottom: '2rem' }}>
            Curated Palace Experiences
          </h2>
          <div className="mxd-3col">
            {[
              ['01', 'Private Shikara Crossing', 'Complimentary', 'Arrive silently across Lake Pichola by hand-built timber boat as palace oil lamps ignite at twilight.'],
              ['02', 'Marble Vetiver Thermal Spa', '₹9,500 / guest', 'Subterranean vetiver steam rooms, warm rain showers, and 90-minute Ayurvedic botanical therapies.'],
              ['03', 'Royal Courtyard Thali Dinner', '₹6,800 / guest', 'Seven heirloom Mewar courses served beside lotus pools under live evening sarangi melodies.'],
            ].map(([n, t, p, d]) => (
              <div key={n} className="mxd-card" style={{ borderColor: 'rgba(235,242,237,0.16)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <strong style={{ fontFamily: 'var(--f-cormorant)', fontSize: '2.2rem', color: '#E9B18A' }}>{n}</strong>
                  <span style={{ fontSize: '0.78rem', color: '#E9B18A', fontWeight: 700 }}>{p}</span>
                </div>
                <h3 style={{ fontSize: '1.25rem', marginTop: '0.5rem' }}>{t}</h3>
                <p style={{ marginTop: '0.6rem', fontSize: '0.92rem', lineHeight: 1.65, opacity: 0.8 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Reservation Desk in INR */}
      <section id="s02-reserve" className="mxd-sec">
        <div className="mxd-wrap mxd-2col">
          <div>
            <span className="mxd-kicker" style={{ color: '#A66D32' }}>
              <Waves size={14} /> PRIVATE CONCIERGE DESK
            </span>
            <h2 className="site02__serif" style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)', marginTop: '0.4rem' }}>
              Plan Your Udaipur Stay
            </h2>
            <p style={{ marginTop: '0.9rem', lineHeight: 1.7, opacity: 0.78, maxWidth: '46ch' }}>
              Every direct reservation includes complimentary Udaipur airport transfers, private boat
              arrival, and morning lakeside breakfast.
            </p>
            <div className="mxd-3col" style={{ marginTop: '2rem' }}>
              {[['32', 'Suites'], ['42m', 'Infinity Pool'], ['24×7', 'Royal Butler']].map(([v, l]) => (
                <div key={l} className="mxd-card mxd-card--light" style={{ textAlign: 'center', padding: '1.25rem' }}>
                  <strong style={{ fontFamily: 'var(--f-cormorant)', fontSize: '2.2rem', color: '#1D393B' }}>{v}</strong>
                  <div style={{ fontSize: '0.76rem', opacity: 0.68, marginTop: '0.2rem' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          <form className="mxd-card mxd-card--light" onSubmit={handleReserve}>
            <h3 className="site02__serif" style={{ fontSize: '2rem', marginBottom: '1.25rem' }}>
              Instant Stay Calculator
            </h3>

            <label className="mxd-field">
              <span>Selected Suite</span>
              <select
                className="mxd-select mxd-select--light"
                value={selectedSuite.id}
                onChange={(e) => {
                  const found = SUITES.find((s) => s.id === e.target.value)
                  if (found) setSelectedSuite(found)
                }}
              >
                {SUITES.map((s) => (
                  <option key={s.id} value={s.id}>{s.name} — {inr(s.rate)}/night</option>
                ))}
              </select>
            </label>

            <div className="mxd-field-grid">
              <label className="mxd-field">
                <span><Calendar size={12} /> Check-in Date</span>
                <input type="date" className="mxd-input mxd-input--light" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
              </label>
              <label className="mxd-field">
                <span>Nights ({nights})</span>
                <input type="range" min="1" max="10" value={nights} onChange={(e) => setNights(Number(e.target.value))} style={{ accentColor: '#1D393B', marginTop: '0.65rem' }} />
              </label>
            </div>

            <div className="mxd-field-grid">
              <label className="mxd-field">
                <span><Users size={12} /> Guests</span>
                <select className="mxd-select mxd-select--light" value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </label>
              <label className="mxd-field">
                <span>Primary Guest Name</span>
                <input type="text" className="mxd-input mxd-input--light" placeholder="Your full name" value={guestName} onChange={(e) => setGuestName(e.target.value)} />
              </label>
            </div>

            <div style={{ padding: '1rem', borderRadius: '14px', background: '#F6F1E8', marginBlock: '1rem', display: 'grid', gap: '0.4rem', fontSize: '0.88rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>{nights} nights × {inr(selectedSuite.rate)}</span>
                <span>{inr(subtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', opacity: 0.72 }}>
                <span>Luxury Hospitality GST (18%)</span>
                <span>{inr(taxes)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.5rem', borderTop: '1px solid rgba(25,40,42,0.12)', fontSize: '1.15rem', fontWeight: 700, color: '#1D393B' }}>
                <span>Total Estimate</span>
                <span>{inr(total)}</span>
              </div>
            </div>

            <button type="submit" className="mxd-btn mxd-btn--full" style={{ background: '#1D393B', color: '#F6F1E8' }}>
              Request Palace Reservation (Demo)
            </button>

            {confirmed && (
              <div className="mxd-toast">
                <CheckCircle2 size={18} color="#15803D" />
                <div>
                  <strong>Demo Reservation Requested for {confirmed.guestName}</strong>
                  <div>{confirmed.suite} · {confirmed.checkIn} ({confirmed.nights} nights) · {inr(confirmed.total)}</div>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>

      <DemoStudioCredit brandName="Aaranya Palace Udaipur" onNavigatePath={onNavigatePath} light />
    </div>
  )
}
