import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Eye, Layers, Plus, Sparkles, Trash2 } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import { CircularStamp, ScrollDrawPath, ScrollPrismMarquee } from './MotionPrimitives'

const TEMPLATES = [
  { id: 'lumen', label: 'Lumen Cobalt', bg: '#FFFFFF', ink: '#0B1024', accent: '#1E40FF' },
  { id: 'editorial', label: 'Editorial Ivory', bg: '#F4EFE6', ink: '#141414', accent: '#E84C30' },
  { id: 'noir', label: 'Noir Studio', bg: '#0E0F13', ink: '#F5F5F7', accent: '#C4FF33' },
]

const FAN_CARDS = [
  { tag: '01 · AUDIO', title: 'ON AIR', img: '/media/writing-typewriter.webp' },
  { tag: '02 · DESIGN', title: 'IDEAS IN PUBLIC', img: '/media/writing-fountain-pen.webp' },
  { tag: '03 · FILM', title: 'SMALL SHOWS BIG DREAMS', img: '/media/india-jaisalmer-cinema.webp' },
  { tag: '04 · MOTION', title: 'CREATOR TALKS', img: '/media/india-kolkata-rain.webp' },
  { tag: '05 · BRAND', title: 'LOUDER STORIES', img: '/media/india-udaipur-pichola.webp' },
]

const PRISM_FACES = [
  { label: 'AVG AUDIENCE REACH', value: '48K+', sub: 'Per flagship launch', image: '/media/india-kolkata-rain.webp' },
  { label: 'TOTAL IMPRESSIONS', value: '320K+', sub: 'Organic editorial growth', image: '/media/writing-typewriter.webp' },
  { label: 'ENGAGEMENT LIFT', value: '+178%', sub: 'Interactive storytelling', image: '/media/india-jaisalmer-cinema.webp' },
  { label: 'CLIENT RETENTION', value: '96%', sub: 'Multi-season partnerships', image: '/media/india-udaipur-pichola.webp' },
]

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Audit',
    desc: 'We study every touchpoint, typography rhythm, and reader drop-off before we rewrite a single line.',
  },
  {
    num: '02',
    title: 'Shape',
    desc: 'Editorial grids, custom 3D motion, and interactive case studies get rebuilt around what holds attention.',
  },
  {
    num: '03',
    title: 'Launch',
    desc: 'Production frontend engineering, performance polish, and live publishing put every story in front of the right eyes.',
  },
]

