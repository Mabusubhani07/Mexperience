import { useEffect, useId, useRef, useState } from 'react'
import * as THREE from 'three'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Check, X, Sparkles } from 'lucide-react'

/**
 * 1. CircularStamp — Lumen & Co. style continuously rotating circular typographic stamp
 */
export function CircularStamp({ text = 'CRAFTED BY STUDIO • LIVE EXPERIENCE • ', color = 'currentColor', size = 104 }) {
  const pathId = useId()
  return (
    <div className="mxmp-stamp" style={{ width: size, height: size, color }} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="mxmp-stamp__svg">
        <defs>
          <path id={pathId} d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0" />
        </defs>
        <text className="mxmp-stamp__text" fill="currentColor">
          <textPath href={`#${pathId}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="mxmp-stamp__core">✦</span>
    </div>
  )
}

/**
 * 2. LiquidWaveHeading — Helio&Co "FLARE" style liquid wave-distorted kinetic typography
 */
export function LiquidWaveHeading({ text, className = '', accent = '#111', frequency = '0.015 0.04', scale = 18 }) {
  const filterId = useId()
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className={`mxmp-liquid ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <svg width="0" height="0" className="mxmp-hidden-svg" aria-hidden="true">
        <defs>
          <filter id={filterId}>
            <feTurbulence
              type="turbulence"
              baseFrequency={hovered ? '0.025 0.08' : frequency}
              numOctaves="2"
              result="noise"
            >
              <animate
                attributeName="baseFrequency"
                dur="6s"
                values="0.012 0.03; 0.022 0.065; 0.012 0.03"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale={hovered ? scale * 1.6 : scale} />
          </filter>
        </defs>
      </svg>
      <span
        className="mxmp-liquid__text"
        style={{
          color: accent,
          filter: `url(#${filterId})`,
        }}
      >
        {text}
      </span>
    </div>
  )
}

/**
 * 3. ScrollDrawPath — Lumen & Co. style scroll-scrubbed Bezier SVG ribbon winding through numbered nodes
 */
export function ScrollDrawPath({
  steps = [],
  strokeColor = '#1E40FF',
  nodeBg = '#0B0F1A',
  nodeText = '#FFFFFF',
  eyebrow = 'THE PROCESS',
  heading = 'How it unfolds',
  theme = 'light',
}) {
  const containerRef = useRef(null)
  const [progress, setProgress] = useState(0.12)

  useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 800
      const raw = (vh * 0.78 - rect.top) / (rect.height + vh * 0.25)
      setProgress(Math.max(0.05, Math.min(1, raw)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const pathLength = 1520
  const dashOffset = pathLength * (1 - progress)

  return (
    <section
      ref={containerRef}
      className={`mxmp-ribbon mxmp-ribbon--${theme}`}
      style={{ '--ribbon-accent': strokeColor }}
    >
      <div className="mxmp-ribbon__header">
        <span className="mxmp-eyebrow">{eyebrow}</span>
        <h2 className="mxmp-ribbon__title">{heading}</h2>
      </div>

      <div className="mxmp-ribbon__stage">
        <svg
          className="mxmp-ribbon__svg"
          viewBox="0 0 900 560"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M -20 90 C 210 20, 440 40, 440 165 C 440 280, 230 225, 290 325 C 345 415, 720 265, 760 390 C 795 495, 580 540, 380 520"
            stroke="currentColor"
            strokeOpacity="0.1"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <path
            d="M -20 90 C 210 20, 440 40, 440 165 C 440 280, 230 225, 290 325 C 345 415, 720 265, 760 390 C 795 495, 580 540, 380 520"
            stroke={strokeColor}
            strokeWidth="22"
            strokeLinecap="round"
            strokeDasharray={pathLength}
            strokeDashoffset={dashOffset}
            style={{ transition: 'stroke-dashoffset 80ms linear' }}
          />
        </svg>

        <div className="mxmp-ribbon__grid">
          {steps.map((s, idx) => {
            const threshold = (idx + 0.35) / Math.max(steps.length, 1)
            const active = progress >= threshold
            return (
              <div
                key={s.num}
                className={`mxmp-ribbon__step ${active ? 'is-active' : ''}`}
                style={{ '--step-idx': idx }}
              >
                <span
                  className="mxmp-ribbon__node"
                  style={{
                    background: active ? nodeBg : 'transparent',
                    color: active ? nodeText : strokeColor,
                    borderColor: strokeColor,
                  }}
                >
                  {s.num}
                </span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/**
 * 4. ScrollPrismMarquee — Lumen & Co. style giant serif marquee behind a scroll-rotating 3D metric cube
 */
export function ScrollPrismMarquee({
  marqueeText = 'craft in motion • designed to hold attention • ',
  faces = [],
  theme = 'light',
  accent = '#1E40FF',
}) {
  const sectionRef = useRef(null)
  const [angle, setAngle] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 800
      const ratio = (vh - rect.top) / (vh + rect.height)
      setAngle(Math.max(-0.2, Math.min(1.2, ratio)) * 270)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const safeFaces = faces.slice(0, 4)

  return (
    <section
      ref={sectionRef}
      className={`mxmp-prism mxmp-prism--${theme}`}
      style={{ '--prism-accent': accent }}
    >
      <div className="mxmp-prism__marquee" aria-hidden="true">
        <div
          className="mxmp-prism__track"
          style={{ transform: `translate3d(${-angle * 1.4}px, 0, 0)` }}
        >
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>

      <div className="mxmp-prism__viewport">
        <div
          className="mxmp-prism__cube"
          style={{
            transform: `rotateX(-6deg) rotateY(${-angle}deg)`,
          }}
        >
          {safeFaces.map((face, i) => (
            <div key={face.label} className={`mxmp-prism__face mxmp-prism__face--${i}`}>
              {face.image && <img src={face.image} alt="" className="mxmp-prism__bg" />}
              <div className="mxmp-prism__tint" />
              <div className="mxmp-prism__inner">
                <span className="mxmp-prism__label">{face.label}</span>
                <strong className="mxmp-prism__val">{face.value}</strong>
                {face.sub && <small>{face.sub}</small>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/**
 * 5. ScrollZTunnel — Lumen & Co. style Z-depth perspective gallery converging on a glowing crystal star
 */
export function ScrollZTunnel({
  cards = [],
  eyebrow = 'ARCHIVE IN MOTION',
  emblemLabel = 'ENTER THE EXPERIENCE',
  accent = '#2563EB',
  bg = '#03050C',
}) {
  const ref = useRef(null)
  const [p, setP] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight)
      const val = Math.max(0, Math.min(1, -rect.top / scrollable))
      setP(val)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const starScale = Math.max(0, (p - 0.62) / 0.38)

  return (
    <section
      ref={ref}
      className="mxmp-tunnel"
      style={{ '--tunnel-accent': accent, background: bg }}
    >
      <div className="mxmp-tunnel__sticky">
        <span className="mxmp-tunnel__eyebrow">{eyebrow}</span>

        <div className="mxmp-tunnel__stage">
          {cards.map((card, i) => {
            const slot = i / Math.max(cards.length, 1)
            const local = (p - slot * 0.65) * 2.4
            const z = -900 + local * 1200
            const opacity = local < 0 ? 0.15 : local > 1.2 ? Math.max(0, 1 - (local - 1.2) * 3) : Math.min(1, local * 1.8)
            const xOffsets = [-28, 24, -14, 28, -20]
            const yOffsets = [-12, 16, -6, -18, 14]
            const tx = xOffsets[i % xOffsets.length]
            const ty = yOffsets[i % yOffsets.length]

            return (
              <div
                key={card.title}
                className="mxmp-tunnel__card"
                style={{
                  transform: `translate3d(${tx}vw, ${ty}vh, ${z}px) scale(${0.85 + Math.max(0, local) * 0.25})`,
                  opacity,
                }}
              >
                {card.image && <img src={card.image} alt={card.title} />}
                <div className="mxmp-tunnel__card-copy">
                  <span>{card.tag}</span>
                  <strong>{card.title}</strong>
                </div>
              </div>
            )
          })}

          <div
            className="mxmp-tunnel__star"
            style={{
              opacity: starScale,
              transform: `scale(${0.4 + starScale * 0.75}) rotate(${p * 180}deg)`,
            }}
          >
            <svg viewBox="0 0 160 160" className="mxmp-tunnel__star-svg" aria-hidden="true">
              {Array.from({ length: 8 }).map((_, idx) => (
                <polygon
                  key={idx}
                  points="80,8 88,68 80,80 72,68"
                  fill={accent}
                  fillOpacity="0.88"
                  stroke="#FFFFFF"
                  strokeOpacity="0.55"
                  strokeWidth="1"
                  transform={`rotate(${idx * 45} 80 80)`}
                />
              ))}
              <circle cx="80" cy="80" r="10" fill="#FFFFFF" />
            </svg>
            <span className="mxmp-tunnel__emblem-label">{emblemLabel}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

/**
 * 6. Pinned3DScrollStage — Helio&Co style sticky 3D centerpiece rotating across bold outline + filled display chapters
 */
export function Pinned3DScrollStage({
  chapters = [],
  shape = 'bottle', // 'bottle' | 'vinyl' | 'villa' | 'diamond' | 'car' | 'kettle' | 'vessel'
  color = '#FF4D1A',
  accent = '#FACC15',
  bg = '#070606',
  textColor = '#FFFFFF',
  onChapterCta,
}) {
  const containerRef = useRef(null)
  const canvasHostRef = useRef(null)
  const progressRef = useRef(0)
  const [activeIdx, setActiveIdx] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = Math.max(1, el.offsetHeight - window.innerHeight)
      const p = Math.max(0, Math.min(1, -rect.top / total))
      progressRef.current = p
      const idx = Math.min(chapters.length - 1, Math.floor(p * chapters.length))
      setActiveIdx(idx)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [chapters.length])

  useEffect(() => {
    const host = canvasHostRef.current
    if (!host) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(40, host.clientWidth / Math.max(host.clientHeight, 1), 0.1, 100)
    camera.position.set(0, 0.2, 6.2)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(host.clientWidth, host.clientHeight)
    host.appendChild(renderer.domElement)

    const keyLight = new THREE.DirectionalLight('#ffffff', 2.6)
    keyLight.position.set(4, 5, 6)
    scene.add(keyLight)

    const rimLight = new THREE.PointLight(accent, 5, 18)
    rimLight.position.set(-4, -2, 4)
    scene.add(rimLight)

    const fillLight = new THREE.AmbientLight('#ffffff', 0.8)
    scene.add(fillLight)

    const root = new THREE.Group()
    scene.add(root)

    const matMain = new THREE.MeshPhysicalMaterial({
      color,
      metalness: shape === 'diamond' ? 0.1 : 0.45,
      roughness: shape === 'diamond' ? 0.04 : 0.18,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      transmission: shape === 'bottle' || shape === 'diamond' ? 0.35 : 0,
      thickness: 1.2,
    })

    const matAccent = new THREE.MeshStandardMaterial({
      color: accent,
      metalness: 0.75,
      roughness: 0.2,
    })

    if (shape === 'bottle' || shape === 'vessel') {
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.72, 2.35, 40), matMain)
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.56, 1.05, 36), matMain)
      neck.position.y = 1.65
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.44, 32), matAccent)
      cap.position.y = 2.32
      const labelBand = new THREE.Mesh(
        new THREE.CylinderGeometry(0.69, 0.73, 0.9, 40, 1, true),
        new THREE.MeshStandardMaterial({ color: accent, roughness: 0.35, metalness: 0.2, side: THREE.DoubleSide })
      )
      labelBand.position.y = -0.1
      root.add(body, neck, cap, labelBand)
      root.rotation.z = -Math.PI / 2.05
    } else if (shape === 'vinyl') {
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.75, 0.08, 64), matMain)
      disc.rotation.x = Math.PI / 2
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.03, 16, 64), matAccent)
      const label = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 0.11, 36), matAccent)
      label.rotation.x = Math.PI / 2
      const ticket = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.15, 0.09), matMain)
      ticket.position.set(0.35, -0.35, 0.45)
      root.add(disc, ring, label, ticket)
    } else if (shape === 'villa') {
      const slab1 = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.22, 1.8), matMain)
      slab1.position.y = -0.7
      const slab2 = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.2, 1.6), matAccent)
      slab2.position.set(0.25, 0.15, 0)
      const slab3 = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.18, 1.4), matMain)
      slab3.position.set(-0.2, 0.95, 0.1)
      const glass = new THREE.Mesh(
        new THREE.BoxGeometry(2.2, 1.4, 1.1),
        new THREE.MeshPhysicalMaterial({ color: '#93c5fd', transparent: true, opacity: 0.45, roughness: 0.05 })
      )
      glass.position.y = 0.1
      root.add(slab1, slab2, slab3, glass)
    } else if (shape === 'diamond') {
      const crown = new THREE.Mesh(new THREE.OctahedronGeometry(1.5, 0), matMain)
      crown.scale.set(1.05, 1.25, 1.05)
      const halo = new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.045, 24, 96), matAccent)
      halo.rotation.x = Math.PI / 2.4
      root.add(crown, halo)
    } else if (shape === 'kettle') {
      const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.15, 0.34, 140, 24), matMain)
      const halo = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.04, 16, 80), matAccent)
      root.add(knot, halo)
    } else {
      const hull = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.55, 1.45), matMain)
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.42, 1.12), matAccent)
      cabin.position.set(-0.1, 0.42, 0)
      root.add(hull, cabin)
    }

    // Orbiting spice/spark particles
    const orbitGroup = new THREE.Group()
    const orbGeo = new THREE.OctahedronGeometry(0.11, 0)
    for (let i = 0; i < 12; i++) {
      const m = new THREE.Mesh(orbGeo, i % 2 === 0 ? matAccent : matMain)
      const a = (i / 12) * Math.PI * 2
      m.position.set(Math.cos(a) * 2.55, Math.sin(a * 1.5) * 1.15, Math.sin(a) * 1.4)
      orbitGroup.add(m)
    }
    scene.add(orbitGroup)

    const onResize = () => {
      if (!host) return
      camera.aspect = host.clientWidth / Math.max(host.clientHeight, 1)
      camera.updateProjectionMatrix()
      renderer.setSize(host.clientWidth, host.clientHeight)
    }
    window.addEventListener('resize', onResize)

    let rafId = 0
    let smoothP = 0
    const tick = (t) => {
      rafId = requestAnimationFrame(tick)
      smoothP += (progressRef.current - smoothP) * 0.08
      const time = t * 0.001
      if (shape === 'bottle' || shape === 'vessel') {
        root.rotation.x = smoothP * Math.PI * 4.5 + Math.sin(time * 0.8) * 0.12
        root.rotation.y = smoothP * Math.PI * 1.2 + Math.cos(time * 0.6) * 0.14
        root.rotation.z = -Math.PI / 2 + Math.sin(smoothP * Math.PI * 2) * 0.25
      } else {
        root.rotation.y = smoothP * Math.PI * 4 + time * 0.35
        root.rotation.x = Math.sin(smoothP * Math.PI * 2) * 0.45 + 0.18
      }
      root.position.y = Math.sin(time * 1.4) * 0.1
      orbitGroup.rotation.y = -smoothP * Math.PI * 2.2 + time * 0.2
      orbitGroup.rotation.z = smoothP * 0.7
      renderer.render(scene, camera)
    }
    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement)
    }
  }, [shape, color, accent])

  return (
    <section
      ref={containerRef}
      className="mxmp-pinned3d"
      style={{ background: bg, color: textColor, '--p3d-accent': accent }}
    >
      <div className="mxmp-pinned3d__canvas-wrap" aria-hidden="true">
        <div ref={canvasHostRef} className="mxmp-pinned3d__canvas" />
      </div>

      <div className="mxmp-pinned3d__chapters">
        {chapters.map((ch, idx) => (
          <div
            key={ch.id}
            className={`mxmp-pinned3d__chapter ${activeIdx === idx ? 'is-active' : ''}`}
          >
            <div className="mxmp-pinned3d__row">
              <div className="mxmp-pinned3d__left">
                {ch.badge && <span className="mxmp-pinned3d__badge">{ch.badge}</span>}
                <h2 className="mxmp-pinned3d__outline">{ch.outlineTitle}</h2>
                <p className="mxmp-pinned3d__copy">{ch.copy}</p>
              </div>
              <div className="mxmp-pinned3d__right">
                <h3 className="mxmp-pinned3d__solid">{ch.solidTitle}</h3>
                {ch.image && (
                  <figure className="mxmp-pinned3d__photo">
                    <img src={ch.image} alt={ch.solidTitle} />
                  </figure>
                )}
                {ch.cta && (
                  <button
                    type="button"
                    className="mxmp-pinned3d__cta"
                    onClick={() => onChapterCta && onChapterCta(ch)}
                  >
                    {ch.cta}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/**
 * 7. InteractiveHotspotStage — "Try the Look" depth-of-field carousel with numbered hotspot pins + live shoppable sidebar
 */
export function InteractiveHotspotStage({
  title = 'Try the Look.',
  subtitle = 'Curated compositions. Tap a pin to inspect each piece.',
  looks = [],
  onAddItem,
  onAddFullLook,
  addedIds = [],
  accent = '#111111',
  theme = 'light',
}) {
  const [activeIndex, setActiveIndex] = useState(Math.min(1, Math.max(0, looks.length - 1)))
  const [inspecting, setInspecting] = useState(false)
  const [activePin, setActivePin] = useState(null)

  const currentLook = looks[activeIndex] || looks[0]
  if (!currentLook) return null

  const total = currentLook.items.reduce((s, it) => s + it.price, 0)
  const bundlePrice = Math.round(total * 0.9)

  return (
    <section
      className={`mxmp-lookstage mxmp-lookstage--${theme}`}
      style={{ '--look-accent': accent }}
    >
      <div className="mxmp-lookstage__main">
        <div className="mxmp-lookstage__top">
          <div>
            {inspecting ? (
              <span className="mxmp-lookstage__look-tag">
                LOOK 0{activeIndex + 1} — <strong>{currentLook.name}</strong>
              </span>
            ) : (
              <>
                <h2 className="mxmp-lookstage__title">{title}</h2>
                <p className="mxmp-lookstage__sub">{subtitle}</p>
              </>
            )}
          </div>
          {inspecting && (
            <button
              type="button"
              className="mxmp-lookstage__close"
              onClick={() => {
                setInspecting(false)
                setActivePin(null)
              }}
              aria-label="Exit inspect mode"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <div className={`mxmp-lookstage__carousel ${inspecting ? 'is-inspecting' : ''}`}>
          {looks.map((look, idx) => {
            const isActive = idx === activeIndex
            const distance = Math.abs(idx - activeIndex)
            return (
              <div
                key={look.id}
                className={`mxmp-lookstage__slide ${isActive ? 'is-active' : ''}`}
                style={{
                  opacity: inspecting ? (isActive ? 1 : 0) : Math.max(0.35, 1 - distance * 0.25),
                  filter: isActive ? 'blur(0px)' : `blur(${Math.min(5, distance * 2.5)}px)`,
                  transform: isActive ? 'scale(1)' : 'scale(0.84)',
                  pointerEvents: inspecting && !isActive ? 'none' : 'auto',
                }}
                onClick={() => {
                  if (!isActive) {
                    setActiveIndex(idx)
                    setActivePin(null)
                  } else {
                    setInspecting(true)
                  }
                }}
              >
                <div className="mxmp-lookstage__frame">
                  <img src={look.image} alt={look.name} />
                  {!inspecting && isActive && (
                    <span className="mxmp-lookstage__pill">Click to inspect pins</span>
                  )}
                  <AnimatePresence>
                    {inspecting &&
                      isActive &&
                      look.items.map((item, pinIdx) => {
                        const isPinOpen = activePin === item.id
                        return (
                          <motion.button
                            key={item.id}
                            type="button"
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            transition={{ delay: pinIdx * 0.08 }}
                            className={`mxmp-lookstage__pin ${isPinOpen ? 'is-open' : ''}`}
                            style={{ left: `${item.x}%`, top: `${item.y}%` }}
                            onClick={(e) => {
                              e.stopPropagation()
                              setActivePin(isPinOpen ? null : item.id)
                            }}
                          >
                            <span>{pinIdx + 1}</span>
                            {isPinOpen && (
                              <div className="mxmp-lookstage__tooltip">
                                <strong>{item.name}</strong>
                                <small>{item.priceLabel}</small>
                              </div>
                            )}
                          </motion.button>
                        )
                      })}
                  </AnimatePresence>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mxmp-lookstage__pager">
          <div className="mxmp-lookstage__dots">
            {looks.map((look, i) => (
              <button
                key={look.id}
                type="button"
                className={i === activeIndex ? 'is-active' : ''}
                onClick={() => {
                  setActiveIndex(i)
                  setActivePin(null)
                }}
              >
                0{i + 1}
              </button>
            ))}
          </div>
          <span className="mxmp-lookstage__caption">{currentLook.name}</span>
        </div>
      </div>

      <aside className="mxmp-lookstage__sidebar">
        <div className="mxmp-lookstage__side-head">
          <span>In this look</span>
          <small>{currentLook.items.length} pieces</small>
        </div>

        <div className="mxmp-lookstage__list">
          {currentLook.items.map((item, idx) => {
            const added = addedIds.includes(item.id)
            const highlighted = activePin === item.id
            return (
              <div
                key={item.id}
                className={`mxmp-lookstage__item ${highlighted ? 'is-highlighted' : ''}`}
                onMouseEnter={() => inspecting && setActivePin(item.id)}
              >
                <div className="mxmp-lookstage__thumb">
                  <img src={item.thumb || currentLook.image} alt={item.name} />
                  <em>{idx + 1}</em>
                </div>
                <div className="mxmp-lookstage__meta">
                  <small>{item.brand}</small>
                  <strong>{item.name}</strong>
                  <span>{item.priceLabel}</span>
                </div>
                <button
                  type="button"
                  className={`mxmp-lookstage__add ${added ? 'is-added' : ''}`}
                  onClick={() => onAddItem && onAddItem(item)}
                  aria-label={`Add ${item.name}`}
                >
                  {added ? <Check size={14} /> : <Plus size={14} />}
                </button>
              </div>
            )
          })}
        </div>

        <div className="mxmp-lookstage__bundle">
          <div>
            <strong>Complete the look</strong>
            <small>10% curated set savings</small>
          </div>
          <div className="mxmp-lookstage__prices">
            <s>${total}</s>
            <strong>${bundlePrice}</strong>
          </div>
        </div>

        <button
          type="button"
          className="mxmp-lookstage__cta"
          onClick={() => onAddFullLook && onAddFullLook(currentLook)}
        >
          <Sparkles size={15} /> Add full look to bag
        </button>
      </aside>
    </section>
  )
}
