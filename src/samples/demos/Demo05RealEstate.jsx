import { useState } from 'react'
import { Building2, CheckCircle2, Compass, Home, MapPin, Sparkles } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import { CircularStamp, Pinned3DScrollStage, ScrollDrawPath } from './MotionPrimitives'

const PROPERTIES = [
  {
    id: 'cantilever',
    name: 'Cantilever Glass Residence IV',
    city: 'Bengaluru North',
    type: 'Villa',
    beds: 5,
    area: '6,800 sq.ft',
    price: '$2.4M',
    image: '/media/india-taj-mist.webp',
  },
  {
    id: 'courtyard',
    name: 'Limestone Courtyard Estate',
    city: 'Goa Coast',
    type: 'Estate',
    beds: 6,
    area: '8,200 sq.ft',
    price: '$3.1M',
    image: '/media/india-udaipur-pichola.webp',
  },
  {
    id: 'skyline',
    name: 'Monolith Sky Penthouse',
    city: 'Mumbai Worli',
    type: 'Penthouse',
    beds: 4,
    area: '5,100 sq.ft',
    price: '$4.2M',
    image: '/media/india-mumbai-evening.webp',
  },
]

const FLOOR_PLANS = [
  {
    level: 'Ground Pavilion',
    sqft: '3,400 sq.ft',
    rooms: [
      { name: 'Double-Height Living Gallery', dim: '11.2m × 7.4m', note: 'Acoustic travertine wall' },
      { name: 'Cantilever Infinity Pool Deck', dim: '18.0m × 4.2m', note: 'Heated basalt stone' },
      { name: 'Show & Service Kitchens', dim: '6.8m × 5.2m', note: 'Brushed bronze cabinetry' },
    ],
  },
  {
    level: 'Upper Sanctuary',
    sqft: '2,650 sq.ft',
    rooms: [
      { name: 'Primary Horizon Suite', dim: '8.4m × 6.2m', note: '270° frameless glass' },
      { name: 'Library & Architectural Study', dim: '5.5m × 4.6m', note: 'North daylight skylight' },
      { name: 'Two Guest Suites', dim: '5.2m × 4.4m each', note: 'Private planted terraces' },
    ],
  },
  {
    level: 'Subterranean Studio',
    sqft: '1,250 sq.ft',
    rooms: [
      { name: 'Private Cinema & Acoustic Room', dim: '7.0m × 5.4m', note: 'Dolby Atmos calibrated' },
      { name: 'Temperature-Controlled Cellar', dim: '4.2m × 3.0m', note: '800-bottle oak racks' },
    ],
  },
]

const VILLA_CHAPTERS = [
  {
    id: 're-1',
    badge: 'ARCHITECTURAL MAQUETTE',
    outlineTitle: 'GLASS &',
    solidTitle: 'CANTILEVER.',
    copy: 'Three post-tensioned travertine slabs suspended over reflection water, engineered for zero visual clutter and natural cross-ventilation.',
    image: '/media/india-taj-mist.webp',
    cta: 'Inspect Floor Plans ↓',
  },
  {
    id: 're-2',
    badge: 'SPATIAL SILENCE',
    outlineTitle: 'BUILT FOR',
    solidTitle: 'HORIZON LIGHT.',
    copy: 'Every elevation is sun-path calibrated so golden hour sweeps uninterrupted from the western terrace straight through the gallery.',
    image: '/media/india-alleppey-sunset.webp',
    cta: 'Schedule Viewing ↓',
  },
]

const ACQUISITION_STEPS = [
  { num: '01', title: 'Private Walk', desc: 'Arrive at golden hour for an architectural tour led by the lead site architect.' },
  { num: '02', title: 'Spatial Dossier', desc: 'Review full structural drawings, acoustic modeling, and bespoke material palettes.' },
  { num: '03', title: 'Turnkey Handover', desc: 'Seamless private acquisition, landscape maturation, and dedicated estate stewardship.' },
]

