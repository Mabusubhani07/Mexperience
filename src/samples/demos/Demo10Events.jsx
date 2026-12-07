import { useEffect, useState } from 'react'
import { CheckCircle2, MailOpen, Sparkles } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`

const PASS_TIERS = [
  { id: 'patron', label: 'Individual Patron Pass', price: 14500, detail: 'Cocktail reception, keynote & 5-course candlelit dinner' },
  { id: 'couple', label: 'Couple Heritage Pass', price: 26500, detail: 'Reserved pair seating + valet & private portrait sitting' },
  { id: 'table', label: 'Private Patron Table (6)', price: 78000, detail: 'Dedicated front-conservatory table & sommelier pairing' },
]

const SCHEDULE = [
  { time: '6:30 PM', title: 'Candlelit Courtyard Aperitifs', detail: 'Classical string quartet & botanical welcome elixirs.' },
  { time: '7:45 PM', title: 'Heritage Design & Arts Showcase', detail: 'Main glass pavilion presentation & live exhibition.' },
  { time: '9:00 PM', title: 'Five-Course Conservatory Banquet', detail: 'Seasonal tasting banquet beneath suspended floral chandeliers.' },
]

export default function Demo10Events({ onNavigatePath }) {
  const [inviteOpen, setInviteOpen] = useState(true)
  const [countdown, setCountdown] = useState({ d: 28, h: 11, m: 40, s: 12 })
  const [tier, setTier] = useState(PASS_TIERS[0])
  const [guestName, setGuestName] = useState('')
  const [diet, setDiet] = useState('Vegetarian')
  const [rsvped, setRsvped] = useState(false)

  useEffect(() => {
    const target = Date.now() + 28 * 86400000 + 11 * 3600000
    const id = window.setInterval(() => {
      const diff = Math.max(0, target - Date.now())
      setCountdown({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff / 3600000) % 24),
        m: Math.floor((diff / 60000) % 60),
        s: Math.floor((diff / 1000) % 60),
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="mxd site10">
      <DemoBackPill onNavigatePath={onNavigatePath} light />

      <nav className="mxd-nav mxd-nav--light" style={{ background: 'rgba(253,242,248,0.92)', color: '#4A153B' }}>
        <div className="mxd-nav__brand">
          <Sparkles size={17} color="#B45309" />
          <span>LUMINA GALA · BENGALURU</span>
        </div>
        <div className="mxd-nav__links">
          <a href="#s10-venue">The Venue</a>
          <a href="#s10-programme">Programme</a>
          <a href="#s10-rsvp">RSVP</a>
        </div>
        <a href="#s10-rsvp" className="mxd-btn" style={{ background: '#4A153B', color: '#FDF2F8' }}>
          Confirm RSVP
        </a>
      </nav>

      {/* Tactile Wax-Seal Invitation Opening */}
      <header className="mxd-sec" style={{ paddingTop: '7.5rem' }}>
        <div className="mxd-wrap">
          <div className={`site10__envelope ${inviteOpen ? 'is-open' : ''}`}>
            <div className="site10__flap" />
            <div style={{ padding: 'clamp(2rem, 4.5vw, 3.25rem)', textAlign: 'center' }}>
              <span className="mxd-kicker" style={{ color: '#B07A47' }}>
                YOU ARE CORDIALLY INVITED · ANNUAL HERITAGE GALA 2026
              </span>
              <h1 style={{ fontFamily: 'var(--f-cormorant)', fontSize: 'clamp(2.8rem, 6vw, 4.8rem)', fontWeight: 500, lineHeight: 0.96, marginTop: '0.6rem' }}>
                Lumina Winter Evening
              </h1>
              <p style={{ marginTop: '0.75rem', opacity: 0.78 }}>
                Saturday, 26 December 2026 · The Glass Conservatory, Palace Grounds, Bengaluru · Black Tie
              </p>
              <button
                type="button"
                className="mxd-btn"
                style={{ marginTop: '1.5rem', background: '#24191E', color: '#FAF5EF' }}
                onClick={() => setInviteOpen((v) => !v)}
              >
                <MailOpen size={15} />
                {inviteOpen ? 'Fold Envelope' : 'Break Wax Seal & Open'}
              </button>
            </div>
          </div>

          <div className="mxd-4col" style={{ maxWidth: '720px', margin: '2rem auto 0' }}>
            {[
              ['DAYS', countdown.d],
              ['HOURS', countdown.h],
              ['MINUTES', countdown.m],
              ['SECONDS', countdown.s],
            ].map(([label, val]) => (
              <div key={label} className="mxd-card mxd-card--light" style={{ textAlign: 'center', padding: '1.15rem' }}>
                <strong style={{ fontFamily: 'var(--f-cormorant)', fontSize: '2.4rem', color: '#B07A47' }}>
                  {String(val).padStart(2, '0')}
                </strong>
                <div style={{ fontSize: '0.7rem', letterSpacing: '0.16em', opacity: 0.62 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Real Candlelit Conservatory Venue Showcase on Soft Rose Tint */}
      <section id="s10-venue" className="mxd-sec" style={{ background: '#FCE7F3' }}>
        <div className="mxd-wrap mxd-2col" style={{ alignItems: 'center' }}>
          <div style={{ borderRadius: '24px', overflow: 'hidden', boxShadow: '0 32px 70px -30px rgba(36,25,30,0.35)' }}>
            <img
              src="/media/demos/gala-conservatory.jpg"
              alt="Lumina Gala candlelit glass conservatory banquet hall"
              style={{ width: '100%', aspectRatio: '16/11', objectFit: 'cover', display: 'block' }}
            />
          </div>

          <div id="s10-programme">
            <span className="mxd-kicker" style={{ color: '#B07A47' }}>EVENING TIMELINE</span>
            <h2 style={{ fontFamily: 'var(--f-cormorant)', fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', fontWeight: 500, marginTop: '0.35rem', marginBottom: '1.5rem' }}>
              Three Acts Under Candlelight
            </h2>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {SCHEDULE.map((s) => (
                <div key={s.time} className="mxd-card mxd-card--light" style={{ padding: '1.25rem' }}>
                  <strong style={{ color: '#B07A47', fontSize: '0.84rem', letterSpacing: '0.12em' }}>{s.time}</strong>
                  <h3 style={{ fontFamily: 'var(--f-cormorant)', fontSize: '1.6rem', fontWeight: 500, marginTop: '0.2rem' }}>{s.title}</h3>
                  <p style={{ opacity: 0.74, fontSize: '0.9rem', marginTop: '0.25rem' }}>{s.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Patron Pass Tiers & RSVP Desk */}
      <section id="s10-rsvp" className="mxd-sec">
        <div className="mxd-wrap mxd-2col">
          <div>
            <span className="mxd-kicker" style={{ color: '#B07A47' }}>INVITATION TIERS</span>
            <h2 style={{ fontFamily: 'var(--f-cormorant)', fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', fontWeight: 500, marginTop: '0.35rem', marginBottom: '1.5rem' }}>
              Select Gala Pass
            </h2>
            <div style={{ display: 'grid', gap: '0.85rem' }}>
              {PASS_TIERS.map((pt) => (
                <div
                  key={pt.id}
                  onClick={() => setTier(pt)}
                  className="mxd-card mxd-card--light"
                  style={{
                    cursor: 'pointer',
                    padding: '1.25rem',
                    borderColor: tier.id === pt.id ? '#B07A47' : undefined,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1rem',
                  }}
                >
                  <div>
                    <strong style={{ fontSize: '1.05rem' }}>{pt.label}</strong>
                    <p style={{ fontSize: '0.84rem', opacity: 0.7, marginTop: '0.25rem' }}>{pt.detail}</p>
                  </div>
                  <strong style={{ color: '#B07A47', fontSize: '1.2rem', whiteSpace: 'nowrap' }}>{inr(pt.price)}</strong>
                </div>
              ))}
            </div>
          </div>

          <form
            className="mxd-card mxd-card--light"
            onSubmit={(e) => {
              e.preventDefault()
              setRsvped(true)
            }}
          >
            <h3 style={{ fontFamily: 'var(--f-cormorant)', fontSize: '2rem', fontWeight: 500, marginBottom: '1.25rem' }}>
              Guest RSVP Registration
            </h3>
            <label className="mxd-field">
              <span>Guest Full Name</span>
              <input className="mxd-input mxd-input--light" value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder="Your full name" required />
            </label>
            <label className="mxd-field">
              <span>Dietary Preference</span>
              <select className="mxd-select mxd-select--light" value={diet} onChange={(e) => setDiet(e.target.value)}>
                <option>Vegetarian</option>
                <option>Jain Vegetarian</option>
                <option>Vegan</option>
                <option>Non-Vegetarian</option>
              </select>
            </label>
            <div style={{ padding: '0.9rem 1rem', borderRadius: '12px', background: '#FAF5EF', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between' }}>
              <span>{tier.label}</span>
              <strong style={{ color: '#B07A47' }}>{inr(tier.price)}</strong>
            </div>
            <button type="submit" className="mxd-btn mxd-btn--full" style={{ background: '#B07A47', color: '#FFFFFF' }}>
              Submit Demo RSVP
            </button>
            {rsvped && (
              <div className="mxd-toast">
                <CheckCircle2 size={18} color="#15803D" />
                <span>RSVP logged for {guestName || 'Guest'} ({tier.label} · {diet}) — Demo confirmation.</span>
              </div>
            )}
          </form>
        </div>
      </section>

      <DemoStudioCredit brandName="Lumina Gala" onNavigatePath={onNavigatePath} light />
    </div>
  )
}
