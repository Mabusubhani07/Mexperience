import { useEffect, useRef, useState } from 'react'
import { Droplets } from 'lucide-react'
import ExperienceShell from '../components/ExperienceShell'
import { getExperienceBySlug } from '../samplesData'

const EDITIONS = [
  {
    id: 'mysore',
    name: 'No. 01 · Sandalwood Rain',
    liquid: 'linear-gradient(180deg, rgba(214, 167, 114, 0.55), rgba(162, 108, 62, 0.85))',
    rippleColor: 'rgba(184, 128, 72, 0.25)',
    mood: 'Wet monsoon earth meeting aged Mysore sandalwood and quiet white jasmine.',
    notes: {
      top: 'Green Cardamom · Bergamot Peel · Petrichor',
      heart: 'Night-Blooming Jasmine · Orris Butter',
      base: 'Aged Mysore Sandalwood · Smoked Vetiver · Amber',
    },
  },
  {
    id: 'saffron',
    name: 'No. 02 · Saffron Nocturne',
    liquid: 'linear-gradient(180deg, rgba(196, 118, 68, 0.55), rgba(128, 54, 34, 0.88))',
    rippleColor: 'rgba(168, 86, 52, 0.26)',
    mood: 'Kashmiri saffron threads steeped in warm benzoin resin and dark cedar.',
    notes: {
      top: 'Kashmiri Saffron · Pink Pepper · Blood Orange',
      heart: 'Damask Rose · Black Tea Leaf',
      base: 'Labdanum · Atlas Cedar · Warm Musk',
    },
  },
  {
    id: 'vetiver',
    name: 'No. 03 · White Vetiver',
    liquid: 'linear-gradient(180deg, rgba(208, 198, 168, 0.55), rgba(146, 138, 108, 0.82))',
    rippleColor: 'rgba(136, 126, 98, 0.24)',
    mood: 'Crisp linen morning light infused with wild Khus root and sunlit neroli.',
    notes: {
      top: 'Neroli Blossom · White Grapefruit · Dew',
      heart: 'Wild Khus Vetiver · Fig Leaf',
      base: 'Cashmere Wood · Soft White Amber',
    },
  },
]

export default function Exp06Sensory({ onNavigatePath }) {
  const experience = getExperienceBySlug('sensory')
  const canvasRef = useRef(null)
  const [edition, setEdition] = useState(EDITIONS[0])
  const [activeNote, setActiveNote] = useState('heart')
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const editionRef = useRef(edition)

  useEffect(() => {
    editionRef.current = edition
  }, [edition])

  // Liquid Silk Ripple Canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = (canvas.width = canvas.offsetWidth)
    let h = (canvas.height = canvas.offsetHeight)
    const ripples = []

    const spawn = (x, y) => {
      ripples.push({ x, y, r: 8, maxR: 180 + Math.random() * 120, alpha: 0.45 })
      if (ripples.length > 26) ripples.shift()
    }

    const onMove = (e) => {
      if (Math.random() > 0.72) {
        const rect = canvas.getBoundingClientRect()
        spawn(e.clientX - rect.left, e.clientY - rect.top)
      }
    }
    const onClick = (e) => {
      const rect = canvas.getBoundingClientRect()
      spawn(e.clientX - rect.left, e.clientY - rect.top)
    }

    const onResize = () => {
      w = canvas.width = canvas.offsetWidth
      h = canvas.height = canvas.offsetHeight
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onClick, { passive: true })
    window.addEventListener('resize', onResize)

    let rafId = 0
    const render = () => {
      rafId = requestAnimationFrame(render)
      ctx.clearRect(0, 0, w, h)
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rp = ripples[i]
        rp.r += 1.65
        rp.alpha *= 0.982
        if (rp.alpha < 0.015 || rp.r > rp.maxR) {
          ripples.splice(i, 1)
          continue
        }
        ctx.beginPath()
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2)
        ctx.strokeStyle = editionRef.current.rippleColor
        ctx.lineWidth = 1.5
        ctx.globalAlpha = rp.alpha
        ctx.stroke()
        ctx.globalAlpha = 1
      }
    }
    render()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onClick)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const handleBottleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -ny * 18, ry: nx * 22 })
  }

  return (
    <ExperienceShell experience={experience} onNavigatePath={onNavigatePath} light>
      <div className="mxs-exp06">
        <canvas ref={canvasRef} className="mxs-exp06__ripples" aria-hidden="true" />

        <section className="mxs-exp06__hero">
          <div className="mxs-container mxs-exp06__grid">
            <div className="mxs-exp06__copy">
              <span className="mxs-exp06__kicker">
                <Droplets size={13} /> MAISON SENSORY · HAUTE PARFUMERIE
              </span>
              <h1 className="mxs-exp06__title">
                Memory,
                <br />
                <span className="mxs-serif-italic">Distilled.</span>
              </h1>
              <p className="mxs-exp06__lead">{edition.mood}</p>

              {/* Fragrance Edition Selector */}
              <div className="mxs-exp06__editions">
                {EDITIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`mxs-exp06__ed-btn ${edition.id === item.id ? 'is-active' : ''}`}
                    onClick={() => setEdition(item)}
                  >
                    {item.name}
                  </button>
                ))}
              </div>

              {/* Olfactory Pyramid Explorer */}
              <div className="mxs-exp06__pyramid">
                <div className="mxs-exp06__note-tabs">
                  {['top', 'heart', 'base'].map((layer) => (
                    <button
                      key={layer}
                      type="button"
                      className={`mxs-exp06__note-tab ${activeNote === layer ? 'is-active' : ''}`}
                      onClick={() => setActiveNote(layer)}
                    >
                      {layer} Notes
                    </button>
                  ))}
                </div>
                <div className="mxs-exp06__note-body">
                  <span>{activeNote.toUpperCase()} ACCORD</span>
                  <strong>{edition.notes[activeNote]}</strong>
                </div>
              </div>
            </div>

            {/* Floating Sculptural Perfume Flacon */}
            <div
              className="mxs-exp06__flacon-stage"
              onMouseMove={handleBottleMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            >
              <div
                className="mxs-exp06__flacon"
                style={{
                  transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                }}
              >
                <div className="mxs-exp06__cap" />
                <div className="mxs-exp06__neck" />
                <div className="mxs-exp06__glass">
                  <div className="mxs-exp06__liquid" style={{ background: edition.liquid }} />
                  <div className="mxs-exp06__label">
                    <span>SENSORY</span>
                    <strong>{edition.name.split('·')[1]?.trim()}</strong>
                    <em>EAU DE PARFUM · 100 ML</em>
                  </div>
                </div>
              </div>
              <span className="mxs-exp06__hint">MOVE POINTER TO TILT FLACON &amp; RIPPLE SILK</span>
            </div>
          </div>
        </section>
      </div>
    </ExperienceShell>
  )
}
