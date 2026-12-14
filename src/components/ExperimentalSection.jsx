import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useMediaQuery } from '../hooks/useMediaQuery'

gsap.registerPlugin(ScrollTrigger)

const ExperimentalCanvas3D = lazy(() => import('./ExperimentalCanvas3D'))

const EXPERIMENTAL_ACTS = [
  {
    id: 'architecture',
    code: 'ACT I · CODE & ARCHITECTURE',
    label: '01 Architecture',
    kicker: 'BLANK EDITOR → CLEAN SYSTEMS',
    title: 'Software Shaped Around Real People.',
    description:
      'Every project begins with structure — stripping away bloated templates to build fast, reliable, custom-coded websites and web software from first principles.',
  },
  {
    id: 'interactive',
    code: 'ACT II · INTERACTIVE 3D',
    label: '02 Interactive 3D',
    kicker: 'WEBGL & PHYSICS → TACTILE DEPTH',
    title: 'Interfaces That Respond Like Physical Objects.',
    description:
      'Spring physics, real-time Three.js scenes, and 60 FPS scroll choreography that turn passive pages into living digital spaces without ever lagging.',
  },
  {
    id: 'story',
    code: 'ACT III · WORDS & MOTION',
    label: '03 Story & Film',
    kicker: 'COPY · SCRIPTS · EDITING',
    title: 'Engineering Paired With Human Storytelling.',
    description:
      'When your product also needs sharp copy, a launch edit, or a short-film script, we write and cut with the same restraint and precision as our code.',
  },
]

