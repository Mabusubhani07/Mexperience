import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { DoorOpen, Flame, RotateCcw } from 'lucide-react'
import ExperienceShell from '../components/ExperienceShell'
import StudioBrandMark from '../components/StudioBrandMark'
import WorldFooterSuite from '../components/WorldFooterSuite'
import { getWorldBySlug } from '../samplesData'

const MANSION_ROOMS = [
  {
    id: 'crypt',
    room: 'CHAMBER I · THE CODE CRYPT',
    service: 'Premium Website Development',
    whisper: 'Where resilient architecture awakens in pitch darkness.',
    details:
      'M Experience Studio crafts clean, lightning-fast React, TypeScript, and modern web platforms engineered to survive scale, traffic spikes, and time.',
    deliverables: ['Custom Frontend & Full-Stack Sites', 'Clean Modular Architecture', 'SEO & Core Web Vitals'],
  },
  {
    id: 'parlor',
    room: 'CHAMBER II · THE MIRROR PARLOR',
    service: 'Interactive Design',
    whisper: 'Every reflection answers the visitor’s gaze.',
    details:
      'We design tactile, cursor-responsive interfaces and narrative micro-interactions that turn ordinary scrolling into unforgettable brand theatre.',
    deliverables: ['Interactive Brand Flagships', 'Custom Cursor & Magnetic UI', 'Story-Driven UX'],
  },
  {
    id: 'attic',
    room: 'CHAMBER III · THE DIMENSIONAL ATTIC',
    service: '3D Web Experiences',
    whisper: 'Objects float free of flat screens.',
    details:
      'Using Three.js, React Three Fiber, and custom GLSL shaders, M Experience Studio brings 3D products, worlds, and sculptures directly into the browser.',
    deliverables: ['Three.js & WebGL Scenes', 'Interactive 3D Product Showcases', 'Custom GLSL Shaders'],
  },
  {
    id: 'gallery',
    room: 'CHAMBER IV · THE PHANTOM GALLERY',
    service: 'Motion Design & Animation',
    whisper: 'Still portraits begin to breathe.',
    details:
      'Precision GSAP ScrollTrigger choreography and Framer Motion transitions lend cinematic weight and atmospheric drama to every frame.',
    deliverables: ['GSAP Scroll Choreography', 'Page & Reveal Transitions', '60 FPS Fluid Motion'],
  },
]

export default function World01HauntedMansion({ onNavigatePath }) {
  const world = getWorldBySlug('haunted-mansion')
  const [doorsOpen, setDoorsOpen] = useState(false)
  const [activeRoom, setActiveRoom] = useState(MANSION_ROOMS[0])
  const [lantern, setLantern] = useState({ x: 50, y: 38 })

  useEffect(() => {
    const t = window.setTimeout(() => setDoorsOpen(true), 520)
    return () => window.clearTimeout(t)
  }, [])

  const replayDoors = () => {
    setDoorsOpen(false)
    window.setTimeout(() => setDoorsOpen(true), 480)
  }

  return (
    <ExperienceShell experience={world} onNavigatePath={onNavigatePath}>
      <div
        className="mxs-w01"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          setLantern({
            x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100,
            y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100,
          })
        }}
      >
        {/* Gothic Mansion Doors Cinematic Opening */}
        <div className={`mxs-w01__doors ${doorsOpen ? 'is-open' : ''}`} aria-hidden="true">
          <div className="mxs-w01__door mxs-w01__door--left">
            <span className="mxs-w01__knocker" />
          </div>
          <div className="mxs-w01__door mxs-w01__door--right">
            <span className="mxs-w01__knocker" />
          </div>
        </div>

        {/* Hero Manor Entrance */}
        <section className="mxs-w01__hero">
          <div
            className="mxs-w01__lantern"
            style={{
              background: `radial-gradient(circle at ${lantern.x}% ${lantern.y}%, rgba(216, 155, 90, 0.28), transparent 40%)`,
            }}
            aria-hidden="true"
          />
          <div className="mxs-w01__fog" aria-hidden="true" />

          <div className="mxs-container mxs-w01__hero-inner">
            <StudioBrandMark accent={world.accent} subtitle="The Haunted Mansion" />
            <span className="mxs-w01__kicker">
              <Flame size={13} /> ENTER AT YOUR OWN WONDER · WORLD 01
            </span>
            <h1 className="mxs-w01__title">
              Where Shadows
              <br />
              <span className="mxs-serif-italic">Awaken Into Code.</span>
            </h1>
            <p className="mxs-w01__lead">
              Step inside the midnight manor of <strong>M Experience Studio</strong>. Every locked
              chamber holds one of our digital disciplines—from creative frontend engineering to
              real-time 3D illusions.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1.75rem' }}>
              <a href="#world-services" className="mxs-w01__btn">
                <DoorOpen size={15} />
                <span>Explore The Chambers</span>
              </a>
              <button type="button" className="mxs-chrome-pill" onClick={replayDoors}>
                <RotateCcw size={14} />
                <span>Replay Gothic Doors</span>
              </button>
            </div>
          </div>
        </section>

        {/* Interactive 4-Room Mansion Explorer */}
        <section id="world-services" className="mxs-w01__rooms">
          <div className="mxs-container">
            <span className="mxs-w01__kicker">FOUR CHAMBERS OF M EXPERIENCE STUDIO</span>
            <h2 className="mxs-w01__section-title">Open a Door to Uncover Our Craft</h2>

            <div className="mxs-w01__room-grid">
              <div className="mxs-w01__door-list" role="tablist">
                {MANSION_ROOMS.map((room, idx) => (
                  <button
                    key={room.id}
                    type="button"
                    role="tab"
                    aria-selected={activeRoom.id === room.id}
                    className={`mxs-w01__door-card ${activeRoom.id === room.id ? 'is-active' : ''}`}
                    onClick={() => setActiveRoom(room)}
                  >
                    <span>0{idx + 1}</span>
                    <div>
                      <strong>{room.room}</strong>
                      <small>{room.service}</small>
                    </div>
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeRoom.id}
                  className="mxs-w01__room-stage"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4 }}
                >
                  <span className="mxs-w01__kicker">{activeRoom.room}</span>
                  <h3>{activeRoom.service}</h3>
                  <p className="mxs-w01__whisper">&ldquo;{activeRoom.whisper}&rdquo;</p>
                  <p className="mxs-w01__room-desc">{activeRoom.details}</p>
                  <div className="mxs-suite__chips">
                    {activeRoom.deliverables.map((d) => (
                      <span key={d} className="mxs-suite__chip">
                        {d}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        <WorldFooterSuite
          worldTitle="The Haunted Mansion"
          accent={world.accent}
          approachKicker="M EXPERIENCE STUDIO · THE ALCHEMY"
          approachTitle="How We Summon Living Digital Experiences"
          approachSteps={[
            {
              title: 'Atmospheric Concepting',
              desc: 'We begin in shadow—mapping mood, narrative tension, and the emotional pulse of your brand.',
            },
            {
              title: 'Architectural Rigging',
              desc: 'We engineer clean React, GSAP, and Three.js structures so complex illusions run effortlessly.',
            },
            {
              title: 'Illumination & Polish',
              desc: 'Every transition, light reflection, and responsive breakpoint is tuned until it feels uncanny.',
            },
          ]}
          contactHeading="Even the impossible can be brought to life. M Experience Studio."
          closingQuote="“Even the impossible can be brought to life. M Experience Studio.”"
          onNavigatePath={onNavigatePath}
        />
      </div>
    </ExperienceShell>
  )
}
