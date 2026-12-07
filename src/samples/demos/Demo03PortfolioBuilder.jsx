import { useState } from 'react'
import { Eye, Layers, Plus, Sparkles, Trash2 } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'

const TEMPLATES = [
  { id: 'swiss', name: 'Swiss Editorial', bg: '#F4EFE6', ink: '#141414', accent: '#E84C30' },
  { id: 'noir', name: 'Cinema Noir', bg: '#111014', ink: '#F5F2EC', accent: '#D9A773' },
  { id: 'sage', name: 'Botanical Clean', bg: '#EEF2EC', ink: '#1C2820', accent: '#2D6A4F' },
]

export default function Demo03PortfolioBuilder({ onNavigatePath }) {
  const [template, setTemplate] = useState(TEMPLATES[0])
  const [name, setName] = useState('Ananya Rao')
  const [role, setRole] = useState('Independent Product & Visual Designer')
  const [bio, setBio] = useState(
    'Crafting thoughtful digital products, editorial systems, and interactive interfaces.'
  )
  const [projects, setProjects] = useState([
    { id: 1, title: 'Kala Design System', tag: 'UI Architecture', year: '2026' },
    { id: 2, title: 'Monsoon Audio Journal', tag: 'Interactive Web', year: '2026' },
    { id: 3, title: 'Noor Editorial Monograph', tag: 'Art Direction', year: '2025' },
  ])
  const [newProj, setNewProj] = useState('')
  const [published, setPublished] = useState(false)

  const addProject = (e) => {
    e.preventDefault()
    if (!newProj.trim()) return
    setProjects((prev) => [
      { id: Date.now(), title: newProj.trim(), tag: 'Featured Project', year: '2026' },
      ...prev,
    ])
    setNewProj('')
  }

  return (
    <div className="mxdemo mxdemo-03">
      <DemoBackPill onNavigatePath={onNavigatePath} light />

      <nav className="mxdemo-nav is-light">
        <div className="mxdemo-logo">
          <Layers size={17} color="#E84C30" />
          <span>FOLIOFORGE</span>
        </div>
        <button
          type="button"
          className="mxdemo-btn"
          style={{ background: '#141414', color: '#F4EFE6', padding: '0.5rem 1.1rem' }}
          onClick={() => setPublished((v) => !v)}
        >
          <Eye size={14} />
          <span>{published ? 'Back to Editor' : 'Publish Live Preview'}</span>
        </button>
      </nav>

      {published ? (
        <section
          className="mxdemo-03__published"
          style={{ background: template.bg, color: template.ink }}
        >
          <div className="mxs-container">
            <span style={{ color: template.accent, fontSize: '0.74rem', letterSpacing: '0.24em' }}>
              PUBLISHED PORTFOLIO PREVIEW · {template.name.toUpperCase()}
            </span>
            <h1 className="mxdemo-03__pub-name">{name}</h1>
            <p className="mxdemo-03__pub-role">{role}</p>
            <p style={{ maxWidth: '52ch', opacity: 0.78, marginTop: '0.85rem' }}>{bio}</p>

            <div className="mxdemo-03__stack">
              {projects.map((p, idx) => (
                <article
                  key={p.id}
                  className="mxdemo-03__stack-card"
                  style={{ borderColor: `${template.accent}66` }}
                >
                  <span style={{ color: template.accent }}>0{idx + 1} · {p.year}</span>
                  <h3>{p.title}</h3>
                  <small>{p.tag}</small>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="mxdemo-03__builder">
          <div className="mxs-container mxdemo-03__split">
            {/* Left Customizer Controls */}
            <aside className="mxdemo-panel is-light">
              <span className="mxdemo-kicker" style={{ color: '#E84C30' }}>
                <Sparkles size={13} /> INTERACTIVE PORTFOLIO STUDIO
              </span>
              <h1 style={{ fontSize: '2rem', marginTop: '0.4rem' }}>Customize &amp; Publish.</h1>

              <div className="mxdemo-field" style={{ marginTop: '1rem' }}>
                <span>Choose Template Theme</span>
                <div className="mxdemo-pills">
                  {TEMPLATES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      className={`mxdemo-pill is-light ${template.id === t.id ? 'is-active' : ''}`}
                      onClick={() => setTemplate(t)}
                    >
                      {t.name}
                    </button>
                  ))}
                </div>
              </div>

              <label className="mxdemo-field">
                <span>Your Name</span>
                <input
                  className="mxdemo-input is-light"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>

              <label className="mxdemo-field">
                <span>Headline Role</span>
                <input
                  className="mxdemo-input is-light"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                />
              </label>

              <label className="mxdemo-field">
                <span>Short Bio</span>
                <textarea
                  className="mxdemo-input is-light"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                />
              </label>

              <form onSubmit={addProject} style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  className="mxdemo-input is-light"
                  placeholder="Add new project title..."
                  value={newProj}
                  onChange={(e) => setNewProj(e.target.value)}
                />
                <button
                  type="submit"
                  className="mxdemo-btn"
                  style={{ background: '#E84C30', color: '#fff', padding: '0.6rem 1rem' }}
                >
                  <Plus size={15} />
                </button>
              </form>
            </aside>

            {/* Right Live Canvas Preview */}
            <div
              className="mxdemo-03__preview"
              style={{ background: template.bg, color: template.ink }}
            >
              <span style={{ color: template.accent, fontSize: '0.7rem', letterSpacing: '0.22em' }}>
                LIVE CANVAS · {template.name.toUpperCase()}
              </span>
              <h2 className="mxdemo-03__giant">{name || 'Your Name'}</h2>
              <p style={{ fontStyle: 'italic', opacity: 0.82 }}>{role}</p>
              <p style={{ fontSize: '0.92rem', opacity: 0.72, marginTop: '0.55rem' }}>{bio}</p>

              <div className="mxdemo-03__stack" style={{ marginTop: '1.5rem' }}>
                {projects.map((p, idx) => (
                  <div
                    key={p.id}
                    className="mxdemo-03__stack-card"
                    style={{ borderColor: `${template.accent}55` }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ color: template.accent }}>0{idx + 1} · {p.tag}</span>
                      <button
                        type="button"
                        onClick={() => setProjects((prev) => prev.filter((x) => x.id !== p.id))}
                        aria-label={`Remove ${p.title}`}
                        style={{ opacity: 0.6 }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <h3>{p.title}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <DemoStudioCredit brandName="FolioForge" onNavigatePath={onNavigatePath} light />
    </div>
  )
}
