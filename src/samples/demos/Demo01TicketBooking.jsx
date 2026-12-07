import { useEffect, useState } from 'react'
import { CheckCircle2, Music, Ticket } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'

const EVENTS = [
  {
    id: 'ev-1',
    cat: 'Concerts',
    title: 'Midnight Symphony Live',
    venue: 'Palace Grounds Arena, Bengaluru',
    date: '18 Dec 2026 · 19:30',
    basePrice: 1800,
    image: '/media/india-kolkata-rain.webp',
  },
  {
    id: 'ev-2',
    cat: 'Festivals',
    title: 'Neon Horizon Electronic',
    venue: 'Jayamahal Lawn, Bengaluru',
    date: '26 Dec 2026 · 18:00',
    basePrice: 2400,
    image: '/media/india-mumbai-evening.webp',
  },
  {
    id: 'ev-3',
    cat: 'Classical',
    title: 'Raga & Resonance Under Stars',
    venue: 'Chowdiah Hall, Bengaluru',
    date: '04 Jan 2027 · 19:00',
    basePrice: 1200,
    image: '/media/india-varanasi-ghat.webp',
  },
]

const ROWS = ['A', 'B', 'C', 'D']
const TAKEN = new Set(['A3', 'A4', 'B5', 'C2', 'C6', 'D4'])

