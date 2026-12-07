import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, CheckCircle2, MapPin, Music2, Sparkles, Ticket } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import { Pinned3DScrollStage, ScrollZTunnel } from './MotionPrimitives'

const EVENTS = [
  {
    id: 'aurora',
    title: 'Aurora Pulse World Tour',
    artist: 'Nora Vane & The Synth Orchestra',
    cat: 'Electronic',
    date: 'Oct 24 · 20:00',
    venue: 'Prism Arena, Bengaluru',
    basePrice: 120,
    image: '/media/india-kolkata-rain.webp',
  },
  {
    id: 'velvet',
    title: 'Midnight Jazz Philharmonic',
    artist: 'The Blue Note Quartet',
    cat: 'Jazz',
    date: 'Nov 08 · 19:30',
    venue: 'Grand Acoustic Hall, Mumbai',
    basePrice: 95,
    image: '/media/india-jaisalmer-cinema.webp',
  },
  {
    id: 'solstice',
    title: 'Solstice Indie Festival',
    artist: '14 Headliners · 3 Open Stages',
    cat: 'Festival',
    date: 'Nov 22 · 16:00',
    venue: 'Skyline Grounds, Goa',
    basePrice: 150,
    image: '/media/india-varanasi-ghat.webp',
  },
  {
    id: 'chamber',
    title: 'Candlelight Strings & Cinema',
    artist: 'Deccan Chamber Ensemble',
    cat: 'Classical',
    date: 'Dec 06 · 20:30',
    venue: 'Heritage Opera Pavilion, Delhi',
    basePrice: 85,
    image: '/media/india-alleppey-sunset.webp',
  },
]

const ROWS = ['A', 'B', 'C', 'D']
const COLS = [1, 2, 3, 4, 5, 6, 7, 8]
const TAKEN = new Set(['A3', 'A4', 'B5', 'B6', 'C2', 'D7'])

const P3D_CHAPTERS = [
  {
    id: 'ch1',
    badge: '360° LIVE STAGE',
    outlineTitle: 'FEEL THE',
    solidTitle: 'FRONT ROW.',
    copy: 'Every sightline mapped in real time. Acoustic zones calibrated so every seat locks straight into the stage light.',
    image: '/media/india-kolkata-rain.webp',
    cta: 'Select Seats ↓',
  },
  {
    id: 'ch2',
    badge: 'INSTANT PASSES',
    outlineTitle: 'ZERO QUEUES.',
    solidTitle: 'PURE SOUND.',
    copy: 'Interactive arena seating with live VIP tiers, encrypted QR gate passes, and seamless transfer controls.',
    image: '/media/india-jaisalmer-cinema.webp',
    cta: 'Explore Lineup ↓',
  },
]

