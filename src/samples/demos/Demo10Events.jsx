import { useEffect, useState } from 'react'
import { CheckCircle2, MailOpen, Sparkles } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import { CircularStamp, ScrollDrawPath, ScrollZTunnel } from './MotionPrimitives'

const SCHEDULE = [
  { time: '18:00', title: 'Candlelit Courtyard Reception', detail: 'String quartet welcome & botanical aperitifs.' },
  { time: '19:30', title: 'Keynote & Cultural Showcase', detail: 'Main Pavilion evening presentation.' },
  { time: '21:00', title: 'Gala Tasting Dinner', detail: 'Five-course plated seasonal celebration.' },
]

const VENUE_CARDS = [
  { title: 'The Glass Conservatory', tag: '18:00 · ARRIVAL', image: '/media/india-alleppey-sunset.webp' },
  { title: 'Lantern Reflection Pool', tag: '19:30 · SHOWCASE', image: '/media/india-udaipur-pichola.webp' },
  { title: 'Sandstone Banquet Hall', tag: '21:00 · TASTING', image: '/media/india-diya-light.webp' },
  { title: 'Midnight Jazz Terrace', tag: '23:00 · AFTERPARTY', image: '/media/india-jaisalmer-cinema.webp' },
]

export default function Demo10Events({ onNavigatePath }) {
  const [inviteOpen, setInviteOpen] = useState(false)
  const [countdown, setCountdown] = useState({ d: 28, h: 11, m: 40, s: 12 })
  const [guestName, setGuestName] = useState('')
  const [attending, setAttending] = useState('Joyfully Accepts')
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
    <div className="mxdemo mxdemo-10">
      <DemoBackPill onNavigatePath={onNavigatePath} light />
      <nav className="mxdemo-nav is-light">
        <div className="mxdemo-logo">
          <Sparkles size={17} color="#C28E5C" />
          <span>LUMINA GALA</span>
        </div>
        <div className="mxdemo-nav__links">
          <a href="#d10-schedule">Programme</a>
          <a href="#d10-rsvp">RSVP</a>
        </div>
      </nav>

      {/* Interactive 3D Folded Invitation Opening */}
      <section className="mxdemo-sec" style={{ paddingTop: '6.5rem' }}>
        <div className="mxs-container mxdemo-10__invite-wrap">
          <div className={`mxdemo-10__envelope ${inviteOpen ? 'is-open' : ''}`}>
            <div className="mxdemo-10__flap" />
            <div className="mxdemo-10__card">
              <span className="mxdemo-kicker" style={{ color: '#C28E5C' }}>
                YOU ARE CORDIALLY INVITED · 2026 ANNUAL GALA
              </span>
              <h1>Lumina Heritage Evening</h1>
              <p>Saturday, 26 December 2026 · The Courtyard Conservatory, Bengaluru</p>
              <button
                type="button"
                className="mxdemo-btn"
                style={{ marginTop: '1.1rem', background: '#241B20', color: '#FAF5EE' }}
                onClick={() => setInviteOpen((v) => !v)}
              >
                <MailOpen size={15} />
                <span>{inviteOpen ? 'Fold Invitation' : 'Break Wax Seal & Open'}</span>
              </button>
              <div style={{ marginTop: '1.25rem' }}>
                <CircularStamp text="LUMINA GALA • BLACK TIE • DEC 26 • " color="#C28E5C" size={88} />
              </div>
            </div>
          </div>

          <div className="mxdemo-10__countdown">
            {[
              ['DAYS', countdown.d],
              ['HOURS', countdown.h],
              ['MIN', countdown.m],
              ['SEC', countdown.s],
            ].map(([label, val]) => (
              <div key={label} className="mxdemo-panel is-light" style={{ textAlign: 'center' }}>
                <strong style={{ fontSize: '1.8rem', color: '#C28E5C' }}>
                  {String(val).padStart(2, '0')}
                </strong>
                <small style={{ display: 'block', opacity: 0.65 }}>{label}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Z-Depth Venue Preview Tunnel */}
      <ScrollZTunnel
        eyebrow="THE CONSERVATORY GROUNDS"
        emblemLabel="SCROLL TO EVENING PROGRAMME"
        accent="#C28E5C"
        bg="#140F12"
        cards={VENUE_CARDS}
      />

      {/* Scroll-Drawn Gilded Evening Ribbon */}
      <ScrollDrawPath
        eyebrow="EVENING CHOREOGRAPHY"
        heading="Three Acts Under Candlelight"
        strokeColor="#C28E5C"
        nodeBg="#241B20"
        nodeText="#FAF5EE"
        theme="light"
        steps={SCHEDULE.map((s, i) => ({ num: `0${i + 1}`, title: `${s.time} · ${s.title}`, desc: s.detail }))}
      />

      <section id="d10-schedule" className="mxdemo-sec mxdemo-sec--warm">
        <div className="mxs-container mxdemo-2col">
          <div>
            <span className="mxdemo-kicker" style={{ color: '#C28E5C' }}>EVENING TIMELINE</span>
            <h2>Event Programme</h2>
            <div className="mxdemo-history-list" style={{ marginTop: '1.25rem' }}>
              {SCHEDULE.map((s) => (
                <div key={s.time} className="mxdemo-panel is-light">
                  <strong style={{ color: '#C28E5C' }}>{s.time}</strong>
                  <h3 style={{ marginTop: '0.2rem' }}>{s.title}</h3>
                  <p style={{ opacity: 0.74, fontSize: '0.9rem' }}>{s.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <form
            id="d10-rsvp"
            className="mxdemo-panel is-light"
            onSubmit={(e) => {
              e.preventDefault()
              setRsvped(true)
            }}
          >
            <h3>Guest RSVP Registration</h3>
            <input
              className="mxdemo-input is-light"
              placeholder="Guest Full Name"
              value={guestName}
              onChange={(e) => {
                setGuestName(e.target.value)
                setRsvped(false)
              }}
              required
            />
            <select
              className="mxdemo-input is-light"
              value={attending}
              onChange={(e) => setAttending(e.target.value)}
            >
              <option>Joyfully Accepts</option>
              <option>Accepts + 1 Guest</option>
              <option>Regretfully Declines</option>
            </select>
            <input className="mxdemo-input is-light" placeholder="Dietary Notes (Optional)" />
            <button type="submit" className="mxdemo-btn" style={{ width: '100%', background: '#C28E5C', color: '#fff', justifyContent: 'center' }}>
              Submit Demo RSVP
            </button>
            {rsvped ? (
              <div className="mxdemo-toast is-light">
                <CheckCircle2 size={15} />
                <span>RSVP recorded for {guestName || 'Guest'} — {attending}.</span>
              </div>
            ) : null}
          </form>
        </div>
      </section>

      <DemoStudioCredit brandName="Lumina Gala" onNavigatePath={onNavigatePath} light />
    </div>
  )
}