export default function Demo03PortfolioBuilder({ onNavigatePath }) {
  const [template, setTemplate] = useState(TEMPLATES[0])
  const [name, setName] = useState('Lumen & Forge.')
  const [role, setRole] = useState('Creative Direction & Interactive Systems')
  const [bio, setBio] = useState(
    'Strategy, creative direction, and editorial web systems for creators, authors, and studios who want their work to go further.'
  )
  const [projects, setProjects] = useState([
    { id: 1, title: 'Deeper Conversations', year: '2026', tag: 'Interactive Essay' },
    { id: 2, title: 'Monsoon Type Foundry', year: '2025', tag: 'Identity & WebGL' },
    { id: 3, title: 'Better Than Yesterday', year: '2025', tag: 'Digital Monograph' },
  ])
  const [newTitle, setNewTitle] = useState('')
  const [newTag, setNewTag] = useState('Creative Web')
  const [previewMode, setPreviewMode] = useState(false)

  const addProject = (e) => {
    e.preventDefault()
    if (!newTitle.trim()) return
    setProjects((prev) => [
      { id: Date.now(), title: newTitle.trim(), year: '2026', tag: newTag.trim() || 'Case Study' },
      ...prev,
    ])
    setNewTitle('')
  }

  return (
    <div className="mxdemo" style={{ background: template.bg, color: template.ink }}>
      <DemoBackPill onNavigatePath={onNavigatePath} light={template.id !== 'noir'} />

      <nav className={`mxdemo-nav ${template.id !== 'noir' ? 'mxdemo-nav--light' : ''}`}>
        <div className="mxdemo-nav__brand">
          <Layers size={18} color={template.accent} />
          <span>{name}</span>
        </div>
        <div className="mxdemo-nav__links">
          <a href="#pf-work">Selected Work</a>
          <a href="#pf-metrics">Impact</a>
          <a href="#pf-process">Process</a>
          <a href="#pf-builder">Live Customizer</a>
        </div>
        <button
          type="button"
          className="mxdemo-btn"
          style={{ background: template.accent, color: template.id === 'noir' ? '#0b0c10' : '#ffffff' }}
          onClick={() => setPreviewMode((p) => !p)}
        >
          <Eye size={14} /> {previewMode ? 'Back to Editor' : 'Live Preview'}
        </button>
      </nav>

      {/* Lumen & Co. Inspired Sculptural Cobalt Hero + Curved 5-Card Fan */}
      <header className="mxdemo-lumen-hero" style={{ background: template.bg, color: template.ink }}>
        <div className="mxdemo-lumen-hero__top">
          <motion.div
            className="mxdemo-lumen-hero__sculpt"
            style={{ background: template.accent }}
            initial={{ opacity: 0, y: 28, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src="/media/india-thar-sunset.webp" alt="Sculptural studio bust" />
            <span className="mxdemo-lumen-hero__tape mxdemo-lumen-hero__tape--1">
              FEATURED WORK · PORTFOLIO 2026 · FEATURED WORK
            </span>
            <span className="mxdemo-lumen-hero__tape mxdemo-lumen-hero__tape--2">
              CREATIVE DIRECTION · EDITORIAL WEB · MOTION
            </span>
          </motion.div>

          <div>
            <span className="mxdemo-eyebrow" style={{ color: template.accent }}>
              <Sparkles size={13} /> {role}
            </span>
            <motion.h1
              className="mxdemo-lumen-hero__headline"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              Craft work into
              <br />
              <em style={{ color: template.accent }}>loyal audiences.</em>
            </motion.h1>
            <p style={{ marginTop: '1.25rem', maxWidth: '42ch', opacity: 0.78, lineHeight: 1.65 }}>
              {bio}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.75rem', marginTop: '2rem', flexWrap: 'wrap' }}>
              <a
                href="#pf-builder"
                className="mxdemo-btn"
                style={{ background: template.accent, color: template.id === 'noir' ? '#0b0c10' : '#ffffff' }}
              >
                Customize Live Portfolio <ArrowUpRight size={15} />
              </a>
              <CircularStamp
                text="LUMEN & FORGE • MADE FOR LOUDER STORIES • "
                color={template.ink}
                size={96}
              />
            </div>
          </div>
        </div>

        {/* Curved 5-Card Overlapping Fan */}
        <div id="pf-work" className="mxdemo-lumen-fan">
          {FAN_CARDS.map((card) => (
            <div key={card.title} className="mxdemo-lumen-fan__card">
              <img src={card.img} alt={card.title} />
              <span style={{ fontSize: '0.68rem', letterSpacing: '0.16em', opacity: 0.8 }}>{card.tag}</span>
              <strong>{card.title}</strong>
            </div>
          ))}
        </div>
      </header>

      {/* Scroll-Rotating 3D Metric Cube Over Giant Editorial Marquee (Video 2 Reference) */}
      <div id="pf-metrics">
        <ScrollPrismMarquee
          marqueeText="while we watch the charts climb • grow every story • "
          faces={PRISM_FACES}
          theme={template.id === 'noir' ? 'dark' : 'light'}
          accent={template.accent}
        />
      </div>

      {/* Scroll-Drawn Bezier SVG Process Ribbon (Video 2 Reference) */}
      <div id="pf-process">
        <ScrollDrawPath
          eyebrow="HOW WE SHAPE STORIES"
          heading="From Raw Concept to Louder Shows"
          strokeColor={template.accent}
          nodeBg="#0B1024"
          nodeText="#FFFFFF"
          theme={template.id === 'noir' ? 'dark' : 'light'}
          steps={PROCESS_STEPS}
        />
      </div>

      {/* Interactive Live Portfolio Builder */}
      <section id="pf-builder" className="mxdemo-section">
        <div className="mxdemo-container">
          <span className="mxdemo-eyebrow" style={{ color: template.accent }}>
            INTERACTIVE STUDIO ENGINE
          </span>
          <h2 style={{ marginBottom: '1.75rem' }}>Edit This Portfolio Live</h2>

          <div className={`mxdemo-03__split ${previewMode ? 'is-preview' : ''}`}>
            {!previewMode && (
              <aside className="mxdemo-03__editor" style={{ borderColor: 'rgba(128,128,128,0.22)' }}>
                <span className="mxdemo-eyebrow" style={{ color: template.accent }}>
                  THEME &amp; IDENTITY
                </span>

                <div className="mxdemo-pills" style={{ marginBottom: '1rem' }}>
                  {TEMPLATES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      className={`mxdemo-pill ${template.id === t.id ? 'is-active' : ''}`}
                      style={
                        template.id === t.id
                          ? { background: t.accent, color: t.id === 'noir' ? '#0b0c10' : '#fff', borderColor: t.accent }
                          : undefined
                      }
                      onClick={() => setTemplate(t)}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <label className="mxdemo-field">
                  <span>Studio / Creator Name</span>
                  <input value={name} onChange={(e) => setName(e.target.value)} />
                </label>

                <label className="mxdemo-field">
                  <span>Headline Role</span>
                  <input value={role} onChange={(e) => setRole(e.target.value)} />
                </label>

                <label className="mxdemo-field">
                  <span>Editorial Bio</span>
                  <textarea rows={3} value={bio} onChange={(e) => setBio(e.target.value)} />
                </label>

                <form onSubmit={addProject} style={{ marginTop: '1rem', display: 'grid', gap: '0.6rem' }}>
                  <span style={{ fontSize: '0.78rem', opacity: 0.7 }}>Add Case Study Card</span>
                  <input
                    placeholder="Project title..."
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                  />
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input
                      placeholder="Discipline"
                      value={newTag}
                      onChange={(e) => setNewTag(e.target.value)}
                      style={{ flex: 1 }}
                    />
                    <button
                      type="submit"
                      className="mxdemo-btn"
                      style={{ background: template.accent, color: template.id === 'noir' ? '#0b0c10' : '#fff' }}
                    >
                      <Plus size={14} /> Add
                    </button>
                  </div>
                </form>
              </aside>
            )}

            <main
              className="mxdemo-03__canvas"
              style={{
                background: template.id === 'noir' ? '#14161D' : '#F8FAFC',
                color: template.ink,
                border: '1px solid rgba(128,128,128,0.18)',
              }}
            >
              <div className="mxdemo-03__canvas-inner">
                <div className="mxdemo-03__canvas-top">
                  <span style={{ color: template.accent, fontWeight: 700, letterSpacing: '0.18em', fontSize: '0.74rem' }}>
                    LIVE PUBLISHED PORTFOLIO
                  </span>
                  <span style={{ fontSize: '0.78rem', opacity: 0.6 }}>{template.label}</span>
                </div>

                <h3 style={{ fontFamily: 'var(--font-editorial)', fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)', lineHeight: 0.96, marginTop: '1rem' }}>
                  {name}
                </h3>
                <p style={{ color: template.accent, fontWeight: 600, marginTop: '0.45rem' }}>{role}</p>
                <p style={{ marginTop: '0.75rem', opacity: 0.8, maxWidth: '54ch' }}>{bio}</p>

                <div className="mxdemo-03__stack" style={{ marginTop: '2rem' }}>
                  {projects.map((p, idx) => (
                    <motion.div
                      key={p.id}
                      layout
                      className="mxdemo-03__stack-card"
                      style={{
                        borderColor: `${template.accent}44`,
                        background: template.id === 'noir' ? 'rgba(255,255,255,0.04)' : '#ffffff',
                      }}
                    >
                      <div>
                        <small style={{ color: template.accent }}>0{idx + 1} · {p.tag} · {p.year}</small>
                        <h4>{p.title}</h4>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        {!previewMode && (
                          <button
                            type="button"
                            className="mxdemo-icon-btn"
                            aria-label={`Remove ${p.title}`}
                            onClick={() => setProjects((prev) => prev.filter((item) => item.id !== p.id))}
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                        <ArrowUpRight size={16} color={template.accent} />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </main>
          </div>
        </div>
      </section>

      <DemoStudioCredit onNavigatePath={onNavigatePath} light={template.id !== 'noir'} />
    </div>
  )
}
