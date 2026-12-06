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
    id: 'writing',
    code: 'ACT I · THE WRITTEN WORD',
    label: '01 Writing',
    kicker: 'FIRST THOUGHT → STORY BLUEPRINT',
    title: 'An Idea Finds Its Voice On Paper.',
    description:
      'Like a quiet courtyard evening by warm lamplight, every project begins with honest words—shaping rhythm, emotion, and narrative structure before a camera ever rolls.',
  },
  {
    id: 'photography',
    code: 'ACT II · STILL LIGHT',
    label: '02 Photography',
    kicker: 'NATURAL LIGHT → HUMAN STILLNESS',
    title: 'Atmosphere Held Inside The Frame.',
    description:
      'From Udaipur’s amber twilight over water to early morning fog, we study how natural Indian light holds silence, longing, and memory in a single frame.',
  },
  {
    id: 'filmmaking',
    code: 'ACT III · MOVING CINEMA',
    label: '03 Filmmaking',
    kicker: '2.39:1 SCOPE → LIVING MOTION',
    title: 'Stillness Awakens Into Cinema.',
    description:
      'Monsoon rain beneath a lonely streetlamp, gentle pacing, and soulful sound design—transforming written emotion into moving-image experiences.',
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
            <span className="mx-eyebrow">Experimental Reel — One Continuous Story</span>
            <h2 id="experimental-heading" className="mx-heading" style={{ marginTop: '1rem' }}>
              Word. Lens.
              <span className="mx-serif-italic" style={{ color: 'var(--accent)', marginLeft: '0.28em' }}>
                Motion.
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
            <span>CREATIVE JOURNEY · CONCEPT VISUALIZER</span>
            <span>{current.code}</span>
            <span>INDIAN MOOD REFERENCES</span>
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
                  <div className="morph-screenplay__slug">CONCEPT ILLUSTRATION — HOW A STORY BEGINS</div>
                  <p className="morph-screenplay__body">
                    Your idea arrives as a quiet memory, a notebook margin, or an untold Indian
                    story. Together we shape it into clear prose, poetry, or a screenplay ready for
                    the screen.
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
                  <div className="morph-lens">
                    <span className="morph-lens__ring" aria-hidden="true" />
                    <div className="morph-lens__photo">
                      <img
                        src="/media/india-udaipur-pichola.webp"
                        alt="Evening twilight on Lake Pichola in Udaipur — credited Indian visual mood reference"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                  <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.52)', textAlign: 'center' }}>
                    Mood Reference: Lake Pichola, Udaipur · Photo: Kandukuru Nagarjun (CC BY 2.0)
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
                    <span>MOOD REFERENCE · 2.39:1 SCOPE</span>
                    <span>KOLKATA MONSOON NIGHT</span>
                  </div>
                  <div className="morph-cinema__viewport">
                    <img
                      src="/media/india-kolkata-rain.webp"
                      alt="Monsoon rain under a night streetlamp in Kolkata — credited Indian visual mood reference"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="morph-cinema__chromatic" aria-hidden="true" />
                  </div>
                  <div className="morph-cinema__bars">
                    <span>NOT SHOT BY MEXPERIENCE STUDIO</span>
                    <span>PHOTO: PARAMANU SARKAR (CC BY-SA 4.0)</span>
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
