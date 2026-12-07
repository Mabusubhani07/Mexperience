import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, ChevronDown, Gauge, Play, Sparkles, Zap } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import CinematicMediaStage from './CinematicMediaStage'
import HypercarSprintStage from './HypercarSprintStage'

const PAINTS = [
  { id: 'crimson', name: 'Rosso Corsa Crimson', swatch: '#DC2626', filter: 'hue-rotate(0deg) saturate(1.12) contrast(1.06)', delta: 0 },
  { id: 'cobalt', name: 'Electric Sapphire', swatch: '#2563EB', filter: 'hue-rotate(218deg) saturate(1.2) contrast(1.08)', delta: 6.5 },
  { id: 'emerald', name: 'British Racing Emerald', swatch: '#15803D', filter: 'hue-rotate(132deg) saturate(1.05) contrast(1.08)', delta: 8.0 },
  { id: 'obsidian', name: 'Stealth Carbon Matte', swatch: '#27272A', filter: 'saturate(0.14) contrast(1.18) brightness(0.95)', delta: 12.0 },
]

const PACKAGES = [
  { id: 'touring', name: '21" Forged Aero Alloys', delta: 0 },
  { id: 'track', name: '22" Carbon-Ceramic Track Pack', delta: 14.5 },
]

const HOTSPOTS = [
  { id: 'aero', num: '1', x: 30, y: 66, title: 'Active Carbon Aero Splitter', detail: 'Generates 420 kg downforce at 240 km/h with automatic cornering pitch.' },
  { id: 'pack', num: '2', x: 54, y: 52, title: '800V Solid-State Floor Pack', detail: '112 kWh structural battery delivers 640 km certified range and 18-minute DC top-up.' },
  { id: 'brake', num: '3', x: 74, y: 68, title: 'Carbon-Ceramic 6-Piston Brakes', detail: '100–0 km/h stopping distance of 29.8 metres with zero thermal fade on circuit.' },
]

const DRIVE_MODES = [
  { id: 'range', name: 'Grand Tour', power: '620 PS', range: '640 km', torque: 68, aero: 45 },
  { id: 'sport', name: 'Sport Plus', power: '780 PS', range: '520 km', torque: 84, aero: 74 },
  { id: 'track', name: 'Valkyrie Track', power: '980 PS', range: '410 km', torque: 100, aero: 100 },
]

const TECH_SPECS = [
  ['Powertrain & Torque Vectoring', 'Dual permanent-magnet axial-flux motors · 980 PS peak · 1,180 Nm instantaneous wheel torque.'],
  ['Chassis & Aerodynamics', 'Pre-preg carbon monocoque tub · Active hydraulic dampers · Drag coefficient 0.21 Cd.'],
  ['India Charging & Ownership', 'Complimentary 22 kW home wallbox installation, 8-year battery warranty, and pan-India concierge pickup.'],
]

