import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, CheckCircle2, MapPin, Music2, Sparkles, Ticket } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`

const EVENTS = [
  {
    id: 'aurora',
    title: 'Aurora Pulse Arena Tour',
    artist: 'Nora Vane & Live Synth Orchestra',
    cat: 'Electronic',
    date: '24 Oct 2026 · 7:30 PM',
    venue: 'BIEC Main Arena, Bengaluru',
    basePrice: 2499,
    image: '/media/demos/concert-arena.jpg',
  },
  {
    id: 'velvet',
    title: 'Midnight Jazz Philharmonic',
    artist: 'The Bombay Quartet & Strings',
    cat: 'Jazz',
    date: '08 Nov 2026 · 8:00 PM',
    venue: 'NMACC Grand Theatre, Mumbai',
    basePrice: 1899,
    image: '/media/india-kolkata-rain.webp',
  },
  {
    id: 'solstice',
    title: 'Solstice Coastal Music Festival',
    artist: '14 Headliners · 3 Open-Air Stages',
    cat: 'Festival',
    date: '22 Nov 2026 · 4:00 PM',
    venue: 'Vagator Cliff Grounds, Goa',
    basePrice: 3999,
    image: '/media/india-jaisalmer-cinema.webp',
  },
  {
    id: 'chamber',
    title: 'Candlelight Strings & Cinema',
    artist: 'Deccan Chamber Ensemble',
    cat: 'Classical',
    date: '06 Dec 2026 · 7:00 PM',
    venue: 'Siri Fort Auditorium, New Delhi',
    basePrice: 1499,
    image: '/media/india-varanasi-ghat.webp',
  },
]

const ROWS = [
  { id: 'A', label: 'FAN PIT A', mult: 1.8, vip: true },
  { id: 'B', label: 'PLATINUM B', mult: 1.35, vip: false },
  { id: 'C', label: 'GOLD C', mult: 1.0, vip: false },
  { id: 'D', label: 'SILVER D', mult: 0.8, vip: false },
]
const COLS = [1, 2, 3, 4, 5, 6, 7, 8]
const TAKEN = new Set(['A3', 'A4', 'B5', 'B6', 'C2', 'D7'])

export default function Demo01TicketBooking({ onNavigatePath }) {
  const [category, setCategory] = useState('All')
  const [activeEvent, setActiveEvent] = useState(EVENTS[0])
  const [selectedSeats, setSelectedSeats] = useState(['A2'])
  const [buyerName, setBuyerName] = useState('')
  const [bookings, setBookings] = useState([
    {
      ref: 'SL-4821',
      event: 'Solstice Coastal Music Festival',
      seats: ['B2', 'B3'],
      total: 10798,
      date: '22 Nov 2026 · 4:00 PM',
      holder: 'Aarav Sharma',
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
    const rowObj = ROWS.find((r) => seat.startsWith(r.id)) || ROWS[2]
    return sum + Math.round(activeEvent.basePrice * rowObj.mult)
  }, 0)

  const handleCheckout = (e) => {
    e.preventDefault()
    if (!selectedSeats.length) return
    const record = {
      ref: `SL-${5100 + bookings.length * 143 + selectedSeats.length * 17}`,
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
    <div className="mxd site01">
      <DemoBackPill onNavigatePath={onNavigatePath} />

      <nav className="mxd-nav" style={{ background: 'rgba(18,14,54,0.88)' }}>
        <div className="mxd-nav__brand">
          <Music2 size={18} color="#FF2A85" />
          <span>SONIC LIVE INDIA</span>
        </div>
        <div className="mxd-nav__links">
          <a href="#s01-lineup">Tour Lineup</a>
          <a href="#s01-seats">Arena Seat Map</a>
          <a href="#s01-passes">My Passes ({bookings.length})</a>
          <a href="#s01-guide">Venue Guide</a>
        </div>
        <a href="#s01-seats" className="mxd-btn" style={{ background: '#FF2A85', color: '#FFFFFF' }}>
          <Ticket size={14} /> Book Seats
        </a>
      </nav>

      {/* Full-Bleed Real Concert Arena Hero */}
      <header className="site01__hero">
        <img src="/media/demos/concert-arena.jpg" alt="Sonic Live concert arena stage" className="site01__hero-photo" />
        <div className="site01__hero-scrim" />
        <div className="site01__beams" aria-hidden="true">
          <div className="site01__beam" style={{ left: '16%' }} />
          <div className="site01__beam site01__beam--2" />
        </div>

        <div className="mxd-wrap" style={{ position: 'relative', zIndex: 3 }}>
          <motion.span
            className="mxd-kicker"
            style={{ color: '#38BDF8' }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Sparkles size={13} /> BENGALURU · MUMBAI · GOA · DELHI — SEASON 2026
          </motion.span>

          <motion.h1
            className="site01__display"
            style={{ marginTop: '0.75rem' }}
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12 }}
          >
            LIGHTS UP.
            <br />
            <span>FRONT ROW LIVE.</span>
          </motion.h1>

          <motion.p
            style={{ marginTop: '1.1rem', maxWidth: '50ch', fontSize: '1.05rem', lineHeight: 1.65, opacity: 0.84 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.28 }}
          >
            Reserve acoustic-mapped arena seats across India&rsquo;s biggest concerts and festivals.
            Passes starting from {inr(1499)} with instant QR gate access.
          </motion.p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '2rem' }}>
            <a href="#s01-seats" className="mxd-btn" style={{ background: '#FF2E7E', color: '#FFFFFF' }}>
              Select Arena Seats
            </a>
            <a href="#s01-lineup" className="mxd-btn" style={{ borderColor: 'rgba(255,255,255,0.28)', color: '#FFFFFF' }}>
              Browse {EVENTS.length} Shows
            </a>
          </div>
        </div>
      </header>

      {/* Moving Kinetic Concert Ticker */}
      <div className="mxd-marquee" style={{ background: '#FF2A85', color: '#FFFFFF' }}>
        <div className="mxd-marquee__track">
          <span>BENGALURU ARENA · 24 OCT</span>
          <span>✦</span>
          <span>MUMBAI NMACC · 08 NOV</span>
          <span>✦</span>
          <span>GOA VAGATOR CLIFFS · 22 NOV</span>
          <span>✦</span>
          <span>NEW DELHI SIRI FORT · 06 DEC</span>
          <span>✦</span>
          <span>BENGALURU ARENA · 24 OCT</span>
          <span>✦</span>
          <span>MUMBAI NMACC · 08 NOV</span>
        </div>
      </div>

      {/* Tour Posters & Category Filter on Crisp Ice White */}
      <section id="s01-lineup" className="mxd-sec" style={{ background: '#F8FAFC', color: '#111827' }}>
        <div className="mxd-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2.25rem' }}>
            <div>
              <span className="mxd-kicker" style={{ color: '#FF2A85' }}>CURATED INDIA TOUR</span>
              <h2 style={{ fontFamily: 'var(--f-anton)', fontSize: 'clamp(2.2rem, 4.8vw, 3.6rem)', marginTop: '0.35rem', letterSpacing: '0.01em', color: '#120E36' }}>
                UPCOMING ARENA SHOWS
              </h2>
            </div>
            <div className="mxd-pills">
              {['All', 'Electronic', 'Jazz', 'Festival', 'Classical'].map((c) => (
                <button
                  key={c}
                  type="button"
                  className="mxd-pill mxd-pill--light"
                  style={category === c ? { background: '#120E36', borderColor: '#120E36', color: '#FFFFFF' } : undefined}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="mxd-4col">
            {visibleEvents.map((ev) => {
              const selected = activeEvent.id === ev.id
              return (
                <article
                  key={ev.id}
                  className="mxd-card mxd-card--light"
                  style={{ padding: 0, overflow: 'hidden', cursor: 'pointer', borderColor: selected ? '#FF2A85' : undefined }}
                  onClick={() => {
                    setActiveEvent(ev)
                    setSelectedSeats(['A2'])
                    setJustBooked(null)
                  }}
                >
                  <div style={{ position: 'relative', aspectRatio: '16/10', overflow: 'hidden' }}>
                    <img src={ev.image} alt={ev.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <span
                      style={{
                        position: 'absolute',
                        top: '0.75rem',
                        left: '0.75rem',
                        padding: '0.28rem 0.65rem',
                        borderRadius: '999px',
                        background: '#120E36',
                        color: '#FFFFFF',
                        fontSize: '0.68rem',
                        fontWeight: 700,
                      }}
                    >
                      {ev.cat}
                    </span>
                  </div>
                  <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    <h3 style={{ fontSize: '1.12rem', fontWeight: 700, color: '#120E36' }}>{ev.title}</h3>
                    <p style={{ fontSize: '0.84rem', opacity: 0.7 }}>{ev.artist}</p>
                    <div style={{ fontSize: '0.78rem', opacity: 0.78, display: 'grid', gap: '0.3rem', marginTop: '0.35rem' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><Calendar size={13} color="#120E36" /> {ev.date}</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><MapPin size={13} color="#FF2A85" /> {ev.venue}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(18,14,54,0.1)' }}>
                      <strong style={{ color: '#120E36', fontSize: '1rem' }}>From {inr(ev.basePrice)}</strong>
                      <span style={{ fontSize: '0.78rem', color: selected ? '#FF2A85' : '#120E36', fontWeight: 700 }}>
                        {selected ? 'Selected ✓' : 'Select →'}
                      </span>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Interactive Arena Seat Map on Electric Indigo Stage */}
      <section id="s01-seats" className="mxd-sec" style={{ background: '#120E36', color: '#F8FAFC' }}>
        <div className="mxd-wrap mxd-2col">
          <div className="mxd-card">
            <span className="mxd-kicker" style={{ color: '#38BDF8' }}>INTERACTIVE ARENA MAP</span>
            <h3 style={{ fontSize: '1.65rem', marginTop: '0.35rem' }}>{activeEvent.title}</h3>
            <p style={{ opacity: 0.72, fontSize: '0.9rem', marginTop: '0.25rem' }}>
              {activeEvent.venue} · {activeEvent.date}
            </p>

            <div className="site01__stage-arc">MAIN CONCERT STAGE · 360° LINE-ARRAY AUDIO</div>

            <div role="group" aria-label="Arena seat map">
              {ROWS.map((row) => (
                <div key={row.id} className="site01__seat-row">
                  <span className="site01__row-label">{row.label}</span>
                  <div className="site01__seats">
                    {COLS.map((col) => {
                      const id = `${row.id}${col}`
                      const isTaken = TAKEN.has(id)
                      const isPicked = selectedSeats.includes(id)
                      return (
                        <button
                          key={id}
                          type="button"
                          disabled={isTaken}
                          className={`site01__seat ${isTaken ? 'is-taken' : ''} ${isPicked ? 'is-picked' : ''} ${row.vip ? 'is-vip' : ''}`}
                          onClick={() => toggleSeat(id)}
                          aria-label={`Seat ${id}`}
                        >
                          {col}
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.15rem', marginTop: '1.4rem', fontSize: '0.76rem', opacity: 0.78 }}>
              <span>● Fan Pit (1.8×)</span>
              <span>● Platinum (1.35×)</span>
              <span style={{ color: '#FF2E7E' }}>● Your Selection</span>
              <span style={{ opacity: 0.45 }}>● Reserved</span>
            </div>
          </div>

          <form className="mxd-card" onSubmit={handleCheckout}>
            <span className="mxd-kicker" style={{ color: '#FF2E7E' }}>DIGITAL PASS CHECKOUT</span>
            <h3 style={{ fontSize: '1.65rem', marginTop: '0.35rem' }}>Order Summary</h3>

            <div className="site01__pass-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <small style={{ opacity: 0.65, letterSpacing: '0.14em' }}>SELECTED SHOW</small>
                <span style={{ fontSize: '0.72rem', color: '#38BDF8', fontWeight: 700 }}>{activeEvent.cat.toUpperCase()}</span>
              </div>
              <strong style={{ fontSize: '1.2rem' }}>{activeEvent.title}</strong>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.65rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <span>Seats ({selectedSeats.length})</span>
                <strong>{selectedSeats.length ? selectedSeats.join(', ') : 'Pick seats on left'}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span>Total Payable (incl. GST)</span>
                <strong style={{ color: '#FF2E7E', fontSize: '1.65rem' }}>{inr(totalCost)}</strong>
              </div>
            </div>

            <label className="mxd-field">
              <span>Pass Holder Full Name</span>
              <input
                type="text"
                className="mxd-input"
                placeholder="e.g. Rohan Deshmukh"
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
              />
            </label>

            <button
              type="submit"
              className="mxd-btn mxd-btn--full"
              style={{ background: '#FF2E7E', color: '#FFFFFF' }}
              disabled={!selectedSeats.length}
            >
              <Ticket size={15} /> Confirm Demo Booking ({inr(totalCost)})
            </button>
            <small style={{ display: 'block', marginTop: '0.7rem', opacity: 0.58 }}>
              Interactive demonstration checkout — no real UPI or card charge is processed.
            </small>

            {justBooked && (
              <div className="mxd-toast">
                <CheckCircle2 size={18} color="#22C55E" />
                <div>
                  <strong>Pass {justBooked.ref} Issued!</strong>
                  <div>{justBooked.holder} · Seats {justBooked.seats.join(', ')} ({inr(justBooked.total)})</div>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Booking History + Deep Venue Guide on Crisp Light Surface */}
      <section id="s01-passes" className="mxd-sec" style={{ background: '#F8FAFC', color: '#111827' }}>
        <div className="mxd-wrap">
          <span className="mxd-kicker" style={{ color: '#FF2A85' }}>YOUR PASS WALLET</span>
          <h2 style={{ fontFamily: 'var(--f-anton)', fontSize: 'clamp(2rem, 4vw, 3rem)', marginTop: '0.35rem', color: '#120E36' }}>
            BOOKING HISTORY
          </h2>
          <div className="mxd-3col" style={{ marginTop: '1.75rem' }}>
            {bookings.map((b) => (
              <div key={b.ref} className="mxd-card mxd-card--light">
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                  <strong style={{ color: '#120E36' }}>{b.ref}</strong>
                  <span style={{ opacity: 0.68 }}>{b.date}</span>
                </div>
                <h4 style={{ marginTop: '0.65rem', fontSize: '1.1rem' }}>{b.event}</h4>
                <p style={{ opacity: 0.72, fontSize: '0.86rem', marginTop: '0.3rem' }}>
                  {b.holder} · Seats {b.seats.join(', ')}
                </p>
                <strong style={{ display: 'block', marginTop: '0.85rem', color: '#FF2A85', fontSize: '1.08rem' }}>
                  {inr(b.total)} · Confirmed (Demo)
                </strong>
              </div>
            ))}
          </div>

          <div id="s01-guide" className="mxd-3col" style={{ marginTop: '3.5rem', paddingTop: '2.5rem', borderTop: '1px solid rgba(18,14,54,0.1)' }}>
            {[
              ['GATE ENTRY & QR', 'Gates open 90 minutes prior to showtime. Encrypted rotating QR passes unlock automatically 3 hours before entry.'],
              ['360° LINE-ARRAY ACOUSTICS', 'Every stadium zone is delay-calibrated for zero echo between Fan Pit and upper gallery tiers.'],
              ['METRO & VALET ACCESS', 'Dedicated metro shuttle loops from Tumkur Road & complimentary valet for Fan Pit & Platinum pass holders.'],
            ].map(([title, copy]) => (
              <div key={title} className="mxd-card mxd-card--light">
                <span className="mxd-kicker" style={{ color: '#120E36' }}>{title}</span>
                <p style={{ marginTop: '0.6rem', fontSize: '0.88rem', lineHeight: 1.65, opacity: 0.74 }}>{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DemoStudioCredit brandName="Sonic Live India" onNavigatePath={onNavigatePath} light />
    </div>
  )
}
