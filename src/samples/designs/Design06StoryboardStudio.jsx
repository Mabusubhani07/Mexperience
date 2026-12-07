import { useEffect, useState } from 'react'
import { Film, Grid2x2, Home, Pause, Play } from 'lucide-react'

const INITIAL_SHOTS = [
  {
    id: 'shot-01',
    code: 'SHOT 01 · WIDE ESTABLISHING',
    lens: '35mm Anamorphic · f/2.0',
    lighting: 'Natural Dawn Backlight',
    note: 'Quiet boats resting along the river steps as warm sunrise breaks over morning mist.',
    image: '/media/india-varanasi-ghat.webp',
    credit: 'Mood Ref · Varanasi — Schwiki (CC BY-SA 4.0)',
  },
  {
    id: 'shot-02',
    code: 'SHOT 02 · MACRO INSERT',
    lens: '85mm Macro · f/2.8',
    lighting: 'Warm Raking Key Light',
    note: 'Fountain pen nib crosses textured paper—introducing the written voice of the story.',
    image: '/media/writing-fountain-pen.webp',
    credit: 'Mood Ref · Writing — Aaron Burden (CC0)',
  },
  {
    id: 'shot-03',
    code: 'SHOT 03 · TRACKING STREET',
    lens: '50mm Prime · f/1.4',
    lighting: 'Practical Streetlamp in Rain',
    note: 'Raindrops streak past a lone nocturnal light—pacing slows to hold emotional tension.',
    image: '/media/india-kolkata-rain.webp',
    credit: 'Mood Ref · Kolkata — Paramanu Sarkar (CC BY-SA 4.0)',
  },
  {
    id: 'shot-04',
    code: 'SHOT 04 · TWILIGHT SILHOUETTE',
    lens: '75mm Anamorphic · f/2.0',
    lighting: 'Amber Sunset Horizon',
    note: 'Boat glides silently across twilight water; title card resolves cleanly in warm ivory.',
    image: '/media/india-udaipur-pichola.webp',
    credit: 'Mood Ref · Udaipur — Kandukuru Nagarjun (CC BY 2.0)',
  },
]

export default function Design06StoryboardStudio({ onNavigatePath }) {
  const [shots, setShots] = useState(INITIAL_SHOTS)
  const [activeIdx, setActiveIdx] = useState(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % shots.length)
    }, 2800)
    return () => window.clearInterval(id)
  }, [playing, shots.length])

  const updateNote = (id, note) => {
    setShots((prev) => prev.map((s) => (s.id === id ? { ...s, note } : s)))
  }

  const current = shots[activeIdx]

  return (
    <div className="mxd-story-app">
      <header className="mxd-deck-bar mxd-deck-bar--dark">
        <div className="mxd-deck-bar__group">
          <button type="button" className="mxs-chrome-pill" onClick={() => onNavigatePath('/samples')}>
            <Grid2x2 size={14} />
            <span>Samples Gallery</span>
          </button>
          <button type="button" className="mxs-chrome-pill" onClick={() => onNavigatePath('/')}>
            <Home size={14} />
            <span>Main Site</span>
          </button>
        </div>

        <div className="mxd-deck-bar__counter" style={{ color: '#E5B27A' }}>
          <Film size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />
          CINEMA STORYBOARD STUDIO · 2.39:1 SCOPE
        </div>

        <button
          type="button"
          className="mxs-chrome-pill"
          onClick={() => setPlaying((p) => !p)}
        >
          {playing ? <Pause size={14} /> : <Play size={14} />}
          <span>{playing ? 'Pause Sequence' : 'Play Sequence'}</span>
        </button>
      </header>

      <main className="mxd-story-main">
        {/* Featured 2.39:1 Widescreen Director Monitor */}
        <section className="mxd-story-monitor">
          <div className="mxd-story-scope">
            <img src={current.image} alt={current.code} />
            <div className="mxd-story-hud">
              <span>{current.code}</span>
              <span>{current.lens} · {current.lighting}</span>
            </div>
          </div>

          <div className="mxd-story-inspector">
            <div>
              <span style={{ color: '#E5B27A', fontSize: '0.72rem', letterSpacing: '0.2em' }}>
                DIRECTOR&apos;S EDITABLE SHOT NOTE
              </span>
              <textarea
                value={current.note}
                onChange={(e) => updateNote(current.id, e.target.value)}
                aria-label="Edit director shot note"
              />
            </div>
            <small>{current.credit} (Visual Reference Only)</small>
          </div>
        </section>

        {/* Contact Sheet Strip */}
        <section className="mxd-story-grid" aria-label="Storyboard shot strip">
          {shots.map((shot, idx) => (
            <button
              key={shot.id}
              type="button"
              className={`mxd-story-card ${idx === activeIdx ? 'is-active' : ''}`}
              onClick={() => {
                setPlaying(false)
                setActiveIdx(idx)
              }}
            >
              <div className="mxd-story-card__img">
                <img src={shot.image} alt={shot.code} loading="lazy" />
              </div>
              <strong>{shot.code}</strong>
              <span>{shot.lens}</span>
            </button>
          ))}
        </section>
      </main>
    </div>
  )
}
