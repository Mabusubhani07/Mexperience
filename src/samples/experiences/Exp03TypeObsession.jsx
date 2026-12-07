import { useRef, useState } from 'react'
import ExperienceShell from '../components/ExperienceShell'
import { getExperienceBySlug } from '../samplesData'

const WORDS = ['TYPE', 'OBSESSION', 'KINETIC']

export default function Exp03TypeObsession({ onNavigatePath }) {
  const experience = getExperienceBySlug('type-obsession')
  const stageRef = useRef(null)
  const [pointer, setPointer] = useState({ x: -999, y: -999 })
  const [force, setForce] = useState(52)
  const [stretch, setStretch] = useState(1.25)
  const [inverted, setInverted] = useState(false)

  const handleMove = (e) => {
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect) return
    setPointer({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  return (
    <ExperienceShell experience={experience} onNavigatePath={onNavigatePath} light={!inverted}>
      <div className={`mxs-exp03 ${inverted ? 'is-inverted' : ''}`}>
        {/* Kinetic Playground Header */}
        <section
          ref={stageRef}
          className="mxs-exp03__hero"
          onMouseMove={handleMove}
          onMouseLeave={() => setPointer({ x: -999, y: -999 })}
        >
          <div className="mxs-container">
            <div className="mxs-exp03__toolbar">
              <span>EXPERIMENTAL TYPOGRAPHY LAB · MOVE CURSOR ACROSS LETTERS</span>
              <div className="mxs-exp03__sliders">
                <label>
                  Repel {force}px
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={force}
                    onChange={(e) => setForce(Number(e.target.value))}
                  />
                </label>
                <label>
                  Stretch {stretch.toFixed(2)}x
                  <input
                    type="range"
                    min="0.8"
                    max="1.8"
                    step="0.05"
                    value={stretch}
                    onChange={(e) => setStretch(Number(e.target.value))}
                  />
                </label>
                <button
                  type="button"
                  className="mxs-exp03__toggle"
                  onClick={() => setInverted((v) => !v)}
                >
                  {inverted ? 'Light Paper' : 'Ink Noir'}
                </button>
              </div>
            </div>

            <div className="mxs-exp03__kinetic-stack" aria-label="Interactive kinetic typography">
              {WORDS.map((word, wIdx) => (
                <div key={word} className="mxs-exp03__word-row">
                  {word.split('').map((ch, cIdx) => {
                    const approxX = 80 + cIdx * 105
                    const approxY = 120 + wIdx * 155
                    const dx = approxX - pointer.x
                    const dy = approxY - pointer.y
                    const dist = Math.hypot(dx, dy)
                    const radius = 240
                    const factor = dist < radius ? (1 - dist / radius) : 0
                    const tx = factor * (dx / (dist || 1)) * force
                    const ty = factor * (dy / (dist || 1)) * force
                    const rot = factor * (dx > 0 ? 14 : -14)
                    const sy = 1 + factor * (stretch - 1)

                    return (
                      <span
                        key={`${word}-${cIdx}`}
                        className={`mxs-exp03__letter ${wIdx === 1 ? 'is-serif' : ''}`}
                        style={{
                          transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg) scaleY(${sy.toFixed(2)})`,
                          color: factor > 0.35 ? '#E6482E' : undefined,
                        }}
                      >
                        {ch}
                      </span>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Text-Masked Image Portal */}
        <section className="mxs-exp03__mask-section">
          <div className="mxs-container">
            <p className="mxs-exp03__caption">02 · IMAGE-MASKED MONUMENTAL DISPLAY</p>
            <div className="mxs-exp03__masked-word">LETTERS AS ARCHITECTURE</div>
          </div>
        </section>

        {/* Opposing Kinetic Marquees */}
        <section className="mxs-exp03__ribbons" aria-hidden="true">
          <div className="mxs-exp03__ribbon">
            <span>STRETCH · DISPLACE · DISTORT · KERN · BREATHE · </span>
            <span>STRETCH · DISPLACE · DISTORT · KERN · BREATHE · </span>
          </div>
          <div className="mxs-exp03__ribbon is-reverse">
            <span>SERIF MEETS GROTESK · FORM FOLLOWS MOTION · </span>
            <span>SERIF MEETS GROTESK · FORM FOLLOWS MOTION · </span>
          </div>
        </section>

        {/* Swiss Editorial Grid Composition */}
        <section className="mxs-exp03__poster">
          <div className="mxs-container mxs-exp03__poster-grid">
            <div className="mxs-exp03__poster-cell">
              <span className="mxs-exp03__giant-num">01</span>
              <h3>Negative Space</h3>
              <p>Whitespace is not empty—it is the tension holding every glyph upright.</p>
            </div>
            <div className="mxs-exp03__poster-cell">
              <span className="mxs-exp03__giant-num">02</span>
              <h3>Kinetic Weight</h3>
              <p>Velocity turns static ink into physical choreography across the viewport.</p>
            </div>
            <div className="mxs-exp03__poster-cell">
              <span className="mxs-exp03__giant-num">03</span>
              <h3>Radical Scale</h3>
              <p>When type exceeds the frame, reading transforms into spatial immersion.</p>
            </div>
          </div>
        </section>
      </div>
    </ExperienceShell>
  )
}
