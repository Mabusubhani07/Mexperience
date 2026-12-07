import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Eye, Layers, Plus, Sparkles, Trash2 } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'

const TEMPLATES = [
  { id: 'lumen', label: 'Lumen Cobalt', bg: '#FFFFFF', panel: '#F6F8FC', ink: '#0B1024', accent: '#1D4ED8', dark: false },
  { id: 'ivory', label: 'Editorial Ivory', bg: '#F7F3EB', panel: '#EFE8DB', ink: '#181512', accent: '#C84B2A', dark: false },
  { id: 'noir', label: 'Noir Monograph', bg: '#0C0D12', panel: '#14161F', ink: '#F5F6FA', accent: '#C4FF33', dark: true },
]

const FAN_CARDS = [
  { tag: '01 · IDENTITY', title: 'ON AIR STUDIO', img: '/media/demos/creative-portrait.jpg', bg: '#0F172A' },
  { tag: '02 · EDITORIAL', title: 'IDEAS IN PUBLIC', img: '/media/writing-typewriter.webp', bg: '#1D4ED8' },
  { tag: '03 · CAMPAIGN', title: 'SMALL SHOWS BIG DREAMS', img: '/media/demos/concert-arena.jpg', bg: '#0B1024' },
  { tag: '04 · MOTION', title: 'CREATOR TALKS', img: '/media/demos/design-campus.jpg', bg: '#2563EB' },
  { tag: '05 · BRAND', title: 'LOUDER STORIES', img: '/media/writing-fountain-pen.webp', bg: '#111827' },
]

