import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, MailOpen, MapPin, Sparkles } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`

const PASS_TIERS = [
  { id: 'patron', label: 'Individual Patron Pass', price: 14500, detail: 'Cocktail reception, keynote & 5-course candlelit dinner' },
  { id: 'couple', label: 'Couple Heritage Pass', price: 26500, detail: 'Reserved pair seating + valet & private portrait sitting' },
  { id: 'table', label: 'Private Patron Table (6)', price: 78000, detail: 'Dedicated front-conservatory table & sommelier pairing' },
]

const ZONES = [
  { id: 'glass', name: 'The Glass Conservatory', cap: '140 Seated Guests', detail: 'Soaring iron-and-glass Victorian hall lit by 600 hand-poured beeswax tapers.' },
  { id: 'terrace', name: 'Lotus Reflection Terrace', cap: '90 Cocktail Guests', detail: 'Open-air stone courtyard overlooking candlelit mirror pools with live string quartet.' },
  { id: 'mezz', name: 'Champagne Mezzanine', cap: '48 Patron Lounge', detail: 'Elevated gallery balcony serving vintage botanical elixirs and private portrait sittings.' },
]

const SCHEDULE = [
  { time: '6:30 PM', title: 'Candlelit Courtyard Aperitifs', detail: 'Classical string quartet & botanical welcome elixirs.' },
  { time: '7:45 PM', title: 'Heritage Design & Arts Showcase', detail: 'Main glass pavilion presentation & live exhibition.' },
  { time: '9:00 PM', title: 'Five-Course Conservatory Banquet', detail: 'Seasonal tasting banquet beneath suspended floral chandeliers.' },
  { time: '11:00 PM', title: 'Midnight Acoustic Jazz Terrace', detail: 'Late-evening vinyl & live trumpet ensemble in the garden.' },
]

const SPARKS = [
  { left: '12%', top: '28%', delay: '0s' },
  { left: '26%', top: '65%', delay: '-1.8s' },
  { left: '48%', top: '22%', delay: '-3.1s' },
  { left: '72%', top: '58%', delay: '-0.9s' },
  { left: '86%', top: '34%', delay: '-2.4s' },
]

export default function Demo10Events({ onNavigatePath }) {
  const [inviteOpen, setInviteOpen] = useState(true)
  const [countdown, setCountdown] = useState({ d: 28, h: 11, m: 40, s: 12 })
  const [zone, setZone] = useState(ZONES[0])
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
          <a href="#s10-invite">Invitation</a>
          <a href="#s10-venue">Venue Zones</a>
          <a href="#s10-programme">Programme</a>
          <a href="#s10-rsvp">RSVP &amp; e-Card</a>
        </div>
        <a href="#s10-rsvp" className="mxd-btn" style={{ background: '#4A153B', color: '#FDF2F8' }}>
          Confirm RSVP
        </a>
      </nav>

      {/* Full-Bleed Candlelit Conservatory Hero with Floating Bokeh Sparks */}
      <header style={{ position: 'relative', minHeight: '92vh', display: 'flex', alignItems: 'flex-end', padding: '7.5rem 0 4.5rem', overflow: 'hidden', color: '#FFFFFF' }}>
        <img src="/media/demos/gala-conservatory.jpg" alt="Lumina Gala candlelit glass conservatory" className="site01__hero-photo" />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(74,21,59,0.34) 0%, rgba(45,12,36,0.68) 65%, rgba(45,12,36,0.92) 100%)' }} />
        <div className="s10-sparks" aria-hidden="true">
          {SPARKS.map((sp, i) => (
            <span key={i} className="s10-spark" style={{ left: sp.left, top: sp.top, animationDelay: sp.delay }} />
          ))}
        </div>

        <div className="mxd-wrap" style={{ position: 'relative', zIndex: 3 }}>
          <span className="mxd-kicker" style={{ color: '#FDE68A' }}>
            <Sparkles size={13} /> SATURDAY, 26 DECEMBER 2026 · PALACE GROUNDS, BENGALURU
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85 }}
            style={{ fontFamily: 'var(--f-cormorant)', fontSize: 'clamp(3.4rem, 8vw, 7rem)', lineHeight: 0.9, fontWeight: 500, marginTop: '0.6rem' }}
          >
            Lumina Winter
            <br />
            <em style={{ color: '#FDE68A' }}>Heritage Evening.</em>
          </motion.h1>

          <div className="mxd-4col" style={{ maxWidth: '640px', marginTop: '2rem' }}>
            {[
              ['DAYS', countdown.d],
              ['HOURS', countdown.h],
              ['MIN', countdown.m],
              ['SEC', countdown.s],
            ].map(([label, val]) => (
              <div key={label} style={{ padding: '0.95rem', borderRadius: '16px', background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)', border: '1px solid rgba(253,230,138,0.28)', textAlign: 'center' }}>
                <strong style={{ fontFamily: 'var(--f-cormorant)', fontSize: '2.2rem', color: '#FDE68A', display: 'block', lineHeight: 1 }}>
                  {String(val).padStart(2, '0')}
                </strong>
                <small style={{ fontSize: '0.66rem', letterSpacing: '0.16em', opacity: 0.82 }}>{label}</small>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Interactive Folding Wax-Seal Envelope */}
      <section id="s10-invite" className="mxd-sec">
        <div className="mxd-wrap">
          <div className={`site10__envelope ${inviteOpen ? 'is-open' : ''}`}>
            <div className="site10__flap" />
            <div style={{ padding: 'clamp(2rem, 4.5vw, 3.25rem)', textAlign: 'center' }}>
              <span className="mxd-kicker" style={{ color: '#B45309' }}>OFFICIAL CONSERVATORY INVITATION</span>
              <h2 style={{ fontFamily: 'var(--f-cormorant)', fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', fontWeight: 500, marginTop: '0.5rem' }}>
                An Evening of Design, Music &amp; Gastronomy
              </h2>
              <p style={{ marginTop: '0.7rem', opacity: 0.78, maxWidth: '50ch', marginInline: 'auto' }}>
                Dress Code: Black Tie, Tailored Heritage Bandhgala, or Floor-Length Silk Evening Gown.
              </p>
              <button type="button" className="mxd-btn" style={{ marginTop: '1.4rem', background: '#4A153B', color: '#FDF2F8' }} onClick={() => setInviteOpen((v) => !v)}>
                <MailOpen size={15} />
                {inviteOpen ? 'Fold Envelope' : 'Break Wax Seal & Open'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Conservatory Venue Zones + 4-Act Programme */}
      <section id="s10-venue" className="mxd-sec" style={{ background: '#FCE7F3' }}>
        <div className="mxd-wrap mxd-2col">
          <div>
            <span className="mxd-kicker" style={{ color: '#B45309' }}>
              <MapPin size={13} /> INTERACTIVE VENUE ZONES
            </span>
            <h2 style={{ fontFamily: 'var(--f-cormorant)', fontSize: 'clamp(2.4rem, 4.8vw, 3.8rem)', fontWeight: 500, marginTop: '0.35rem', marginBottom: '1.25rem' }}>
              Explore the Conservatory
            </h2>
            <div className="mxd-pills" style={{ marginBottom: '1.25rem' }}>
              {ZONES.map((z) => (
                <button key={z.id} type="button" className="mxd-pill mxd-pill--light" style={zone.id === z.id ? { background: '#4A153B', color: '#FFFFFF', borderColor: '#4A153B' } : undefined} onClick={() => setZone(z)}>
                  {z.name}
                </button>
              ))}
            </div>
            <div className="mxd-card mxd-card--light">
              <span className="mxd-kicker" style={{ color: '#B45309' }}>{zone.cap}</span>
              <h3 style={{ fontFamily: 'var(--f-cormorant)', fontSize: '2rem', fontWeight: 500, marginTop: '0.35rem' }}>{zone.name}</h3>
              <p style={{ marginTop: '0.5rem', opacity: 0.78, lineHeight: 1.65 }}>{zone.detail}</p>
            </div>
          </div>

          <div id="s10-programme">
            <span className="mxd-kicker" style={{ color: '#B45309' }}>FOUR-ACT TIMELINE</span>
            <h2 style={{ fontFamily: 'var(--f-cormorant)', fontSize: 'clamp(2.4rem, 4.8vw, 3.8rem)', fontWeight: 500, marginTop: '0.35rem', marginBottom: '1.25rem' }}>
              Evening Programme
            </h2>
            <div style={{ display: 'grid', gap: '0.85rem' }}>
              {SCHEDULE.map((s) => (
                <div key={s.time} className="mxd-card mxd-card--light" style={{ padding: '1.15rem 1.35rem' }}>
                  <strong style={{ color: '#B45309', fontSize: '0.8rem', letterSpacing: '0.12em' }}>{s.time}</strong>
                  <h3 style={{ fontFamily: 'var(--f-cormorant)', fontSize: '1.5rem', fontWeight: 500, marginTop: '0.15rem' }}>{s.title}</h3>
                  <p style={{ opacity: 0.74, fontSize: '0.88rem', marginTop: '0.2rem' }}>{s.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Patron Pass Tiers + RSVP + Live Personalized Gold e-Invitation Card */}
      <section id="s10-rsvp" className="mxd-sec">
        <div className="mxd-wrap mxd-2col">
          <div>
            <span className="mxd-kicker" style={{ color: '#B45309' }}>INVITATION TIERS</span>
            <h2 style={{ fontFamily: 'var(--f-cormorant)', fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', fontWeight: 500, marginTop: '0.35rem', marginBottom: '1.5rem' }}>
              Select Gala Pass
            </h2>
            <div style={{ display: 'grid', gap: '0.85rem' }}>
              {PASS_TIERS.map((pt) => (
                <div
                  key={pt.id}
                  onClick={() => setTier(pt)}
                  className="mxd-card mxd-card--light"
                  style={{ cursor: 'pointer', padding: '1.25rem', borderColor: tier.id === pt.id ? '#4A153B' : undefined, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}
                >
                  <div>
                    <strong style={{ fontSize: '1.05rem' }}>{pt.label}</strong>
                    <p style={{ fontSize: '0.84rem', opacity: 0.7, marginTop: '0.25rem' }}>{pt.detail}</p>
                  </div>
                  <strong style={{ color: '#4A153B', fontSize: '1.2rem', whiteSpace: 'nowrap' }}>{inr(pt.price)}</strong>
                </div>
              ))}
            </div>

            {/* Live Personalized Gold-Bordered e-Invitation Card */}
            <div style={{ marginTop: '1.5rem', padding: '1.5rem', borderRadius: '20px', background: '#4A153B', color: '#FDF2F8', border: '2px solid #FDE68A', textAlign: 'center' }}>
              <small style={{ color: '#FDE68A', letterSpacing: '0.22em', fontSize: '0.66rem' }}>LIVE PERSONALIZED ADMIT CARD</small>
              <h3 style={{ fontFamily: 'var(--f-cormorant)', fontSize: '2.1rem', fontWeight: 500, marginTop: '0.45rem' }}>
                {guestName.trim() || 'Your Honoured Name'}
              </h3>
              <p style={{ fontSize: '0.84rem', opacity: 0.85, marginTop: '0.3rem' }}>
                {tier.label} · {diet} Dining · 26 Dec 2026
              </p>
            </div>
          </div>

          <form className="mxd-card mxd-card--light" onSubmit={(e) => { e.preventDefault(); setRsvped(true) }}>
            <h3 style={{ fontFamily: 'var(--f-cormorant)', fontSize: '2rem', fontWeight: 500, marginBottom: '1.25rem' }}>
              Guest RSVP Registration
            </h3>
            <label className="mxd-field">
              <span>Guest Full Name (Updates Admit Card Live)</span>
              <input className="mxd-input mxd-input--light" value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder="e.g. Kavya Rao" required />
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
            <div style={{ padding: '0.9rem 1rem', borderRadius: '12px', background: '#FDF2F8', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between' }}>
              <span>{tier.label}</span>
              <strong style={{ color: '#4A153B' }}>{inr(tier.price)}</strong>
            </div>
            <button type="submit" className="mxd-btn mxd-btn--full" style={{ background: '#4A153B', color: '#FDF2F8' }}>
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
