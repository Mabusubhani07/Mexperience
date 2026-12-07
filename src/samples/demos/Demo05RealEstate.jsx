import { useState } from 'react'
import { motion } from 'framer-motion'
import { Building2, CheckCircle2, Compass, Home, MapPin, Sparkles } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'

const PROPERTIES = [
  {
    id: 'cantilever',
    name: 'Cantilever Glass Residence IV',
    city: 'Sadashivanagar, Bengaluru',
    type: 'Villa',
    beds: 5,
    area: '6,800 sq.ft',
    price: '₹14.5 Cr',
    image: '/media/demos/modern-villa.jpg',
  },
  {
    id: 'courtyard',
    name: 'Assagao Limestone Estate',
    city: 'North Goa',
    type: 'Estate',
    beds: 6,
    area: '8,400 sq.ft',
    price: '₹18.2 Cr',
    image: '/media/demos/luxury-resort.jpg',
  },
  {
    id: 'skyline',
    name: 'Seaface Monolith Penthouse',
    city: 'Worli, Mumbai',
    type: 'Penthouse',
    beds: 4,
    area: '5,200 sq.ft',
    price: '₹24.0 Cr',
    image: '/media/india-mumbai-evening.webp',
  },
]

const BLUEPRINT_LEVELS = [
  {
    level: 'Ground Pavilion',
    sqft: '3,450 sq.ft',
    rooms: [
      { id: 'r1', name: 'Double-Height Living Gallery', dim: '11.2m × 7.4m', note: 'Honed travertine acoustic wall', x: 18, y: 24, w: 38, h: 40 },
      { id: 'r2', name: 'Cantilever Infinity Pool', dim: '18.0m × 4.2m', note: 'Heated basalt stone edge', x: 18, y: 68, w: 64, h: 20 },
      { id: 'r3', name: 'Show & Service Kitchens', dim: '6.8m × 5.2m', note: 'Brushed bronze cabinetry', x: 60, y: 24, w: 22, h: 40 },
    ],
  },
  {
    level: 'Upper Sanctuary',
    sqft: '2,650 sq.ft',
    rooms: [
      { id: 'r4', name: 'Primary Horizon Suite', dim: '8.4m × 6.2m', note: '270° frameless valley glass', x: 18, y: 22, w: 42, h: 48 },
      { id: 'r5', name: 'Architectural Study', dim: '5.5m × 4.6m', note: 'North daylight skylight', x: 64, y: 22, w: 20, h: 30 },
      { id: 'r6', name: 'Two Guest Suites', dim: '5.2m × 4.4m each', note: 'Planted private decks', x: 64, y: 56, w: 20, h: 30 },
    ],
  },
]