export default function Demo01TicketBooking({ onNavigatePath }) {
  const [category, setCategory] = useState('All')
  const [activeEvent, setActiveEvent] = useState(EVENTS[0])
  const [selectedSeats, setSelectedSeats] = useState(['A2'])
  const [buyerName, setBuyerName] = useState('')
  const [bookings, setBookings] = useState([
    {
      ref: 'SL-4821',
      event: 'Solstice Indie Festival',
      seats: ['B2', 'B3'],
      total: 300,
      date: 'Nov 22 · 16:00',
      holder: 'Demo Pass',
    },
  ])
  const [justBooked, setJustBooked] = useState(null)

  const visibleEvents = category === 'All' ? EVENTS : EVENTS.filter((e) => e.cat === category)

  const toggleSeat = (seatId) => {
    if (TAKEN.has(seatId)) return
    setSelectedSeats((prev) =>
      prev.includes(seatId) ? prev.filter((s) => s !== seatId) : [...prev, seatId]
    )
  }

  const totalCost = selectedSeats.reduce((sum, seat) => {
    const isVip = seat.startsWith('A')
    return sum + (isVip ? Math.round(activeEvent.basePrice * 1.5) : activeEvent.basePrice)
  }, 0)

  const handleCheckout = (e) => {
    e.preventDefault()
    if (!selectedSeats.length) return
    const record = {
      ref: `SL-${4821 + bookings.length * 137 + selectedSeats.length * 19}`,
      event: activeEvent.title,
      seats: [...selectedSeats],
      total: totalCost,
      date: activeEvent.date,
      holder: buyerName.trim() || 'Guest Pass',
    }
    setBookings((prev) => [record, ...prev])
    setJustBooked(record)
    setSelectedSeats([])
    setBuyerName('')
  }

  return (
    <div className="mxdemo mxdemo-01">
      <DemoBackPill onNavigatePath={onNavigatePath} />

      <nav className="mxdemo-nav">
        <div className="mxdemo-nav__brand">
          <Music2 size={18} color="#FF2E7E" />
          <span>SONIC LIVE</span>
        </div>
        <div className="mxdemo-nav__links">
          <a href="#sonic-stage">Stage 3D</a>
          <a href="#sonic-events">Lineup</a>
          <a href="#sonic-seats">Seat Map</a>
          <a href="#sonic-history">My Tickets ({bookings.length})</a>
        </div>
        <a href="#sonic-seats" className="mxdemo-btn mxdemo-btn--primary">
          <Ticket size={14} /> Book Seats
        </a>
      </nav>

      {/* Cinematic Concert Stage Opening */}
      <header className="mxdemo-01__hero">
        <div className="mxdemo-01__beams" aria-hidden="true">
          <div className="mxdemo-01__beam mxdemo-01__beam--1" />
          <div className="mxdemo-01__beam mxdemo-01__beam--2" />
          <div className="mxdemo-01__beam mxdemo-01__beam--3" />
        </div>

        <div className="mxdemo-container mxdemo-01__hero-inner">
          <motion.span
            className="mxdemo-eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Sparkles size={13} /> LIVE CONCERT ARENA · SEASON 2026
          </motion.span>
          <motion.h1
            className="mxdemo-01__title"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.15 }}
          >
            LIGHTS UP.
            <br />
            <span>FRONT ROW LIVE.</span>
          </motion.h1>
          <motion.p
            className="mxdemo-01__lead"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.35 }}
          >
            Discover arena headliners, lock in exact floor or VIP seats with real-time acoustics,
            and receive instant digital passes.
          </motion.p>
          <div className="mxdemo-hero-actions">
            <a href="#sonic-seats" className="mxdemo-btn mxdemo-btn--primary">
              Select Seats Now
            </a>
            <a href="#sonic-events" className="mxdemo-btn mxdemo-btn--ghost">
              Browse {EVENTS.length} Upcoming Shows
            </a>
          </div>
        </div>

        <svg className="mxdemo-01__crowd" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M0,120 L0,88 C30,72 52,95 85,78 C110,60 142,84 176,72 C215,56 244,86 286,74 C324,52 360,82 402,68 C445,48 485,84 528,66 C572,52 612,86 658,70 C700,50 742,84 788,68 C832,54 875,86 920,70 C968,54 1010,82 1058,66 C1106,52 1152,82 1200,72 L1200,120 Z"
            fill="#090712"
          />
        </svg>
      </header>

      {/* Helio&Co-Style Pinned 3D Scroll Stage */}
      <div id="sonic-stage">
        <Pinned3DScrollStage
          shape="vinyl"
          color="#FF2E7E"
          accent="#38BDF8"
          bg="#07050F"
          textColor="#F7F5FF"
          chapters={P3D_CHAPTERS}
          onChapterCta={() => {
            const el = document.getElementById('sonic-seats')
            if (el) el.scrollIntoView({ behavior: 'smooth' })
          }}
        />
      </div>

      {/* Z-Depth Flying Concert Posters Tunnel (Lumen & Co. Reference) */}
      <ScrollZTunnel
        eyebrow="UPCOMING ARENA POSTERS"
        emblemLabel="SCROLL TO BOOK YOUR SEAT"
        accent="#FF2E7E"
        bg="#06040D"
        cards={EVENTS.map((ev) => ({
          title: ev.title,
          tag: `${ev.cat} · ${ev.date}`,
          image: ev.image,
        }))}
      />

      {/* Event Posters & Category Filter */}
      <section id="sonic-events" className="mxdemo-section">
        <div className="mxdemo-container">
          <div className="mxdemo-section-head">
            <div>
              <span className="mxdemo-eyebrow">CURATED LINEUP</span>
              <h2>Choose Your Concert</h2>
            </div>
            <div className="mxdemo-pills">
              {['All', 'Electronic', 'Jazz', 'Festival', 'Classical'].map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`mxdemo-pill ${category === c ? 'is-active' : ''}`}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="mxdemo-grid-4">
            {visibleEvents.map((ev) => {
              const selected = activeEvent.id === ev.id
              return (
                <article
                  key={ev.id}
                  className={`mxdemo-01__poster ${selected ? 'is-selected' : ''}`}
                  onClick={() => {
                    setActiveEvent(ev)
                    setSelectedSeats(['A2'])
                    setJustBooked(null)
                  }}
                >
                  <div className="mxdemo-01__poster-img">
                    <img src={ev.image} alt={ev.title} />
                    <span className="mxdemo-badge">{ev.cat}</span>
                  </div>
                  <div className="mxdemo-01__poster-body">
                    <h3>{ev.title}</h3>
                    <p>{ev.artist}</p>
                    <div className="mxdemo-meta-row">
                      <span><Calendar size={13} /> {ev.date}</span>
                      <span><MapPin size={13} /> {ev.venue}</span>
                    </div>
                    <div className="mxdemo-01__poster-foot">
                      <strong>From ${ev.basePrice}</strong>
                      <span>{selected ? 'Selected ✓' : 'Select Show →'}</span>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Interactive Seat Selection & Animated Ticket Purchase */}
      <section id="sonic-seats" className="mxdemo-section mxdemo-section--tinted">
        <div className="mxdemo-container mxdemo-2col">
          <div className="mxdemo-card">
            <span className="mxdemo-eyebrow">INTERACTIVE ARENA MAP</span>
            <h3>{activeEvent.title}</h3>
            <p className="mxdemo-muted">{activeEvent.venue} · {activeEvent.date}</p>

            <div className="mxdemo-01__stage-arc">MAIN STAGE · 360° AUDIO</div>

            <div className="mxdemo-01__seatmap" role="group" aria-label="Arena seat map">
              {ROWS.map((row) => (
                <div key={row} className="mxdemo-01__seat-row">
                  <span className="mxdemo-01__row-label">{row === 'A' ? 'VIP A' : `ROW ${row}`}</span>
                  <div className="mxdemo-01__seats">
                    {COLS.map((col) => {
                      const id = `${row}${col}`
                      const isTaken = TAKEN.has(id)
                      const isPicked = selectedSeats.includes(id)
                      return (
                        <button
                          key={id}
                          type="button"
                          disabled={isTaken}
                          className={`mxdemo-01__seat ${isTaken ? 'is-taken' : ''} ${isPicked ? 'is-picked' : ''} ${row === 'A' ? 'is-vip' : ''}`}
                          onClick={() => toggleSeat(id)}
                          aria-label={`Seat ${id} ${isTaken ? 'unavailable' : isPicked ? 'selected' : 'available'}`}
                        >
                          {col}
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="mxdemo-01__legend">
              <span><i className="dot dot--avail" /> Available</span>
              <span><i className="dot dot--vip" /> VIP Front (1.5×)</span>
              <span><i className="dot dot--picked" /> Your Selection</span>
              <span><i className="dot dot--taken" /> Reserved</span>
            </div>
          </div>

          <form className="mxdemo-card mxdemo-01__checkout" onSubmit={handleCheckout}>
            <span className="mxdemo-eyebrow">PASS SUMMARY</span>
            <h3>Digital Ticket Checkout</h3>

            <div className="mxdemo-01__ticket-stub">
              <div>
                <small>SHOW</small>
                <strong>{activeEvent.title}</strong>
              </div>
              <div>
                <small>SEATS ({selectedSeats.length})</small>
                <strong>{selectedSeats.length ? selectedSeats.join(', ') : 'None selected'}</strong>
              </div>
              <div>
                <small>TOTAL</small>
                <strong style={{ color: '#FF2E7E', fontSize: '1.5rem' }}>${totalCost}</strong>
              </div>
            </div>

            <label className="mxdemo-field">
              <span>Pass Holder Name</span>
              <input
                type="text"
                placeholder="e.g. Aarav Mehta"
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
              />
            </label>

            <button
              type="submit"
              className="mxdemo-btn mxdemo-btn--primary mxdemo-btn--full"
              disabled={!selectedSeats.length}
            >
              <Ticket size={15} /> Confirm Demo Booking (${totalCost})
            </button>
            <small className="mxdemo-muted" style={{ display: 'block', marginTop: '0.6rem' }}>
              Interactive demonstration checkout — no real payment is processed.
            </small>

            {justBooked && (
              <motion.div
                className="mxdemo-success"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <CheckCircle2 size={18} />
                <div>
                  <strong>Pass {justBooked.ref} Issued!</strong>
                  <p>
                    {justBooked.holder} · Seats {justBooked.seats.join(', ')} added to booking history.
                  </p>
                </div>
              </motion.div>
            )}
          </form>
        </div>
      </section>

      {/* Booking History */}
      <section id="sonic-history" className="mxdemo-section">
        <div className="mxdemo-container">
          <span className="mxdemo-eyebrow">YOUR PASSES</span>
          <h2>Booking History</h2>
          <div className="mxdemo-grid-3" style={{ marginTop: '1.5rem' }}>
            {bookings.map((b) => (
              <div key={b.ref} className="mxdemo-card">
                <div className="mxdemo-meta-row" style={{ justifyContent: 'space-between' }}>
                  <strong style={{ color: '#38BDF8' }}>{b.ref}</strong>
                  <span>{b.date}</span>
                </div>
                <h4 style={{ marginTop: '0.6rem' }}>{b.event}</h4>
                <p className="mxdemo-muted" style={{ marginTop: '0.35rem' }}>
                  Holder: {b.holder} · Seats: {b.seats.join(', ')}
                </p>
                <strong style={{ display: 'block', marginTop: '0.8rem', color: '#FF2E7E' }}>
                  ${b.total} · Confirmed (Demo)
                </strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DemoStudioCredit onNavigatePath={onNavigatePath} />
    </div>
  )
}