export default function Demo05RealEstate({ onNavigatePath }) {
  const [filter, setFilter] = useState('All')
  const [floorIdx, setFloorIdx] = useState(0)
  const [selectedProp, setSelectedProp] = useState(PROPERTIES[0])
  const [visitor, setVisitor] = useState('')
  const [date, setDate] = useState('2026-11-20')
  const [sent, setSent] = useState(false)

  const list = filter === 'All' ? PROPERTIES : PROPERTIES.filter((p) => p.type === filter)
  const activeFloor = FLOOR_PLANS[floorIdx]

  return (
    <div className="mxdemo mxdemo-05">
      <DemoBackPill onNavigatePath={onNavigatePath} light />

      <nav className="mxdemo-nav mxdemo-nav--light">
        <div className="mxdemo-nav__brand">
          <Building2 size={18} color="#8E6E4E" />
          <span>VERDANT ESTATES</span>
        </div>
        <div className="mxdemo-nav__links">
          <a href="#re-maquette">3D Structure</a>
          <a href="#re-listings">Residences</a>
          <a href="#re-plans">Floor Plans</a>
          <a href="#re-tour">Private Viewing</a>
        </div>
        <a href="#re-tour" className="mxdemo-btn mxdemo-btn--gold">
          Book Viewing
        </a>
      </nav>

      {/* Architectural Editorial Opening */}
      <header className="mxdemo-section" style={{ paddingTop: '7rem', paddingBottom: '3.5rem', background: '#F3F0EA', color: '#1D231F' }}>
        <div className="mxdemo-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '2rem' }}>
          <div>
            <span className="mxdemo-eyebrow" style={{ color: '#8E6E4E' }}>
              <Sparkles size={13} /> ARCHITECTURAL RESIDENCES · 2026 PORTFOLIO
            </span>
            <h1 style={{ fontFamily: 'var(--font-editorial)', fontSize: 'clamp(3rem, 7vw, 6.2rem)', lineHeight: 0.94, marginTop: '0.5rem' }}>
              Monolithic Calm.
              <br />
              <em style={{ color: '#8E6E4E' }}>Sculpted in Light.</em>
            </h1>
            <p style={{ marginTop: '1.1rem', maxWidth: '48ch', opacity: 0.78, lineHeight: 1.65 }}>
              Scroll to rotate the 3D cantilevered villa structure, explore multi-level floor plans,
              and reserve a private twilight site visit.
            </p>
          </div>
          <CircularStamp text="VERDANT ESTATES • ARCHITECTURAL LIVING • " color="#1D231F" size={104} />
        </div>
      </header>

      {/* Scroll-Scrubbed 3D Villa Maquette (Helio&Co Architecture Edition) */}
      <div id="re-maquette">
        <Pinned3DScrollStage
          shape="villa"
          color="#C9B296"
          accent="#8E6E4E"
          bg="#181C19"
          textColor="#F3F0EA"
          chapters={VILLA_CHAPTERS}
          onChapterCta={() => {
            const el = document.getElementById('re-plans')
            if (el) el.scrollIntoView({ behavior: 'smooth' })
          }}
        />
      </div>

      {/* Property Listings */}
      <section id="re-listings" className="mxdemo-section" style={{ background: '#F3F0EA', color: '#1D231F' }}>
        <div className="mxdemo-container">
          <div className="mxdemo-section-head">
            <div>
              <span className="mxdemo-eyebrow" style={{ color: '#8E6E4E' }}>AVAILABLE PORTFOLIO</span>
              <h2>Curated Architectural Homes</h2>
            </div>
            <div className="mxdemo-pills">
              {['All', 'Villa', 'Estate', 'Penthouse'].map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`mxdemo-pill ${filter === t ? 'is-active' : ''}`}
                  style={filter === t ? { background: '#1D231F', color: '#F3F0EA', borderColor: '#1D231F' } : { color: '#1D231F', borderColor: 'rgba(29,35,31,0.22)' }}
                  onClick={() => setFilter(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="mxdemo-grid-3">
            {list.map((prop) => (
              <article
                key={prop.id}
                className={`mxdemo-card mxdemo-card--light ${selectedProp.id === prop.id ? 'is-selected-light' : ''}`}
                onClick={() => setSelectedProp(prop)}
                style={{ cursor: 'pointer' }}
              >
                <div style={{ aspectRatio: '16/10', borderRadius: '14px', overflow: 'hidden', marginBottom: '1rem' }}>
                  <img src={prop.image} alt={prop.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <span className="mxdemo-eyebrow" style={{ color: '#8E6E4E' }}>
                  <MapPin size={12} /> {prop.city} · {prop.type}
                </span>
                <h3 style={{ marginTop: '0.35rem' }}>{prop.name}</h3>
                <p className="mxdemo-muted" style={{ marginTop: '0.4rem' }}>
                  {prop.beds} Bedrooms · {prop.area}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                  <strong style={{ fontSize: '1.25rem' }}>{prop.price}</strong>
                  <span style={{ fontSize: '0.8rem', color: '#8E6E4E', fontWeight: 700 }}>
                    {selectedProp.id === prop.id ? 'Selected ✓' : 'Inspect →'}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Multi-Level Floor Plans */}
      <section id="re-plans" className="mxdemo-section" style={{ background: '#EAE5DC', color: '#1D231F' }}>
        <div className="mxdemo-container">
          <div className="mxdemo-section-head">
            <div>
              <span className="mxdemo-eyebrow" style={{ color: '#8E6E4E' }}>
                <Compass size={13} /> INTERACTIVE BLUEPRINT
              </span>
              <h2>{selectedProp.name} — Floor Plans</h2>
            </div>
            <div className="mxdemo-pills">
              {FLOOR_PLANS.map((fp, i) => (
                <button
                  key={fp.level}
                  type="button"
                  className={`mxdemo-pill ${floorIdx === i ? 'is-active' : ''}`}
                  style={floorIdx === i ? { background: '#8E6E4E', color: '#FFFFFF', borderColor: '#8E6E4E' } : { color: '#1D231F', borderColor: 'rgba(29,35,31,0.22)' }}
                  onClick={() => setFloorIdx(i)}
                >
                  {fp.level}
                </button>
              ))}
            </div>
          </div>

          <div className="mxdemo-card mxdemo-card--light">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3>{activeFloor.level}</h3>
              <strong style={{ color: '#8E6E4E' }}>{activeFloor.sqft}</strong>
            </div>
            <div className="mxdemo-grid-3">
              {activeFloor.rooms.map((r) => (
                <div key={r.name} style={{ padding: '1.15rem', borderRadius: '14px', border: '1px dashed rgba(142,110,78,0.45)', background: '#F8F6F1' }}>
                  <Home size={16} color="#8E6E4E" />
                  <h4 style={{ marginTop: '0.5rem' }}>{r.name}</h4>
                  <strong style={{ display: 'block', marginTop: '0.35rem', color: '#8E6E4E' }}>{r.dim}</strong>
                  <small className="mxdemo-muted">{r.note}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Scroll-Drawn Acquisition Journey */}
      <ScrollDrawPath
        eyebrow="PRIVATE ACQUISITION"
        heading="From Site Walk to Stewardship"
        strokeColor="#8E6E4E"
        nodeBg="#1D231F"
        nodeText="#F3F0EA"
        theme="light"
        steps={ACQUISITION_STEPS}
      />

      {/* Viewing Inquiry */}
      <section id="re-tour" className="mxdemo-section" style={{ background: '#F3F0EA', color: '#1D231F' }}>
        <div className="mxdemo-container mxdemo-2col">
          <div>
            <span className="mxdemo-eyebrow" style={{ color: '#8E6E4E' }}>PRIVATE SHOWING</span>
            <h2>Schedule an Architectural Tour</h2>
            <p className="mxdemo-muted" style={{ marginTop: '0.8rem', maxWidth: '44ch' }}>
              Request a private walkthrough of <strong>{selectedProp.name}</strong> ({selectedProp.city}) with our residential advisor.
            </p>
          </div>

          <form
            className="mxdemo-card mxdemo-card--light"
            onSubmit={(e) => {
              e.preventDefault()
              setSent(true)
            }}
          >
            <label className="mxdemo-field">
              <span>Your Name</span>
              <input value={visitor} onChange={(e) => setVisitor(e.target.value)} placeholder="Full name" required />
            </label>
            <label className="mxdemo-field">
              <span>Preferred Date</span>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </label>
            <button type="submit" className="mxdemo-btn mxdemo-btn--gold mxdemo-btn--full">
              Request Private Viewing (Demo)
            </button>
            {sent && (
              <div className="mxdemo-success mxdemo-success--light">
                <CheckCircle2 size={18} />
                <span>Viewing request logged for {visitor || 'Guest'} on {date} (Demo).</span>
              </div>
            )}
          </form>
        </div>
      </section>

      <DemoStudioCredit onNavigatePath={onNavigatePath} light />
    </div>
  )
}