export default function ExperimentalSection() {
  const sectionRef = useRef(null)
  const [activeAct, setActiveAct] = useState(0)
  const [shouldMount3D, setShouldMount3D] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  const isWideEnough = useMediaQuery('(min-width: 768px)')

  // Lazy-mount 3D canvas only when section approaches viewport
  useEffect(() => {
    const el = sectionRef.current
    if (!el || prefersReducedMotion || !isWideEnough) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldMount3D(true)
          observer.disconnect()
        }
      },
      { rootMargin: '250px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [prefersReducedMotion, isWideEnough])

  // Synchronize acts gently as user scrolls through the section
  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion) return

    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top 55%',
      end: 'bottom 45%',
      onUpdate: (self) => {
        const idx = Math.min(2, Math.floor(self.progress * 3))
        setActiveAct(idx)
      },
    })

    return () => st.kill()
  }, [prefersReducedMotion])

  const current = EXPERIMENTAL_ACTS[activeAct]

  return (
    <section
      id="experimental"
      ref={sectionRef}
      className="experimental"
      aria-labelledby="experimental-heading"
    >
      {/* Selective WebGL 3D Cinema Optics + Floating Film Strips */}
      {shouldMount3D && !prefersReducedMotion && isWideEnough ? (
        <Suspense fallback={null}>
          <ExperimentalCanvas3D activeAct={activeAct} />
        </Suspense>
      ) : null}

      <div className="film-burn" aria-hidden="true" />

      <div className="mx-container experimental__inner">
        <div className="experimental__top">
          <div>
            <span className="mx-eyebrow">Studio Lab — Inside The Craft</span>
            <h2 id="experimental-heading" className="mx-heading" style={{ marginTop: '1rem' }}>
              Code. Motion.
              <span className="mx-serif-italic" style={{ color: 'var(--accent)', marginLeft: '0.28em' }}>
                Story.
              </span>
            </h2>
          </div>

          <div className="experimental__act-tabs" role="tablist" aria-label="Experimental film sequence acts">
            {EXPERIMENTAL_ACTS.map((act, idx) => (
              <button
                key={act.id}
                type="button"
                role="tab"
                aria-selected={activeAct === idx}
                className={`experimental__act-btn ${activeAct === idx ? 'is-active' : ''}`}
                onClick={() => setActiveAct(idx)}
              >
                {act.label}
              </button>
            ))}
          </div>
        </div>

        <div className="experimental__stage glow-border">
          <div className="experimental__hud" aria-hidden="true">
            <span>MAAB TECH LAB</span>
            <span>{current.code}</span>
            <span>BENGALURU · 2026</span>
          </div>

          {/* Left Narrative */}
          <div className="experimental__story">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
                transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
              >
                <div className="experimental__act-kicker">{current.kicker}</div>
                <h3 className="experimental__act-title" style={{ marginTop: '0.65rem' }}>
                  {current.title}
                </h3>
                <p className="experimental__act-desc" style={{ marginTop: '1rem' }}>
                  {current.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="experimental__progress">
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.72rem', letterSpacing: '0.2em', color: 'var(--accent)' }}>
                0{activeAct + 1} / 03
              </span>
              <div className="experimental__progress-track">
                <div
                  className="experimental__progress-fill"
                  style={{ width: `${((activeAct + 1) / 3) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Right Transforming Visual Chamber */}
          <div className="experimental__chamber">
            <AnimatePresence mode="wait">
              {activeAct === 0 ? (
                <motion.div
                  key="act-writing"
                  className="morph-screenplay"
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92, rotateY: -12 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.06, filter: 'blur(6px)' }}
                  transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
                >
                  <div className="morph-screenplay__slug">ARCHITECTURE — ZERO-TEMPLATE ENGINEERING</div>
                  <p className="morph-screenplay__body">
                    Clean typography, tactile grids, fast load budgets, and custom component systems
                    written specifically for your product — never recycled from generic kits.
                  </p>
                  <div className="morph-screenplay__pages" aria-hidden="true">
                    <span className="morph-screenplay__page-sheet" />
                    <span className="morph-screenplay__page-sheet" style={{ transform: 'translateY(-6px)' }} />
                    <span className="morph-screenplay__page-sheet" style={{ transform: 'translateY(-12px)', borderColor: 'rgba(214,167,122,0.5)' }} />
                  </div>
                </motion.div>
              ) : activeAct === 1 ? (
                <motion.div
                  key="act-photo"
                  style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.85rem', width: '100%' }}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.78, rotate: -18 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.18, filter: 'blur(8px)' }}
                  transition={{ duration: 0.62, ease: [0.19, 1, 0.22, 1] }}
                >
                  <div className="morph-lens" style={{ borderColor: 'rgba(255,255,255,0.24)', background: '#0e1d42' }}>
                    <span className="morph-lens__ring" aria-hidden="true" style={{ borderColor: '#FF3B1D' }} />
                    <div
                      className="morph-lens__photo"
                      style={{
                        display: 'grid',
                        placeItems: 'center',
                        background: '#0e1d42',
                      }}
                    >
                      <svg viewBox="0 0 180 180" style={{ width: '74%', height: '74%' }} fill="none">
                        <ellipse cx="90" cy="90" rx="68" ry="24" transform="rotate(-24 90 90)" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
                        <ellipse cx="90" cy="90" rx="68" ry="24" transform="rotate(24 90 90)" stroke="#FF3B1D" strokeWidth="1.6" />
                        <polygon points="90,26 142,56 142,124 90,154 38,124 38,56" stroke="#ffffff" strokeWidth="1.5" />
                        <circle cx="90" cy="90" r="7" fill="#FF3B1D" />
                      </svg>
                    </div>
                  </div>
                  <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.68)', textAlign: 'center', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
                    Three.js · Spring Physics · 60 FPS WebGL
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key="act-film"
                  className="morph-cinema"
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.08, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.65, ease: [0.19, 1, 0.22, 1] }}
                >
                  <div className="morph-cinema__bars">
                    <span>2.39:1 SCOPE · STORY &amp; MOTION</span>
                    <span>MAAB TECH STUDIO</span>
                  </div>
                  <div
                    className="morph-cinema__viewport"
                    style={{
                      display: 'grid',
                      placeItems: 'center',
                      background:
                        'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px), #0e1d42',
                      backgroundSize: '28px 28px',
                    }}
                  >
                    <svg viewBox="0 0 320 140" style={{ width: '82%', height: 'auto' }} fill="none">
                      <rect x="18" y="20" width="284" height="100" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
                      <line x1="18" y1="70" x2="302" y2="70" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
                      <line x1="160" y1="20" x2="160" y2="120" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
                      <circle cx="160" cy="70" r="28" stroke="#FF3B1D" strokeWidth="1.8" />
                      <polygon points="152,58 176,70 152,82" fill="#ffffff" />
                    </svg>
                  </div>
                  <div className="morph-cinema__bars">
                    <span>COPY · SCRIPTS · EDITING</span>
                    <span>BUILT FROM SCRATCH</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