export default function Demo09Automotive({ onNavigatePath }) {
  const [shutterOpen, setShutterOpen] = useState(false)
  const [heroView, setHeroView] = useState('sprint')
  const [paint, setPaint] = useState(PAINTS[0])
  const [pack, setPack] = useState(PACKAGES[0])
  const [lightsOn, setLightsOn] = useState(true)
  const [activeSpot, setActiveSpot] = useState(HOTSPOTS[0])
  const [driveMode, setDriveMode] = useState(DRIVE_MODES[2])
  const [speed, setSpeed] = useState(0)
  const [launching, setLaunching] = useState(false)
  const [openSpec, setOpenSpec] = useState(0)
  const [city, setCity] = useState('Bengaluru Track Lounge')
  const [driver, setDriver] = useState('')
  const [date, setDate] = useState('2026-12-22')
  const [booked, setBooked] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setShutterOpen(true), 200)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!launching) return
    let val = 0
    const id = window.setInterval(() => {
      val += 5
      if (val >= 100) {
        setSpeed(100)
        setLaunching(false)
        window.clearInterval(id)
      } else {
        setSpeed(val)
      }
    }, 55)
    return () => window.clearInterval(id)
  }, [launching])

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
          <a href="#s09-track">Track Dynamics</a>
          <a href="#s09-specs">Tech Sheet</a>
          <a href="#s09-drive">Book Drive</a>
        </div>
        <a href="#s09-drive" className="mxd-btn" style={{ background: '#DC2626', color: '#FFFFFF' }}>
          Book Test Drive
        </a>
      </nav>

      {/* Studio Garage Shutter Reveal + Interactive Hypercar Stage */}
      <header id="s09-studio" className="mxd-sec" style={{ paddingTop: '7.5rem', position: 'relative' }}>
        <div className="mxd-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2rem' }}>
            <div>
              <span className="mxd-kicker" style={{ color: '#DC2626' }}>
                <Sparkles size={13} /> FLAGSHIP ELECTRIC HYPER-GT · INDIA EDITION
              </span>
              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75 }}
                style={{ fontFamily: 'var(--f-syne)', fontSize: 'clamp(3rem, 7.4vw, 6.4rem)', lineHeight: 0.9, fontWeight: 800, marginTop: '0.5rem' }}
              >
                VALKYRIE GT-09
              </motion.h1>
            </div>
            <div style={{ textAlign: 'right' }}>
              <small style={{ display: 'block', opacity: 0.65, fontSize: '0.72rem', letterSpacing: '0.16em' }}>CONFIGURED EX-SHOWROOM</small>
              <strong style={{ fontFamily: 'var(--f-syne)', fontSize: '2.3rem', color: '#DC2626' }}>{priceLabel}</strong>
            </div>
          </div>

          {/* View Toggle: Live Highway Sprint vs Static Studio Engineering Pins */}
          <div className="mxd-pills" style={{ marginBottom: '1rem' }}>
            <button
              type="button"
              className="mxd-pill mxd-pill--light"
              style={heroView === 'sprint' ? { background: '#DC2626', color: '#FFFFFF', borderColor: '#DC2626' } : undefined}
              onClick={() => setHeroView('sprint')}
            >
              Live Highway Sprint (248–318 km/h)
            </button>
            <button
              type="button"
              className="mxd-pill mxd-pill--light"
              style={heroView === 'studio' ? { background: '#18181B', color: '#FFFFFF', borderColor: '#18181B' } : undefined}
              onClick={() => setHeroView('studio')}
            >
              Studio Engineering Hotspots
            </button>
          </div>

          {heroView === 'sprint' ? (
            <HypercarSprintStage paintFilter={paint.filter} lightsOn={lightsOn} />
          ) : (
          <div className="site09__stage">
            <motion.div
              initial={{ y: 0 }}
              animate={{ y: shutterOpen ? '-100%' : 0 }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              style={{ position: 'absolute', inset: 0, background: '#09090B', zIndex: 8, pointerEvents: 'none' }}
            />
            <img
              src="/media/demos/hypercar-studio.jpg"
              alt="Valkyrie GT-09 Electric Hypercar in studio"
              className="site09__car-img"
              style={{
                filter: `${paint.filter} brightness(${lightsOn ? 1.04 : 0.7})`,
                transform: lightsOn ? 'scale(1.02)' : 'scale(1)',
              }}
            />
            <div className="site09__headlight-glow" style={{ opacity: lightsOn ? 1 : 0 }} />

            {HOTSPOTS.map((hs) => (
              <button
                key={hs.id}
                type="button"
                className="s09-hotspot"
                style={{ left: `${hs.x}%`, top: `${hs.y}%`, background: activeSpot.id === hs.id ? '#FFFFFF' : '#DC2626', color: activeSpot.id === hs.id ? '#18181B' : '#FFFFFF' }}
                onClick={() => setActiveSpot(hs)}
                aria-label={hs.title}
              >
                {hs.num}
              </button>
            ))}

            <div style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', display: 'flex', gap: '0.6rem', zIndex: 6, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="mxd-pill"
                style={{ background: lightsOn ? '#FFFFFF' : 'rgba(9,9,11,0.78)', color: lightsOn ? '#09090B' : '#FFFFFF', borderColor: 'rgba(255,255,255,0.3)' }}
                onClick={() => setLightsOn((v) => !v)}
              >
                <Zap size={13} style={{ display: 'inline', marginRight: 5 }} />
                LED Ignition: {lightsOn ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                className="mxd-pill"
                style={{ background: '#DC2626', color: '#FFFFFF', borderColor: '#DC2626' }}
                onClick={() => {
                  setSpeed(0)
                  setLaunching(true)
                }}
              >
                <Play size={12} style={{ display: 'inline', marginRight: 5 }} />
                Launch 0–100 ({speed} km/h)
              </button>
            </div>

            <div style={{ position: 'absolute', bottom: '1.25rem', left: '1.25rem', right: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.85rem', padding: '0.95rem 1.35rem', borderRadius: '16px', background: 'rgba(9,9,11,0.82)', backdropFilter: 'blur(12px)', color: '#F8FAFC', border: '1px solid rgba(255,255,255,0.14)', zIndex: 6 }}>
              <div>
                <small style={{ color: '#F87171', fontSize: '0.68rem', letterSpacing: '0.14em', fontWeight: 700 }}>PIN 0{activeSpot.num} · {activeSpot.title.toUpperCase()}</small>
                <div style={{ fontSize: '0.86rem', opacity: 0.88, marginTop: '0.15rem' }}>{activeSpot.detail}</div>
              </div>
              <div className="s09-speedo">
                <strong style={{ fontSize: '1.85rem', color: '#EF4444' }}>{speed}</strong>
                <small style={{ opacity: 0.7 }}>KM/H {speed === 100 ? '· 2.20s!' : ''}</small>
              </div>
            </div>
          </div>
          )}

          {/* Paint & Track Package Controls */}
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
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', borderColor: paint.id === p.id ? '#18181B' : 'rgba(24,24,27,0.2)', background: paint.id === p.id ? '#18181B' : 'transparent', color: paint.id === p.id ? '#FFFFFF' : '#18181B' }}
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
                  <button key={pk.id} type="button" className="mxd-pill mxd-pill--light" style={pack.id === pk.id ? { background: '#DC2626', borderColor: '#DC2626', color: '#FFFFFF' } : undefined} onClick={() => setPack(pk)}>
                    {pk.name} {pk.delta > 0 ? `(+₹${pk.delta}L)` : '(Included)'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Real Looping Motorsport Driving Video + Live Drive Mode Telemetry Switcher */}
      <section id="s09-track" className="mxd-sec" style={{ background: '#F3F4F6' }}>
        <div className="mxd-wrap mxd-2col" style={{ alignItems: 'center' }}>
          <div>
            <span className="mxd-kicker" style={{ color: '#DC2626' }}>DYNAMIC DRIVE MODES</span>
            <h2 style={{ fontFamily: 'var(--f-syne)', fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)', marginTop: '0.4rem' }}>
              Engineered For Real Tarmac
            </h2>

            <div className="mxd-pills" style={{ marginTop: '1.25rem', marginBottom: '1.5rem' }}>
              {DRIVE_MODES.map((dm) => (
                <button
                  key={dm.id}
                  type="button"
                  className="mxd-pill mxd-pill--light"
                  style={driveMode.id === dm.id ? { background: '#18181B', color: '#FFFFFF', borderColor: '#18181B' } : undefined}
                  onClick={() => setDriveMode(dm)}
                >
                  {dm.name}
                </button>
              ))}
            </div>

            <div className="mxd-card mxd-card--light" style={{ display: 'grid', gap: '0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Output / Range</span>
                <strong style={{ color: '#DC2626' }}>{driveMode.power} · {driveMode.range}</strong>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.35rem' }}>
                  <span>Torque Vectoring Response</span><strong>{driveMode.torque}%</strong>
                </div>
                <div style={{ height: 8, borderRadius: 999, background: '#E5E7EB', overflow: 'hidden' }}>
                  <div style={{ width: `${driveMode.torque}%`, height: '100%', background: '#DC2626', transition: 'width 0.4s ease' }} />
                </div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.35rem' }}>
                  <span>Active Rear Aero Downforce</span><strong>{driveMode.aero}%</strong>
                </div>
                <div style={{ height: 8, borderRadius: 999, background: '#E5E7EB', overflow: 'hidden' }}>
                  <div style={{ width: `${driveMode.aero}%`, height: '100%', background: '#18181B', transition: 'width 0.4s ease' }} />
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '1.25rem' }}>
            <HypercarSprintStage paintFilter={paint.filter} lightsOn={lightsOn} />
            <CinematicMediaStage
              videoSrc="/media/commercials/02-automotive.mp4"
              expectedFile="02-automotive.mp4"
              poster="/media/demos/hypercar-studio.jpg"
              alt="Valkyrie GT-09 studio hypercar"
              badge="02-AUTOMOTIVE.MP4 · OPTIONAL CUSTOM FILM SLOT"
              aspect="16/7.5"
              scrollScrub
            />
          </div>
        </div>
      </section>

      {/* Expandable Tech Sheet + Private Track Drive Booking */}
      <section id="s09-specs" className="mxd-sec" style={{ background: '#18181B', color: '#F6F7FA' }}>
        <div className="mxd-wrap">
          <div className="mxd-4col" style={{ marginBottom: '3rem' }}>
            {[
              ['980 PS', 'Dual-Motor Peak Output'],
              ['2.2 sec', '0–100 km/h Launch'],
              ['640 km', 'Certified Touring Range'],
              ['18 min', '800V 10–80% DC Charge'],
            ].map(([val, label]) => (
              <div key={label} className="mxd-card" style={{ textAlign: 'center' }}>
                <strong style={{ fontFamily: 'var(--f-syne)', fontSize: 'clamp(2rem, 3.6vw, 2.8rem)', color: '#EF4444' }}>{val}</strong>
                <div style={{ fontSize: '0.82rem', opacity: 0.72, marginTop: '0.35rem' }}>{label}</div>
              </div>
            ))}
          </div>

          <div id="s09-drive" className="mxd-2col">
            <div>
              <span className="mxd-kicker" style={{ color: '#EF4444' }}>ENGINEERING DOSSIER</span>
              <h2 style={{ fontFamily: 'var(--f-syne)', fontSize: 'clamp(2rem, 4vw, 3.2rem)', marginTop: '0.35rem', marginBottom: '1.5rem' }}>
                Technical Specifications
              </h2>
              <div className="mxd-accordion">
                {TECH_SPECS.map(([title, copy], idx) => (
                  <div key={title} className="mxd-acc-item mxd-acc-item--dark">
                    <button type="button" className="mxd-acc-trigger" onClick={() => setOpenSpec(openSpec === idx ? -1 : idx)}>
                      <span>{title}</span>
                      <ChevronDown size={16} style={{ transform: openSpec === idx ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }} />
                    </button>
                    {openSpec === idx && <div className="mxd-acc-body">{copy}</div>}
                  </div>
                ))}
              </div>
            </div>

            <form className="mxd-card" onSubmit={(e) => { e.preventDefault(); setBooked(true) }}>
              <span className="mxd-kicker" style={{ color: '#EF4444' }}>INDIA TRACK LOUNGES</span>
              <h3 style={{ fontFamily: 'var(--f-syne)', fontSize: '1.55rem', marginTop: '0.35rem', marginBottom: '1.25rem' }}>
                Book Private Test Drive
              </h3>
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
              <button type="submit" className="mxd-btn mxd-btn--full" style={{ background: '#EF4444', color: '#FFFFFF' }}>
                Reserve Demo Test Drive ({priceLabel})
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
