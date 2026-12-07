import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Gauge, Sparkles, Zap } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'

const PAINTS = [
  { id: 'crimson', name: 'Rosso Corsa Crimson', swatch: '#D92626', filter: 'hue-rotate(0deg) saturate(1.12) contrast(1.06)', delta: 0 },
  { id: 'cobalt', name: 'Electric Sapphire', swatch: '#2563EB', filter: 'hue-rotate(218deg) saturate(1.2) contrast(1.08)', delta: 6.5 },
  { id: 'emerald', name: 'British Racing Emerald', swatch: '#15803D', filter: 'hue-rotate(132deg) saturate(1.05) contrast(1.08)', delta: 8.0 },
  { id: 'obsidian', name: 'Stealth Carbon Matte', swatch: '#27272A', filter: 'saturate(0.14) contrast(1.18) brightness(0.95)', delta: 12.0 },
]

const PACKAGES = [
  { id: 'touring', name: '21" Forged Aero Alloys', delta: 0 },
  { id: 'track', name: '22" Carbon-Ceramic Track Pack', delta: 14.5 },
]

export default function Demo09Automotive({ onNavigatePath }) {
  const [paint, setPaint] = useState(PAINTS[0])
  const [pack, setPack] = useState(PACKAGES[0])
  const [lightsOn, setLightsOn] = useState(true)
  const [city, setCity] = useState('Bengaluru Track Lounge')
  const [driver, setDriver] = useState('')
  const [date, setDate] = useState('2026-12-22')
  const [booked, setBooked] = useState(false)

  const totalLakhs = 245 + paint.delta + pack.delta
  const priceLabel = `₹${(totalLakhs / 100).toFixed(2)} Cr`

  return (
    <div className="mxd site09">
      <DemoBackPill onNavigatePath={onNavigatePath} light />

      <nav className="mxd-nav mxd-nav--light" style={{ background: 'rgba(229,231,235,0.92)', color: '#18181B' }}>
        <div className="mxd-nav__brand">
          <Gauge size={18} color="#DC2626" />
          <span>VALKYRIE MOTOR INDIA</span>
        </div>
        <div className="mxd-nav__links">
          <a href="#s09-studio">Studio Configurator</a>
          <a href="#s09-track">Live Track Reel</a>
          <a href="#s09-specs">Telemetry</a>
          <a href="#s09-drive">Track Drive</a>
        </div>
        <a href="#s09-drive" className="mxd-btn" style={{ background: '#DC2626', color: '#FFFFFF' }}>
          Book Test Drive
        </a>
      </nav>

      {/* Studio Hypercar Reveal & Real-Time Finish Configurator */}
      <header id="s09-studio" className="mxd-sec" style={{ paddingTop: '7.5rem' }}>
        <div className="mxd-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2rem' }}>
            <div>
              <span className="mxd-kicker" style={{ color: '#EF4438' }}>
                <Sparkles size={13} /> FLAGSHIP ELECTRIC HYPER-GT · INDIA EDITION
              </span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                style={{ fontFamily: 'var(--f-syne)', fontSize: 'clamp(3rem, 7.2vw, 6.2rem)', lineHeight: 0.92, fontWeight: 800, marginTop: '0.5rem' }}
              >
                VALKYRIE GT-09
              </motion.h1>
            </div>
            <div style={{ textAlign: 'right' }}>
              <small style={{ display: 'block', opacity: 0.6, fontSize: '0.72rem', letterSpacing: '0.16em' }}>CONFIGURED EX-SHOWROOM</small>
              <strong style={{ fontFamily: 'var(--f-syne)', fontSize: '2.2rem', color: '#EF4438' }}>{priceLabel}</strong>
            </div>
          </div>

          {/* Real Commercial Studio Hypercar Stage */}
          <div className="site09__stage">
            <img
              src="/media/demos/hypercar-studio.jpg"
              alt="Valkyrie GT-09 Electric Hypercar in dark studio"
              className="site09__car-img"
              style={{
                filter: `${paint.filter} brightness(${lightsOn ? 1.04 : 0.72})`,
                transform: lightsOn ? 'scale(1.02)' : 'scale(1)',
              }}
            />
            <div className="site09__headlight-glow" style={{ opacity: lightsOn ? 1 : 0 }} />

            <div style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', display: 'flex', gap: '0.6rem', zIndex: 4 }}>
              <button
                type="button"
                className="mxd-pill"
                style={{
                  background: lightsOn ? '#FFFFFF' : 'rgba(5,5,7,0.78)',
                  color: lightsOn ? '#050507' : '#FFFFFF',
                  borderColor: 'rgba(255,255,255,0.3)',
                }}
                onClick={() => setLightsOn((v) => !v)}
              >
                <Zap size={13} style={{ display: 'inline', marginRight: 5 }} />
                LED Headlights: {lightsOn ? 'ON' : 'OFF'}
              </button>
            </div>

            <div style={{ position: 'absolute', bottom: '1.25rem', left: '1.25rem', right: '1.25rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', padding: '0.9rem 1.25rem', borderRadius: '16px', background: 'rgba(5,5,7,0.78)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.12)' }}>
              <span>Finish: <strong>{paint.name}</strong></span>
              <span>Spec: <strong>{pack.name}</strong></span>
              <span style={{ color: '#EF4438', fontWeight: 700 }}>980 PS · AWD Torque Vectoring</span>
            </div>
          </div>

          {/* Paint & Track Package Controls on Metallic Titanium Cards */}
          <div className="mxd-2col" style={{ marginTop: '2rem' }}>
            <div className="mxd-card mxd-card--light">
              <span className="mxd-kicker" style={{ color: '#DC2626', marginBottom: '0.85rem' }}>
                EXTERIOR STUDIO FINISH ({paint.name})
              </span>
              <div className="mxd-pills">
                {PAINTS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className="mxd-pill mxd-pill--light"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      borderColor: paint.id === p.id ? '#18181B' : 'rgba(24,24,27,0.2)',
                      background: paint.id === p.id ? '#18181B' : 'transparent',
                      color: paint.id === p.id ? '#FFFFFF' : '#18181B',
                    }}
                    onClick={() => setPaint(p)}
                  >
                    <span style={{ width: 12, height: 12, borderRadius: '999px', background: p.swatch, display: 'inline-block' }} />
                    {p.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="mxd-card mxd-card--light">
              <span className="mxd-kicker" style={{ color: '#DC2626', marginBottom: '0.85rem' }}>
                WHEEL &amp; BRAKE PACKAGE
              </span>
              <div className="mxd-pills">
                {PACKAGES.map((pk) => (
                  <button
                    key={pk.id}
                    type="button"
                    className="mxd-pill mxd-pill--light"
                    style={pack.id === pk.id ? { background: '#DC2626', borderColor: '#DC2626', color: '#FFFFFF' } : undefined}
                    onClick={() => setPack(pk)}
                  >
                    {pk.name} {pk.delta > 0 ? `(+₹${pk.delta}L)` : '(Included)'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Real Looping Motorsport Driving Video */}
      <section id="s09-track" className="mxd-sec" style={{ background: '#F3F4F6' }}>
        <div className="mxd-wrap mxd-2col" style={{ alignItems: 'center' }}>
          <div>
            <span className="mxd-kicker" style={{ color: '#DC2626' }}>ALPINE &amp; CIRCUIT HERITAGE</span>
            <h2 style={{ fontFamily: 'var(--f-syne)', fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)', marginTop: '0.4rem' }}>
              Engineered For Real Tarmac
            </h2>
            <p style={{ marginTop: '0.85rem', opacity: 0.76, lineHeight: 1.7 }}>
              Active carbon rear aero, torque-vectored cornering, and regenerative ceramic brakes
              validated across mountain passes and full-speed circuits.
            </p>
          </div>
          <div className="mxd-video-stage" style={{ aspectRatio: '16/9' }}>
            <span className="mxd-video-badge"><i /> ON-TRACK MOTION REEL</span>
            <video autoPlay loop muted playsInline poster="/media/demos/hypercar-studio.jpg">
              <source src="/media/videos/car-drive.webm" type="video/webm" />
            </video>
          </div>
        </div>
      </section>

      {/* Performance Telemetry & Private Track Drive */}
      <section id="s09-specs" className="mxd-sec" style={{ background: '#18181B', color: '#F6F7FA' }}>
        <div className="mxd-wrap">
          <div className="mxd-4col" style={{ marginBottom: '3.5rem' }}>
            {[
              ['980 PS', 'Dual-Motor Peak Output'],
              ['2.2 sec', '0–100 km/h Launch'],
              ['640 km', 'Certified Touring Range'],
              ['18 min', '800V 10–80% DC Charge'],
            ].map(([val, label]) => (
              <div key={label} className="mxd-card" style={{ textAlign: 'center' }}>
                <strong style={{ fontFamily: 'var(--f-syne)', fontSize: 'clamp(2rem, 3.6vw, 2.8rem)', color: '#EF4438' }}>
                  {val}
                </strong>
                <div style={{ fontSize: '0.82rem', opacity: 0.72, marginTop: '0.35rem' }}>{label}</div>
              </div>
            ))}
          </div>

          <div id="s09-drive" className="mxd-2col" style={{ alignItems: 'center' }}>
            <div>
              <span className="mxd-kicker" style={{ color: '#EF4438' }}>PRIVATE TRACK EXPERIENCE</span>
              <h2 style={{ fontFamily: 'var(--f-syne)', fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)', marginTop: '0.4rem' }}>
                Reserve Your Test Drive
              </h2>
              <p style={{ marginTop: '0.85rem', opacity: 0.76, lineHeight: 1.7, maxWidth: '46ch' }}>
                Experience the Valkyrie GT-09 ({paint.name} · {priceLabel}) with our factory driving
                instructor at dedicated lounges in Bengaluru, Mumbai, or Buddh International Circuit.
              </p>
            </div>

            <form
              className="mxd-card"
              onSubmit={(e) => {
                e.preventDefault()
                setBooked(true)
              }}
            >
              <label className="mxd-field">
                <span>Driver Full Name</span>
                <input className="mxd-input" value={driver} onChange={(e) => setDriver(e.target.value)} placeholder="e.g. Siddharth Malhotra" required />
              </label>
              <div className="mxd-field-grid">
                <label className="mxd-field">
                  <span>Showroom / Circuit</span>
                  <select className="mxd-select" value={city} onChange={(e) => setCity(e.target.value)}>
                    <option>Bengaluru Track Lounge</option>
                    <option>Mumbai Worli Atelier</option>
                    <option>Buddh International Circuit, NCR</option>
                  </select>
                </label>
                <label className="mxd-field">
                  <span>Preferred Date</span>
                  <input type="date" className="mxd-input" value={date} onChange={(e) => setDate(e.target.value)} />
                </label>
              </div>
              <button type="submit" className="mxd-btn mxd-btn--full" style={{ background: '#EF4438', color: '#FFFFFF' }}>
                Book Private Test Drive (Demo)
              </button>
              {booked && (
                <div className="mxd-toast">
                  <CheckCircle2 size={18} color="#22C55E" />
                  <span>Track drive reserved for {driver || 'Driver'} at {city} on {date} ({paint.name}).</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      <DemoStudioCredit brandName="Valkyrie Motor India" onNavigatePath={onNavigatePath} />
    </div>
  )
}