export default function Demo05RealEstate({ onNavigatePath }) {
  const [filter, setFilter] = useState('All')
  const [selectedProp, setSelectedProp] = useState(PROPERTIES[0])
  const [levelIdx, setLevelIdx] = useState(0)
  const [activeRoom, setActiveRoom] = useState(BLUEPRINT_LEVELS[0].rooms[0])
  const [visitor, setVisitor] = useState('')
  const [date, setDate] = useState('2026-11-20')
  const [downPct, setDownPct] = useState(25)
  const [tenureYr, setTenureYr] = useState(15)
  const [sent, setSent] = useState(false)

  const propCr = selectedProp.id === 'skyline' ? 24 : selectedProp.id === 'courtyard' ? 18.2 : 14.5
  const loanLakhs = Math.round(propCr * 100 * (1 - downPct / 100))
  const rMonth = 0.086 / 12
  const nMonths = tenureYr * 12
  const emiLakhs = ((loanLakhs * rMonth * Math.pow(1 + rMonth, nMonths)) / (Math.pow(1 + rMonth, nMonths) - 1)).toFixed(2)

  const list = filter === 'All' ? PROPERTIES : PROPERTIES.filter((p) => p.type === filter)
  const level = BLUEPRINT_LEVELS[levelIdx]

  return (
    <div className="mxd site05">
      <DemoBackPill onNavigatePath={onNavigatePath} light />

      <nav className="mxd-nav mxd-nav--light" style={{ background: 'rgba(239,242,245,0.92)', color: '#1E293B' }}>
        <div className="mxd-nav__brand">
          <Building2 size={18} color="#4D7C0F" />
          <span>VERDANT ESTATES INDIA</span>
        </div>
        <div className="mxd-nav__links">
          <a href="#s05-portfolio">Residences</a>
          <a href="#s05-blueprint">Floor Plans</a>
          <a href="#s05-emi">EMI Calculator</a>
          <a href="#s05-tour">Private Viewing</a>
        </div>
        <a href="#s05-tour" className="mxd-btn" style={{ background: '#1E293B', color: '#FFFFFF' }}>
          Schedule Visit
        </a>
      </nav>

      {/* Architectural Editorial Split Hero with Real Modern Villa Photography */}
      <header className="mxd-sec" style={{ paddingTop: '7.5rem' }}>
        <div className="mxd-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '2rem', marginBottom: '2.5rem' }}>
            <div>
              <span className="mxd-kicker" style={{ color: '#8E6E4E' }}>
                <Sparkles size={13} /> BENGALURU · GOA · MUMBAI · ARCHITECTURAL RESIDENCES
              </span>
              <h1 style={{ fontFamily: 'var(--f-cormorant)', fontSize: 'clamp(3.2rem, 7.2vw, 6.4rem)', lineHeight: 0.94, fontWeight: 500, marginTop: '0.5rem' }}>
                Monolithic Calm.
                <br />
                <em style={{ color: '#8E6E4E' }}>Sculpted in Light.</em>
              </h1>
            </div>
            <p style={{ maxWidth: '40ch', lineHeight: 1.7, opacity: 0.78 }}>
              Bespoke glass, limestone, and timber residences engineered for Indian climate and quiet
              horizon living. Residences from ₹14.5 Cr.
            </p>
          </div>

          <motion.div
            initial={{ clipPath: 'inset(12% 0% 12% 0% round 24px)', opacity: 0.7 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0% round 24px)', opacity: 1 }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'relative', aspectRatio: '16/8.2', overflow: 'hidden', borderRadius: '24px', boxShadow: '0 36px 80px -36px rgba(26,33,29,0.4)' }}
          >
            <img src="/media/demos/modern-villa.jpg" alt="Cantilever Glass Residence IV" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 'auto 1.5rem 1.5rem 1.5rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', padding: '1rem 1.35rem', borderRadius: '16px', background: 'rgba(26,33,29,0.78)', backdropFilter: 'blur(12px)', color: '#F2EFE9' }}>
              <div>
                <small style={{ opacity: 0.7, letterSpacing: '0.14em' }}>FLAGSHIP RELEASE</small>
                <strong style={{ display: 'block', fontSize: '1.1rem' }}>Cantilever Glass Residence IV · Sadashivanagar</strong>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <span>6,800 sq.ft · 5 Bed</span>
                <strong style={{ color: '#E2C39B', fontSize: '1.25rem' }}>₹14.5 Cr</strong>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Property Portfolio */}
      <section id="s05-portfolio" className="mxd-sec" style={{ background: '#E2E8F0' }}>
        <div className="mxd-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2.25rem' }}>
            <div>
              <span className="mxd-kicker" style={{ color: '#8E6E4E' }}>AVAILABLE PORTFOLIO</span>
              <h2 style={{ fontFamily: 'var(--f-cormorant)', fontSize: 'clamp(2.4rem, 5vw, 4rem)', fontWeight: 500, marginTop: '0.35rem' }}>
                Curated Residences
              </h2>
            </div>
            <div className="mxd-pills">
              {['All', 'Villa', 'Estate', 'Penthouse'].map((t) => (
                <button
                  key={t}
                  type="button"
                  className="mxd-pill mxd-pill--light"
                  style={filter === t ? { background: '#1A211D', color: '#F2EFE9', borderColor: '#1A211D' } : undefined}
                  onClick={() => setFilter(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="mxd-3col">
            {list.map((prop) => {
              const active = selectedProp.id === prop.id
              return (
                <article
                  key={prop.id}
                  className="mxd-card mxd-card--light"
                  onClick={() => setSelectedProp(prop)}
                  style={{ cursor: 'pointer', borderColor: active ? '#8E6E4E' : undefined }}
                >
                  <div style={{ aspectRatio: '16/10', borderRadius: '14px', overflow: 'hidden', marginBottom: '1.1rem' }}>
                    <img src={prop.image} alt={prop.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <span className="mxd-kicker" style={{ color: '#8E6E4E' }}>
                    <MapPin size={12} /> {prop.city}
                  </span>
                  <h3 style={{ fontSize: '1.25rem', marginTop: '0.4rem' }}>{prop.name}</h3>
                  <p style={{ opacity: 0.68, fontSize: '0.88rem', marginTop: '0.3rem' }}>
                    {prop.beds} Bedrooms · {prop.area} · {prop.type}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.1rem', paddingTop: '0.9rem', borderTop: '1px solid rgba(26,33,29,0.09)' }}>
                    <strong style={{ fontSize: '1.3rem', color: '#1A211D' }}>{prop.price}</strong>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#8E6E4E' }}>
                      {active ? 'Selected ✓' : 'Select →'}
                    </span>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Interactive Architectural SVG Floor Plan Explorer */}
      <section id="s05-blueprint" className="mxd-sec">
        <div className="mxd-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2rem' }}>
            <div>
              <span className="mxd-kicker" style={{ color: '#8E6E4E' }}>
                <Compass size={13} /> INTERACTIVE ARCHITECTURAL BLUEPRINT
              </span>
              <h2 style={{ fontFamily: 'var(--f-cormorant)', fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)', fontWeight: 500, marginTop: '0.35rem' }}>
                {selectedProp.name}
              </h2>
            </div>
            <div className="mxd-pills">
              {BLUEPRINT_LEVELS.map((lv, idx) => (
                <button
                  key={lv.level}
                  type="button"
                  className="mxd-pill mxd-pill--light"
                  style={levelIdx === idx ? { background: '#8E6E4E', color: '#FFFFFF', borderColor: '#8E6E4E' } : undefined}
                  onClick={() => {
                    setLevelIdx(idx)
                    setActiveRoom(lv.rooms[0])
                  }}
                >
                  {lv.level} ({lv.sqft})
                </button>
              ))}
            </div>
          </div>

          <div className="site05__blueprint mxd-2col" style={{ alignItems: 'center' }}>
            <svg viewBox="0 0 100 100" style={{ width: '100%', maxHeight: '360px', borderRadius: '14px', background: '#0E1512', border: '1px solid rgba(255,255,255,0.1)' }}>
              {level.rooms.map((r) => {
                const isSel = activeRoom.id === r.id
                return (
                  <g
                    key={r.id}
                    onClick={() => setActiveRoom(r)}
                    style={{ cursor: 'pointer' }}
                  >
                    <rect
                      x={r.x}
                      y={r.y}
                      width={r.w}
                      height={r.h}
                      rx="2"
                      fill={isSel ? 'rgba(226,195,155,0.28)' : 'rgba(255,255,255,0.05)'}
                      stroke={isSel ? '#E2C39B' : 'rgba(255,255,255,0.35)'}
                      strokeWidth={isSel ? '1.1' : '0.6'}
                    />
                    <text
                      x={r.x + r.w / 2}
                      y={r.y + r.h / 2}
                      textAnchor="middle"
                      fill="#F2EFE9"
                      fontSize="3.2"
                      fontWeight="600"
                    >
                      {r.name.split(' ')[0]}
                    </text>
                  </g>
                )
              })}
            </svg>

            <div>
              <span className="mxd-kicker" style={{ color: '#E2C39B' }}>CLICK ANY ROOM ON BLUEPRINT</span>
              <h3 style={{ fontFamily: 'var(--f-cormorant)', fontSize: '2.4rem', marginTop: '0.5rem' }}>{activeRoom.name}</h3>
              <p style={{ fontSize: '1.15rem', color: '#E2C39B', fontWeight: 700, marginTop: '0.4rem' }}>{activeRoom.dim}</p>
              <p style={{ marginTop: '0.65rem', opacity: 0.78, lineHeight: 1.65 }}>{activeRoom.note}</p>

              <div style={{ display: 'grid', gap: '0.6rem', marginTop: '1.5rem' }}>
                {level.rooms.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setActiveRoom(r)}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '0.75rem 1rem',
                      borderRadius: '12px',
                      border: activeRoom.id === r.id ? '1px solid #E2C39B' : '1px solid rgba(255,255,255,0.12)',
                      background: activeRoom.id === r.id ? 'rgba(226,195,155,0.14)' : 'transparent',
                      color: '#F2EFE9',
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                      fontSize: '0.86rem',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}><Home size={14} color="#E2C39B" /> {r.name}</span>
                    <span>{r.dim}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Home Loan EMI Calculator + Private Viewing Form */}
      <section id="s05-emi" className="mxd-sec" style={{ background: '#E2E8F0' }}>
        <div className="mxd-wrap">
          <div className="mxd-card mxd-card--light" style={{ marginBottom: '2.5rem' }}>
            <div className="mxd-2col" style={{ alignItems: 'center' }}>
              <div>
                <span className="mxd-kicker" style={{ color: '#4D7C0F' }}>FINANCIAL PLANNER · 8.6% P.A.</span>
                <h2 style={{ fontFamily: 'var(--f-cormorant)', fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', fontWeight: 500, marginTop: '0.35rem' }}>
                  Private Home Loan Estimator
                </h2>
                <p style={{ opacity: 0.72, marginTop: '0.45rem' }}>
                  Estimating monthly EMI for <strong>{selectedProp.name}</strong> ({selectedProp.price}).
                </p>
                <div className="mxd-field-grid" style={{ marginTop: '1.25rem' }}>
                  <label className="mxd-field">
                    <span>Down Payment: {downPct}%</span>
                    <input type="range" min="15" max="60" value={downPct} onChange={(e) => setDownPct(Number(e.target.value))} style={{ accentColor: '#4D7C0F' }} />
                  </label>
                  <label className="mxd-field">
                    <span>Loan Tenure: {tenureYr} Years</span>
                    <input type="range" min="5" max="25" value={tenureYr} onChange={(e) => setTenureYr(Number(e.target.value))} style={{ accentColor: '#4D7C0F' }} />
                  </label>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div style={{ padding: '1.35rem', borderRadius: '16px', background: '#EFF2F5', textAlign: 'center' }}>
                  <small style={{ opacity: 0.65, fontSize: '0.72rem' }}>LOAN PRINCIPAL</small>
                  <strong style={{ display: 'block', fontSize: '1.8rem', color: '#1E293B', marginTop: '0.3rem' }}>₹{(loanLakhs / 100).toFixed(2)} Cr</strong>
                </div>
                <div style={{ padding: '1.35rem', borderRadius: '16px', background: '#ECFCCB', textAlign: 'center' }}>
                  <small style={{ opacity: 0.7, fontSize: '0.72rem', color: '#3F6212' }}>ESTIMATED MONTHLY EMI</small>
                  <strong style={{ display: 'block', fontSize: '1.8rem', color: '#3F6212', marginTop: '0.3rem' }}>₹{emiLakhs} L/mo</strong>
                </div>
              </div>
            </div>
          </div>

          <div id="s05-tour" className="mxd-2col">
          <div>
            <span className="mxd-kicker" style={{ color: '#8E6E4E' }}>PRIVATE SHOWING</span>
            <h2 style={{ fontFamily: 'var(--f-cormorant)', fontSize: 'clamp(2.4rem, 5vw, 4rem)', fontWeight: 500, marginTop: '0.35rem' }}>
              Arrange a Twilight Site Walk
            </h2>
            <p style={{ marginTop: '0.85rem', opacity: 0.78, lineHeight: 1.7, maxWidth: '46ch' }}>
              Tour <strong>{selectedProp.name}</strong> ({selectedProp.city} · {selectedProp.price}) privately with our principal residential advisor.
            </p>
          </div>

          <form
            className="mxd-card mxd-card--light"
            onSubmit={(e) => {
              e.preventDefault()
              setSent(true)
            }}
          >
            <label className="mxd-field">
              <span>Full Name</span>
              <input className="mxd-input mxd-input--light" value={visitor} onChange={(e) => setVisitor(e.target.value)} placeholder="e.g. Vikramaditya Nair" required />
            </label>
            <label className="mxd-field">
              <span>Preferred Viewing Date</span>
              <input type="date" className="mxd-input mxd-input--light" value={date} onChange={(e) => setDate(e.target.value)} />
            </label>
            <button type="submit" className="mxd-btn mxd-btn--full" style={{ background: '#1A211D', color: '#F2EFE9' }}>
              Request Private Tour (Demo)
            </button>
            {sent && (
              <div className="mxd-toast">
                <CheckCircle2 size={18} color="#15803D" />
                <span>Private showing logged for {visitor || 'Guest'} on {date} ({selectedProp.name}).</span>
              </div>
            )}
          </form>
        </div>
        </div>
      </section>

      <DemoStudioCredit brandName="Verdant Estates India" onNavigatePath={onNavigatePath} light />
    </div>
  )
}