export default function Demo03PortfolioBuilder({ onNavigatePath }) {
  const [template, setTemplate] = useState(TEMPLATES[0])
  const [name, setName] = useState('Lumen & Forge.')
  const [role, setRole] = useState('Creative Direction & Interactive Web Systems · Bengaluru')
  const [bio, setBio] = useState(
    'Strategy, editorial direction, and interactive frontends for Indian founders, podcasts, and design-led studios who want their work to stand apart.'
  )
  const [projects, setProjects] = useState([
    { id: 1, title: 'Deeper Conversations Podcast Platform', year: '2026', tag: 'Interactive Web', budget: '₹2,40,000' },
    { id: 2, title: 'Deccan Type Foundry Specimen', year: '2025', tag: 'Identity & Motion', budget: '₹1,85,000' },
    { id: 3, title: 'Better Than Yesterday — Monograph', year: '2025', tag: 'Editorial Digital', budget: '₹3,20,000' },
  ])
  const [newTitle, setNewTitle] = useState('')
  const [newTag, setNewTag] = useState('Creative Web')
  const [previewMode, setPreviewMode] = useState(false)

  const addProject = (e) => {
    e.preventDefault()
    if (!newTitle.trim()) return
    setProjects((prev) => [
      { id: Date.now(), title: newTitle.trim(), year: '2026', tag: newTag.trim() || 'Case Study', budget: '₹2,10,000' },
      ...prev,
    ])
    setNewTitle('')
  }

  return (
    <div className="mxd" style={{ background: template.bg, color: template.ink }}>
      <DemoBackPill onNavigatePath={onNavigatePath} light={!template.dark} />

      <nav className={`mxd-nav ${!template.dark ? 'mxd-nav--light' : ''}`}>
        <div className="mxd-nav__brand">
          <Layers size={18} color={template.accent} />
          <span>{name}</span>
        </div>
        <div className="mxd-nav__links">
          <a href="#s03-work">Selected Work</a>
          <a href="#s03-process">Process</a>
          <a href="#s03-builder">Live Customizer</a>
        </div>
        <button
          type="button"
          className="mxd-btn"
          style={{ background: template.accent, color: template.dark ? '#0C0D12' : '#FFFFFF' }}
          onClick={() => setPreviewMode((p) => !p)}
        >
          <Eye size={14} /> {previewMode ? 'Edit Portfolio' : 'Publish Preview'}
        </button>
      </nav>

      {/* Editorial Sculptural Cobalt Hero + 5-Card Curved Fan */}
      <header className="mxd-sec" style={{ paddingTop: '7.5rem' }}>
        <div className="mxd-wrap">
          <div className="mxd-2col" style={{ alignItems: 'center' }}>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              style={{
                borderRadius: '26px',
                overflow: 'hidden',
                aspectRatio: '4/3',
                boxShadow: '0 32px 70px -30px rgba(29, 78, 216, 0.35)',
                border: '1px solid rgba(15,23,42,0.08)',
              }}
            >
              <img
                src="/media/demos/creative-portrait.jpg"
                alt="Sculptural studio bust"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </motion.div>

            <div>
              <span className="mxd-kicker" style={{ color: template.accent }}>
                <Sparkles size={13} /> {role}
              </span>
              <motion.h1
                className="site03__serif"
                style={{ fontSize: 'clamp(3.2rem, 7vw, 6.4rem)', marginTop: '0.6rem' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.12 }}
              >
                Grow ideas into
                <br />
                <em style={{ color: template.accent }}>loyal audiences.</em>
              </motion.h1>
              <p style={{ marginTop: '1.25rem', maxWidth: '46ch', lineHeight: 1.7, opacity: 0.78, fontSize: '1.02rem' }}>
                {bio}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '2rem' }}>
                <a
                  href="#s03-builder"
                  className="mxd-btn"
                  style={{ background: template.accent, color: template.dark ? '#0C0D12' : '#FFFFFF' }}
                >
                  Open Live Customizer <ArrowUpRight size={15} />
                </a>
                <a
                  href="#s03-work"
                  className="mxd-btn"
                  style={{ borderColor: template.dark ? 'rgba(255,255,255,0.25)' : 'rgba(11,16,36,0.2)', color: 'inherit' }}
                >
                  Explore Case Studies
                </a>
              </div>
            </div>
          </div>

          <div id="s03-work" className="site03__fan">
            {FAN_CARDS.map((card) => (
              <div key={card.title} className="site03__fan-card" style={{ background: card.bg }}>
                <img src={card.img} alt={card.title} />
                <span style={{ fontSize: '0.68rem', letterSpacing: '0.16em', opacity: 0.85 }}>{card.tag}</span>
                <strong style={{ fontFamily: 'var(--f-syne)', fontSize: '1.08rem', lineHeight: 1.15 }}>{card.title}</strong>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Studio Process Strip */}
      <section id="s03-process" className="mxd-sec" style={{ background: template.panel }}>
        <div className="mxd-wrap">
          <span className="mxd-kicker" style={{ color: template.accent }}>METHODOLOGY</span>
          <h2 className="site03__serif" style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)', marginTop: '0.35rem', marginBottom: '2.25rem' }}>
            Audit, Shape, and Launch
          </h2>
          <div className="mxd-3col">
            {[
              ['01', 'Audit', 'We examine every page, hierarchy break, and reader drop-off before rewriting a single heading.'],
              ['02', 'Shape', 'Custom typography, editorial composition, and interactive case studies rebuilt around clarity.'],
              ['03', 'Launch', 'Fast production builds with crisp animations and transparent studio retainers starting at ₹1,50,000.'],
            ].map(([num, title, desc]) => (
              <div
                key={num}
                className={`mxd-card ${!template.dark ? 'mxd-card--light' : ''}`}
              >
                <span
                  style={{
                    display: 'inline-grid',
                    placeItems: 'center',
                    width: 42,
                    height: 42,
                    borderRadius: '999px',
                    background: template.accent,
                    color: template.dark ? '#0C0D12' : '#FFFFFF',
                    fontWeight: 800,
                    fontSize: '0.82rem',
                  }}
                >
                  {num}
                </span>
                <h3 className="site03__serif" style={{ fontSize: '2rem', marginTop: '1rem' }}>{title}</h3>
                <p style={{ marginTop: '0.5rem', lineHeight: 1.65, opacity: 0.78, fontSize: '0.94rem' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Portfolio Builder */}
      <section id="s03-builder" className="mxd-sec">
        <div className="mxd-wrap">
          <span className="mxd-kicker" style={{ color: template.accent }}>INTERACTIVE ENGINE</span>
          <h2 className="site03__serif" style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)', marginTop: '0.35rem', marginBottom: '2rem' }}>
            Edit &amp; Preview Live
          </h2>

          <div className={previewMode ? '' : 'mxd-2col'}>
            {!previewMode && (
              <aside className={`mxd-card ${!template.dark ? 'mxd-card--light' : ''}`}>
                <span className="mxd-kicker" style={{ color: template.accent, marginBottom: '1rem' }}>
                  THEME &amp; IDENTITY
                </span>
                <div className="mxd-pills" style={{ marginBottom: '1.5rem' }}>
                  {TEMPLATES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      className={`mxd-pill ${!template.dark ? 'mxd-pill--light' : ''}`}
                      style={
                        template.id === t.id
                          ? { background: t.accent, borderColor: t.accent, color: t.dark ? '#0C0D12' : '#FFFFFF' }
                          : undefined
                      }
                      onClick={() => setTemplate(t)}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <label className="mxd-field">
                  <span>Studio / Designer Name</span>
                  <input
                    className={`mxd-input ${!template.dark ? 'mxd-input--light' : ''}`}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>

                <label className="mxd-field">
                  <span>Role &amp; Location</span>
                  <input
                    className={`mxd-input ${!template.dark ? 'mxd-input--light' : ''}`}
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  />
                </label>

                <label className="mxd-field">
                  <span>Bio Statement</span>
                  <textarea
                    rows={3}
                    className={`mxd-textarea ${!template.dark ? 'mxd-textarea--light' : ''}`}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                  />
                </label>

                <form onSubmit={addProject} style={{ marginTop: '1.25rem', paddingTop: '1.25rem', borderTop: '1px solid rgba(128,128,128,0.18)' }}>
                  <span className="mxd-kicker" style={{ color: template.accent, marginBottom: '0.85rem' }}>
                    ADD CASE STUDY
                  </span>
                  <div className="mxd-field">
                    <input
                      className={`mxd-input ${!template.dark ? 'mxd-input--light' : ''}`}
                      placeholder="Case study title..."
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                    />
                  </div>
                  <div style={{ display: 'flex', gap: '0.65rem' }}>
                    <input
                      className={`mxd-input ${!template.dark ? 'mxd-input--light' : ''}`}
                      placeholder="Discipline"
                      value={newTag}
                      onChange={(e) => setNewTag(e.target.value)}
                    />
                    <button
                      type="submit"
                      className="mxd-btn"
                      style={{ background: template.accent, color: template.dark ? '#0C0D12' : '#FFFFFF', flexShrink: 0 }}
                    >
                      <Plus size={14} /> Add
                    </button>
                  </div>
                </form>
              </aside>
            )}

            <main
              className="mxd-card"
              style={{
                background: template.panel,
                color: template.ink,
                borderColor: template.dark ? 'rgba(255,255,255,0.12)' : 'rgba(11,16,36,0.12)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <span className="mxd-kicker" style={{ color: template.accent }}>LIVE PORTFOLIO PREVIEW</span>
                <span style={{ fontSize: '0.78rem', opacity: 0.65 }}>{template.label}</span>
              </div>

              <h3 className="site03__serif" style={{ fontSize: 'clamp(2.4rem, 4.5vw, 3.8rem)' }}>{name}</h3>
              <p style={{ color: template.accent, fontWeight: 600, marginTop: '0.4rem' }}>{role}</p>
              <p style={{ marginTop: '0.75rem', opacity: 0.8, lineHeight: 1.65, maxWidth: '56ch' }}>{bio}</p>

              <div style={{ display: 'grid', gap: '0.85rem', marginTop: '2rem' }}>
                {projects.map((p, idx) => (
                  <motion.div
                    key={p.id}
                    layout
                    style={{
                      padding: '1.15rem 1.35rem',
                      borderRadius: '16px',
                      background: template.bg,
                      border: `1px solid ${template.accent}33`,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '1rem',
                    }}
                  >
                    <div>
                      <small style={{ color: template.accent, fontWeight: 700, letterSpacing: '0.1em' }}>
                        0{idx + 1} · {p.tag.toUpperCase()} · {p.year} · {p.budget}
                      </small>
                      <h4 style={{ fontSize: '1.08rem', marginTop: '0.25rem' }}>{p.title}</h4>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      {!previewMode && (
                        <button
                          type="button"
                          onClick={() => setProjects((prev) => prev.filter((item) => item.id !== p.id))}
                          aria-label={`Remove ${p.title}`}
                          style={{
                            width: 34,
                            height: 34,
                            borderRadius: '999px',
                            border: '1px solid rgba(128,128,128,0.28)',
                            background: 'transparent',
                            color: 'inherit',
                            display: 'grid',
                            placeItems: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                      <ArrowUpRight size={17} color={template.accent} />
                    </div>
                  </motion.div>
                ))}
              </div>
            </main>
          </div>
        </div>
      </section>

      <DemoStudioCredit brandName="Lumen & Forge" onNavigatePath={onNavigatePath} light={!template.dark} />
    </div>
  )
}