export default function Demo01TicketBooking({ onNavigatePath }) {
  const [stageLit, setStageLit] = useState(false)
  const [category, setCategory] = useState('All')
  const [activeEvent, setActiveEvent] = useState(EVENTS[0])
  const [selectedSeats, setSelectedSeats] = useState(['A5', 'A6'])
  const [buyerName, setBuyerName] = useState('')
  const [bookings, setBookings] = useState([
    {
      ref: 'SL-8421',
      event: 'Raga & Resonance Under Stars',
      seats: ['B2', 'B3'],
      total: 2400,
      date: '04 Jan 2027',
    },
  ])
  const [justBooked, setJustBooked] = useState(null)

  useEffect(() => {
    const t = window.setTimeout(() => setStageLit(true), 320)
    return () => window.clearTimeout(t)
  }, [])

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
        <div className="mxdemo-logo">
          <Music size={18} color="#FF2E7E" />
          <span>SONIC LIVE</span>
        </div>
        <div className="mxdemo-nav__links">
          <a href="#d01-events">Lineup</a>
          <a href="#d01-seats">Seat Map</a>
          <a href="#d01-history">My Tickets ({bookings.length})</a>
        </div>
      </nav>

      {/* Concert Stage Spotlight Opening */}
      <section className={`mxdemo-01__hero ${stageLit ? 'is-lit' : ''}`}>
        <div className="mxdemo-01__beam mxdemo-01__beam--1" aria-hidden="true" />
        <div className="mxdemo-01__beam mxdemo-01__beam--2" aria-hidden="true" />
        <div className="mxs-container mxdemo-01__hero-inner">
          <span className="mxdemo-kicker" style={{ color: '#FF2E7E' }}>
            LIVE CONCERTS · ARENA EXPERIENCES · INSTANT PASSES
          </span>
          <h1>
            Feel The Stage
            <br />
            <span>Before The First Note.</span>
          </h1>
          <p>
            Discover live concerts, acoustic nights, and electronic festivals with real-time seat
            selection and instant digital ticketing.
          </p>
          <a href="#d01-seats" className="mxdemo-btn" style={{ background: '#FF2E7E', color: '#fff' }}>
            <Ticket size={16} />
            <span>Select Your Seats</span>
          </a>
        </div>
        <div className="mxdemo-01__crowd" aria-hidden="true" />
      </section>

      {/* Event Filter & Posters */}
      <section id="d01-events" className="mxdemo-sec">
        <div className="mxs-container">
          <div className="mxdemo-head-row">
            <h2>Upcoming Shows</h2>
            <div className="mxdemo-pills">
              {['All', 'Concerts', 'Festivals', 'Classical'].map((c) => (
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

          <div className="mxdemo-grid-3">
            {visibleEvents.map((ev) => (
              <article
                key={ev.id}
                className={`mxdemo-card ${activeEvent.id === ev.id ? 'is-selected' : ''}`}
                onClick={() => {
                  setActiveEvent(ev)
                  setJustBooked(null)
                }}
              >
                <div className="mxdemo-card__img">
                  <img src={ev.image} alt={ev.title} loading="lazy" />
                  <span className="mxdemo-badge">{ev.cat}</span>
                </div>
                <div className="mxdemo-card__body">
                  <small>{ev.date}</small>
                  <h3>{ev.title}</h3>
                  <p>{ev.venue}</p>
                  <strong>From ₹{ev.basePrice.toLocaleString('en-IN')}</strong>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Concert Hall Seat Selection + Purchase */}
      <section id="d01-seats" className="mxdemo-sec mxdemo-sec--alt">
        <div className="mxs-container mxdemo-2col">
          <div className="mxdemo-seat-hall">
            <div className="mxdemo-stage-arc">MAIN CONCERT STAGE</div>
            <div className="mxdemo-seat-grid">
              {ROWS.map((row) => (
                <div key={row} className="mxdemo-seat-row">
                  <span className="mxdemo-seat-row-label">
                    {row} {row === 'A' ? '(VIP)' : ''}
                  </span>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => {
                    const id = `${row}${num}`
                    const taken = TAKEN.has(id)
                    const picked = selectedSeats.includes(id)
                    return (
                      <button
                        key={id}
                        type="button"
                        disabled={taken}
                        className={`mxdemo-seat ${taken ? 'is-taken' : ''} ${
                          picked ? 'is-picked' : ''
                        }`}
                        onClick={() => toggleSeat(id)}
                        aria-label={`Seat ${id} ${taken ? 'reserved' : picked ? 'selected' : 'available'}`}
                      >
                        {id}
                      </button>
                    )
                  })}
                </div>
              ))}
            </div>
            <div className="mxdemo-seat-legend">
              <span>■ Available</span>
              <span style={{ color: '#FF2E7E' }}>■ Selected</span>
              <span style={{ opacity: 0.35 }}>■ Booked</span>
            </div>
          </div>

          <form className="mxdemo-panel" onSubmit={handleCheckout}>
            <span className="mxdemo-kicker" style={{ color: '#38BDF8' }}>
              LIVE TICKET CHECKOUT
            </span>
            <h3>{activeEvent.title}</h3>
            <p style={{ opacity: 0.75, fontSize: '0.9rem' }}>
              {activeEvent.date} · {activeEvent.venue}
            </p>

            <div className="mxdemo-summary-line">
              <span>Selected Seats</span>
              <strong>{selectedSeats.length ? selectedSeats.join(', ') : 'None selected'}</strong>
            </div>
            <div className="mxdemo-summary-line">
              <span>Total Amount</span>
              <strong style={{ color: '#FF2E7E', fontSize: '1.35rem' }}>
                ₹{totalCost.toLocaleString('en-IN')}
              </strong>
            </div>

            <input
              type="text"
              placeholder="Attendee Name (Demo)"
              className="mxdemo-input"
              value={buyerName}
              onChange={(e) => setBuyerName(e.target.value)}
            />

            <button
              type="submit"
              disabled={!selectedSeats.length}
              className="mxdemo-btn"
              style={{ width: '100%', background: '#FF2E7E', color: '#fff', justifyContent: 'center' }}
            >
              Confirm Demo Tickets
            </button>

            {justBooked ? (
              <div className="mxdemo-toast">
                <CheckCircle2 size={16} />
                <span>
                  Pass <strong>{justBooked.ref}</strong> confirmed for seats{' '}
                  {justBooked.seats.join(', ')}!
                </span>
              </div>
            ) : null}
          </form>
        </div>
      </section>

      {/* Booking History */}
      <section id="d01-history" className="mxdemo-sec">
        <div className="mxs-container">
          <h2>Recent Booking History</h2>
          <div className="mxdemo-history-list">
            {bookings.map((b) => (
              <div key={b.ref} className="mxdemo-history-row">
                <strong>{b.ref}</strong>
                <span>{b.event}</span>
                <span>Seats: {b.seats.join(', ')}</span>
                <strong style={{ color: '#38BDF8' }}>₹{b.total.toLocaleString('en-IN')}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DemoStudioCredit brandName="Sonic Live" onNavigatePath={onNavigatePath} />
    </div>
  )
}
