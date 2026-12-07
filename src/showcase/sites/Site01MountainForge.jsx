import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Pause, Play, RotateCcw, Sliders, Sparkles, VolumeX } from 'lucide-react'
import ShowcaseHud from '../ShowcaseHud'

const TOTAL_DURATION = 45.0

const ACTS = [
  { id: 'peaks', label: '01 Peaks', start: 0, end: 9 },
  { id: 'forge', label: '02 Forge', start: 9, end: 17 },
  { id: 'bento', label: '03 Home', start: 17, end: 24 },
  { id: 'corridor', label: '04 Corridor', start: 24, end: 29.5 },
  { id: 'globe', label: '05 Reach', start: 29.5, end: 34.5 },
  { id: 'dawn', label: '06 Dawn', start: 34.5, end: 45 },
]

const SCATTERED_NODES = [
  { id: 'ig', label: 'IG', x: 14, y: 20, color: '#E1306C' },
  { id: 'yt', label: 'YT', x: 24, y: 31, color: '#FF0000' },
  { id: 'gh', label: 'GH', x: 35, y: 18, color: '#94A3B8' },
  { id: 'be', label: 'Bē', x: 46, y: 27, color: '#2563EB' },
  { id: 'wa', label: 'WA', x: 55, y: 22, color: '#22C55E' },
  { id: 'in', label: 'in', x: 67, y: 19, color: '#0A66C2' },
  { id: 'x', label: '𝕏', x: 76, y: 31, color: '#E2E8F0' },
  { id: 'sp', label: '♪', x: 86, y: 23, color: '#1DB954' },
  { id: 'fg', label: 'Fi', x: 20, y: 39, color: '#A855F7' },
  { id: 'dr', label: 'Dr', x: 61, y: 36, color: '#EC4899' },
]

const CONSTELLATION_EDGES = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [1, 8],
  [4, 9],
  [9, 6],
]

const CORRIDOR_CARDS = [
  { title: 'Varanasi Dawn', tag: 'CINEMATOGRAPHY', img: '/media/india-varanasi-ghat.webp', side: 'left', delay: 0 },
  { title: 'Udaipur Twilight', tag: 'BRAND FILM', img: '/media/india-udaipur-pichola.webp', side: 'right', delay: 0.45 },
  { title: 'Jaisalmer Gold', tag: 'DIRECTION', img: '/media/india-jaisalmer-cinema.webp', side: 'left', delay: 0.9 },
  { title: 'Kolkata Monsoon', tag: 'NOIR STORY', img: '/media/india-kolkata-rain.webp', side: 'right', delay: 1.35 },
  { title: 'Alleppey Drift', tag: 'DOCUMENTARY', img: '/media/india-alleppey-sunset.webp', side: 'left', delay: 1.8 },
  { title: 'Darjeeling Mist', tag: 'LANDSCAPE', img: '/media/india-darjeeling-mist.webp', side: 'right', delay: 2.25 },
  { title: 'Taj Mist Archive', tag: 'EDITORIAL', img: '/media/india-taj-mist.webp', side: 'left', delay: 2.7 },
  { title: 'Mumbai Evening', tag: 'COMMERCIAL', img: '/media/india-mumbai-evening.webp', side: 'right', delay: 3.15 },
]

const FAN_CARDS = [
  { title: 'Editorial', img: '/media/writing-fountain-pen.webp', angle: -34, tx: -340, ty: 38, z: -180 },
  { title: 'Cinema', img: '/media/india-jaisalmer-cinema.webp', angle: -20, tx: -210, ty: -18, z: -90 },
  { title: 'Heritage', img: '/media/india-varanasi-ghat.webp', angle: -8, tx: -88, ty: -48, z: -20 },
  { title: 'Monsoon', img: '/media/india-kolkata-rain.webp', angle: 9, tx: 92, ty: -42, z: -20 },
  { title: 'Dusk', img: '/media/india-udaipur-pichola.webp', angle: 22, tx: 218, ty: -14, z: -90 },
  { title: 'Mist', img: '/media/india-darjeeling-mist.webp', angle: 34, tx: 346, ty: 36, z: -180 },
]

const WORLD_BEACONS = [
  { name: 'Bengaluru', x: 67.5, y: 54 },
  { name: 'Mumbai', x: 65.5, y: 50 },
  { name: 'London', x: 47.5, y: 31 },
  { name: 'New York', x: 28, y: 37 },
  { name: 'Tokyo', x: 83, y: 39 },
  { name: 'Sydney', x: 86, y: 74 },
  { name: 'Dubai', x: 60.5, y: 46 },
]

const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v))
const invLerp = (a, b, v) => clamp((v - a) / Math.max(0.0001, b - a))
const easeOut = (t) => 1 - (1 - clamp(t)) ** 3

// Full-screen Three.js WebGL starfield + volcanic molten ember vortex layer
function ThreeEmberCanvas({ timeRef }) {
  const mountRef = useRef(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, container.clientWidth / container.clientHeight, 0.1, 1000)
    camera.position.z = 52

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(container.clientWidth, container.clientHeight)
    container.appendChild(renderer.domElement)

    // 750 glowing volumetric golden-amber sparks / stars
    const count = 750
    const positions = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    const colors = new Float32Array(count * 3)

    const cGold = new THREE.Color('#ffd479')
    const cEmber = new THREE.Color('#ff6a1a')
    const cStar = new THREE.Color('#e2e8f0')

    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 140
      positions[i * 3 + 1] = (Math.random() - 0.5) * 90
      positions[i * 3 + 2] = (Math.random() - 0.5) * 90
      speeds[i] = 0.4 + Math.random() * 1.4
      const pick = i % 3 === 0 ? cEmber : i % 3 === 1 ? cGold : cStar
      colors[i * 3] = pick.r
      colors[i * 3 + 1] = pick.g
      colors[i * 3 + 2] = pick.b
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const mat = new THREE.PointsMaterial({
      size: 0.72,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const points = new THREE.Points(geo, mat)
    scene.add(points)

    // Sculpted 3D metallic-gold orbital ring visible during the Forge act (9s..17s)
    const ringGeo = new THREE.TorusGeometry(11.5, 0.14, 16, 120)
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf5c869,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
    })
    const ring1 = new THREE.Mesh(ringGeo, ringMat)
    ring1.rotation.x = Math.PI * 0.38
    scene.add(ring1)

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(14.5, 0.08, 12, 120), ringMat.clone())
    ring2.rotation.x = Math.PI * 0.42
    ring2.rotation.y = 0.45
    scene.add(ring2)

    const onResize = () => {
      if (!container) return
      camera.aspect = container.clientWidth / container.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(container.clientWidth, container.clientHeight)
    }
    window.addEventListener('resize', onResize)

    let rafId = 0
    const animate = () => {
      const t = timeRef.current
      const posAttr = geo.attributes.position
      const inForge = t >= 8.6 && t <= 17.5
      const inCorridor = t >= 23.5 && t <= 30

      for (let i = 0; i < count; i += 1) {
        let x = posAttr.getX(i)
        let y = posAttr.getY(i)
        let z = posAttr.getZ(i)

        if (inCorridor) {
          z += speeds[i] * 1.15
          if (z > 48) z = -48
        } else if (inForge) {
          y += speeds[i] * 0.24
          x += Math.sin(t * 2 + i) * 0.05
          if (y > 46) y = -46
        } else {
          y += speeds[i] * 0.045
          if (y > 46) y = -46
        }

        posAttr.setXYZ(i, x, y, z)
      }
      posAttr.needsUpdate = true

      points.rotation.y = t * 0.035

      const forgeOp = inForge ? Math.sin(invLerp(8.6, 17.2, t) * Math.PI) * 0.72 : 0
      ring1.material.opacity = forgeOp
      ring2.material.opacity = forgeOp * 0.65
      ring1.rotation.z = t * 0.9
      ring2.rotation.z = -t * 0.65
      const ringScale = inForge ? 0.85 + invLerp(9, 16.5, t) * 0.65 : 0.7
      ring1.scale.setScalar(ringScale)
      ring2.scale.setScalar(ringScale * 1.12)

      renderer.render(scene, camera)
      rafId = requestAnimationFrame(animate)
    }
    rafId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      geo.dispose()
      mat.dispose()
      ringGeo.dispose()
      ringMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [timeRef])

  return (
    <div
      ref={mountRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 12,
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    />
  )
}

function GoldBrandMark({ size = 128, molten = 0 }) {
  const gradId = molten > 0.4 ? 'mxv-molten-grad' : 'mxv-gold-grad'
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="mxv-molten-grad" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0B8" />
          <stop offset="42%" stopColor="#FF7A1A" />
          <stop offset="100%" stopColor="#B93800" />
        </linearGradient>
        <linearGradient id="mxv-gold-grad" x1="12" y1="8" x2="108" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF7DB" />
          <stop offset="38%" stopColor="#F5C869" />
          <stop offset="72%" stopColor="#C98D32" />
          <stop offset="100%" stopColor="#7C4E12" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="24" r="15" fill={`url(#${gradId})`} />
      <path
        d="M28 96V64C28 46.3269 42.3269 32 60 32C77.6731 32 92 46.3269 92 64C92 81.6731 77.6731 96 60 96H50V76H60C66.6274 76 72 70.6274 72 64C72 57.3726 66.6274 52 60 52C53.3726 52 48 57.3726 48 64V96H28Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  )
}

export default function Site01MountainForge({ onNavigatePath }) {
  const [time, setTime] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [editOpen, setEditOpen] = useState(false)
  const [brandName, setBrandName] = useState('mexperience.studio')
  const [tagline, setTagline] = useState('MORE THAN A DIGITAL PRESENCE')
  const [claimHandle, setClaimHandle] = useState('yourbrand')

  const timeRef = useRef(0)
  const lastTickRef = useRef(null)

  useEffect(() => {
    timeRef.current = time
  }, [time])

  useEffect(() => {
    if (!playing) {
      lastTickRef.current = null
      return
    }
    let rafId = 0
    const tick = (now) => {
      if (lastTickRef.current === null) lastTickRef.current = now
      const dt = (now - lastTickRef.current) / 1000
      lastTickRef.current = now
      setTime((prev) => {
        const next = prev + dt
        return next >= TOTAL_DURATION ? 0 : next
      })
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [playing])

  const activeAct = useMemo(
    () => ACTS.find((a) => time >= a.start && time < a.end) || ACTS[ACTS.length - 1],
    [time]
  )

  // Phase opacities & transforms matching higgs.mp4 pacing
  const act1Op = time < 9.2 ? 1 - invLerp(8.3, 9.2, time) : 0
  const act2Op = time >= 8.6 && time < 17.4 ? invLerp(8.6, 9.5, time) * (1 - invLerp(16.5, 17.4, time)) : 0
  const act3Op = time >= 16.8 && time < 24.4 ? invLerp(16.8, 17.6, time) * (1 - invLerp(23.6, 24.4, time)) : 0
  const act4Op = time >= 23.8 && time < 30.0 ? invLerp(23.8, 24.5, time) * (1 - invLerp(29.2, 30.0, time)) : 0
  const act5Op = time >= 29.4 && time < 35.0 ? invLerp(29.4, 30.1, time) * (1 - invLerp(34.1, 35.0, time)) : 0
  const act6Op = time >= 34.2 ? invLerp(34.2, 35.4, time) * (1 - invLerp(43.8, 45.0, time)) : 0

  // Bento theme morph inside Act 3 (17..24s)
  const bentoPhase = time < 19.6 ? 'dark' : time < 22.0 ? 'aurora' : 'cream'

  // Typing animation for closing claim bar (40.5..43.2s)
  const typedLen = Math.floor(invLerp(40.4, 42.6, time) * claimHandle.length)
  const typedHandle = claimHandle.slice(0, typedLen)

  // Dive-through portal scale at end of Act 2 (15.4..17.2s)
  const diveScale = 1 + easeOut(invLerp(15.5, 17.2, time)) * 12

  return (
    <div className="mxv-root" style={{ height: '100vh', overflow: 'hidden' }}>
      <div className="mxv-scope-bar mxv-scope-bar--top" />
      <div className="mxv-scope-bar mxv-scope-bar--bottom" />

      <ShowcaseHud
        activeSlug="mountain-forge"
        onNavigatePath={onNavigatePath}
        extraRight={
          <button
            type="button"
            className="mxv-pill"
            onClick={() => setEditOpen((v) => !v)}
          >
            <Sliders size={13} aria-hidden="true" />
            <span>{editOpen ? 'Close Script' : 'Edit Film'}</span>
          </button>
        }
      />

      {/* Real-time 3D Three.js Starfield & Molten Embers Layer */}
      <ThreeEmberCanvas timeRef={timeRef} />

      {/* =================================================================== */}
      {/* ACT 01 (00:00 – 00:09): STARLIT MOUNTAIN PEAKS & SCATTERED LINKS    */}
      {/* =================================================================== */}
      {act1Op > 0.005 ? (
        <section
          style={{
            position: 'fixed',
            inset: 0,
            opacity: act1Op,
            zIndex: 10,
            overflow: 'hidden',
          }}
        >
          {/* Real Mountain Photo graded to Starlit Midnight */}
          <img
            src="/media/india-kerala-mist.webp"
            alt="Moonlit mountain peaks"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '50% 62%',
              transform: `scale(${1.04 + invLerp(0, 9, time) * 0.14})`,
              filter: 'brightness(0.42) contrast(1.38) saturate(0.35) hue-rotate(192deg)',
              transition: 'transform 0.1s linear',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(3,5,10,0.95) 0%, rgba(5,9,18,0.62) 48%, rgba(3,5,10,0.88) 100%)',
            }}
          />

          {/* Constellation Lines + Scattered Floating Social Nodes */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              opacity: 1 - invLerp(4.2, 6.0, time),
              pointerEvents: 'none',
            }}
          >
            {CONSTELLATION_EDGES.map(([a, b], idx) => (
              <line
                key={idx}
                x1={SCATTERED_NODES[a].x}
                y1={SCATTERED_NODES[a].y}
                x2={SCATTERED_NODES[b].x}
                y2={SCATTERED_NODES[b].y}
                stroke="rgba(245, 200, 105, 0.34)"
                strokeWidth="0.16"
              />
            ))}
          </svg>

          {SCATTERED_NODES.map((node, i) => {
            const scatterFade = 1 - invLerp(4.6, 8.2, time) * 0.78
            const driftY = Math.sin(time * 1.4 + i) * 7 - invLerp(4.5, 9, time) * 44
            return (
              <div
                key={node.id}
                style={{
                  position: 'absolute',
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  transform: `translate(-50%, calc(-50% + ${driftY}px))`,
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: 'rgba(12, 16, 26, 0.86)',
                  border: `1px solid ${node.color}88`,
                  boxShadow: `0 0 26px ${node.color}55`,
                  display: 'grid',
                  placeItems: 'center',
                  fontFamily: '"Space Grotesk", sans-serif',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  color: '#fff',
                  opacity: easeOut(invLerp(0.4 + i * 0.08, 1.4 + i * 0.08, time)) * scatterFade,
                }}
              >
                {node.label}
              </div>
            )
          })}

          {/* Tracked Gold Serif Opening Lines above Mountain Peaks */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'grid',
              placeItems: 'center',
              textAlign: 'center',
              padding: '0 2rem',
            }}
          >
            {time < 5.0 ? (
              <h1
                className="mxv-serif-gold"
                style={{
                  fontSize: 'clamp(1.6rem, 3.6vw, 3.3rem)',
                  opacity: easeOut(invLerp(0.8, 2.0, time)) * (1 - invLerp(4.1, 4.9, time)),
                  transform: `translateY(${(1 - easeOut(invLerp(0.8, 2.0, time))) * 18}px)`,
                }}
              >
                IN AN AGE OF SCATTERED LINKS
              </h1>
            ) : (
              <div
                style={{
                  opacity: easeOut(invLerp(5.1, 6.2, time)) * (1 - invLerp(8.1, 8.9, time)),
                }}
              >
                <h1 className="mxv-serif-gold" style={{ fontSize: 'clamp(1.6rem, 3.6vw, 3.3rem)', margin: 0 }}>
                  EVERY STORY LAY BROKEN
                </h1>
                <p
                  className="mxv-serif-gold"
                  style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.45rem)', marginTop: '0.75rem', opacity: 0.9 }}
                >
                  ACROSS THE REALMS
                </p>
              </div>
            )}
          </div>
        </section>
      ) : null}

      {/* =================================================================== */}
      {/* ACT 02 (00:09 – 00:17): MOLTEN FORGE & 3D CARD FAN DIVE-THROUGH     */}
      {/* =================================================================== */}
      {act2Op > 0.005 ? (
        <section
          style={{
            position: 'fixed',
            inset: 0,
            opacity: act2Op,
            zIndex: 14,
            display: 'grid',
            placeItems: 'center',
            background:
              'radial-gradient(circle at 50% 48%, rgba(217, 119, 6, 0.24) 0%, rgba(12, 8, 5, 0.96) 52%, #040406 100%)',
            perspective: '1200px',
          }}
        >
          {/* 3D Curved Card Fan emerging behind the Golden Mark (13.2s..17s) */}
          {time >= 13.0 ? (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'grid',
                placeItems: 'center',
                transformStyle: 'preserve-3d',
                opacity: easeOut(invLerp(13.0, 14.3, time)) * (1 - invLerp(15.9, 16.9, time)),
              }}
            >
              {FAN_CARDS.map((card, i) => {
                const fanP = easeOut(invLerp(13.1 + i * 0.08, 14.4 + i * 0.08, time))
                return (
                  <div
                    key={card.title}
                    style={{
                      position: 'absolute',
                      width: 'clamp(150px, 16vw, 225px)',
                      aspectRatio: '16 / 10',
                      borderRadius: 16,
                      overflow: 'hidden',
                      border: '1px solid rgba(245, 200, 105, 0.35)',
                      boxShadow: '0 24px 60px rgba(0,0,0,0.72)',
                      transform: `translate3d(${card.tx * fanP}px, ${card.ty * fanP}px, ${card.z}px) rotateY(${card.angle}deg) scale(${0.65 + fanP * 0.35})`,
                    }}
                  >
                    <img
                      src={card.img}
                      alt={card.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(180deg, transparent 40%, rgba(5,6,9,0.88) 100%)',
                        display: 'flex',
                        alignItems: 'flex-end',
                        padding: '0.6rem 0.75rem',
                        fontFamily: '"Space Grotesk", sans-serif',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        color: '#fde68a',
                      }}
                    >
                      {card.title.toUpperCase()}
                    </div>
                  </div>
                )
              })}
            </div>
          ) : null}

          {/* Forging Brand Mark cooling from molten orange → brushed gold, then diving through! */}
          <div
            style={{
              position: 'relative',
              zIndex: 5,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '2.2rem',
              transform: `scale(${diveScale})`,
              filter: `drop-shadow(0 0 ${time < 12.5 ? 48 : 32}px ${time < 12.5 ? 'rgba(255,115,29,0.85)' : 'rgba(245,200,105,0.68)'})`,
            }}
          >
            <GoldBrandMark size={144} molten={1 - invLerp(10.5, 13.0, time)} />
          </div>

          <h2
            className="mxv-serif-gold"
            style={{
              position: 'absolute',
              bottom: '16vh',
              fontSize: 'clamp(1.25rem, 2.7vw, 2.4rem)',
              margin: 0,
              textAlign: 'center',
              padding: '0 1.5rem',
              opacity: 1 - invLerp(15.6, 16.5, time),
            }}
          >
            {time < 13.6 ? 'UNTIL ONE PLACE WAS FORGED' : 'TO HOLD EVERYTHING YOU ARE'}
          </h2>
        </section>
      ) : null}

      {/* =================================================================== */}
      {/* ACT 03 (00:17 – 00:24): 3D BENTO GLASS & LIVE THEME MORPH           */}
      {/* =================================================================== */}
      {act3Op > 0.005 ? (
        <section
          style={{
            position: 'fixed',
            inset: 0,
            opacity: act3Op,
            zIndex: 15,
            display: 'grid',
            placeItems: 'center',
            background: 'radial-gradient(circle at 50% 45%, rgba(245,185,66,0.14) 0%, #050609 62%)',
            perspective: '1300px',
          }}
        >
          <div
            style={{
              width: 'min(92vw, 960px)',
              borderRadius: 28,
              padding: '1.6rem',
              border: '1px solid rgba(245, 200, 105, 0.48)',
              boxShadow: '0 40px 110px rgba(0,0,0,0.82), 0 0 60px rgba(245,185,66,0.18)',
              background:
                bentoPhase === 'dark'
                  ? 'linear-gradient(145deg, #12151e 0%, #0a0c11 100%)'
                  : bentoPhase === 'aurora'
                    ? 'linear-gradient(135deg, #e0f2fe 0%, #ede9fe 52%, #fce7f3 100%)'
                    : 'linear-gradient(145deg, #fbf7f0 0%, #f1e6d6 100%)',
              color: bentoPhase === 'dark' ? '#f8fafc' : '#181411',
              transform: `rotateX(${bentoPhase === 'dark' ? 11 : bentoPhase === 'aurora' ? 4 : 0}deg) rotateY(${bentoPhase === 'dark' ? -10 : bentoPhase === 'aurora' ? 5 : 0}deg)`,
              transition: 'background 0.8s ease, color 0.5s ease, transform 0.9s cubic-bezier(0.19,1,0.22,1)',
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr 1fr', gap: '1rem' }}>
              <div style={{ borderRadius: 18, overflow: 'hidden', position: 'relative', minHeight: 240 }}>
                <img
                  src="/media/india-udaipur-pichola.webp"
                  alt="Flagship story frame"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, transparent 40%, rgba(5,6,9,0.85) 100%)',
                    padding: '1.1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    color: '#fff',
                  }}
                >
                  <span style={{ fontSize: '0.68rem', letterSpacing: '0.14em', color: '#f5c869' }}>FLAGSHIP REEL</span>
                  <strong style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.35rem' }}>
                    {brandName}
                  </strong>
                </div>
              </div>

              <div
                style={{
                  borderRadius: 18,
                  padding: '1.15rem',
                  background: bentoPhase === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.78)',
                  border: '1px solid rgba(128,128,128,0.18)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <span style={{ fontSize: '0.7rem', letterSpacing: '0.12em', opacity: 0.72 }}>DISCIPLINES</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontWeight: 600, fontSize: '0.9rem' }}>
                  <span>● Brand Cinematography</span>
                  <span>● Interactive Web Worlds</span>
                  <span>● Literary &amp; Editorial</span>
                  <span>● Short Films &amp; VFX</span>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: '0.85rem' }}>
                <div style={{ borderRadius: 16, overflow: 'hidden' }}>
                  <img
                    src="/media/india-jaisalmer-cinema.webp"
                    alt="Desert cinema"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div
                  style={{
                    borderRadius: 16,
                    padding: '0.9rem',
                    background: 'linear-gradient(135deg, #f5c663 0%, #c88a2e 100%)',
                    color: '#0b0907',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                  }}
                >
                  <span style={{ fontSize: '0.66rem', fontWeight: 700, letterSpacing: '0.12em' }}>LIVE THEME ENGINE</span>
                  <strong style={{ fontSize: '1.15rem', fontFamily: '"Space Grotesk", sans-serif' }}>
                    {bentoPhase === 'dark' ? 'Obsidian Noir' : bentoPhase === 'aurora' ? 'Iridescent Prism' : 'Warm Khadi'}
                  </strong>
                </div>
              </div>
            </div>
          </div>

          <h2
            className="mxv-serif-gold"
            style={{
              position: 'absolute',
              bottom: '11vh',
              fontSize: 'clamp(1.4rem, 3vw, 2.6rem)',
              margin: 0,
            }}
          >
            {bentoPhase === 'dark' ? 'YOUR PAGE.' : bentoPhase === 'aurora' ? 'YOUR RULES.' : 'BRING IT TO LIFE.'}
          </h2>
        </section>
      ) : null}

      {/* =================================================================== */}
      {/* ACT 04 (00:24 – 00:29.5): 3D INFINITE DUAL-WALL CORRIDOR FLY-THROUGH*/}
      {/* =================================================================== */}
      {act4Op > 0.005 ? (
        <section
          style={{
            position: 'fixed',
            inset: 0,
            opacity: act4Op,
            zIndex: 16,
            overflow: 'hidden',
            background: 'radial-gradient(circle at 50% 50%, rgba(245, 185, 66, 0.34) 0%, rgba(28, 18, 8, 0.85) 36%, #040508 74%)',
            perspective: '980px',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Radiant golden vanishing sun at center of corridor */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: 340,
              height: 340,
              transform: 'translate(-50%, -50%)',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255,244,210,0.85) 0%, rgba(245,185,66,0.28) 45%, transparent 72%)',
              filter: 'blur(18px)',
            }}
          />

          {/* 3D Left & Right Walls streaming past camera deterministically with `time` */}
          {CORRIDOR_CARDS.map((card, idx) => {
            const localT = ((time - 23.6 + card.delay) % 4.4) / 4.4
            const z = -2200 + localT * 2850
            const xBase = card.side === 'left' ? -430 : 430
            const rotY = card.side === 'left' ? 52 : -52
            const op = localT < 0.12 ? localT / 0.12 : localT > 0.85 ? (1 - localT) / 0.15 : 1

            return (
              <div
                key={`${card.title}-${idx}`}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: 380,
                  height: 240,
                  marginLeft: -190,
                  marginTop: -120,
                  borderRadius: 18,
                  overflow: 'hidden',
                  border: '1px solid rgba(255, 224, 150, 0.45)',
                  boxShadow: '0 22px 60px rgba(0,0,0,0.75)',
                  opacity: clamp(op),
                  transform: `translate3d(${xBase}px, 0, ${z}px) rotateY(${rotY}deg)`,
                }}
              >
                <img src={card.img} alt={card.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, transparent 42%, rgba(5,6,9,0.88) 100%)',
                    padding: '1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                  }}
                >
                  <span style={{ fontSize: '0.68rem', letterSpacing: '0.14em', color: '#f5c869' }}>{card.tag}</span>
                  <strong style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.2rem', color: '#fff' }}>
                    {card.title}
                  </strong>
                </div>
              </div>
            )
          })}

          <h2
            className="mxv-serif-gold"
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: '13vh',
              textAlign: 'center',
              fontSize: 'clamp(1.4rem, 3.2vw, 2.8rem)',
              margin: 0,
            }}
          >
            {time < 26.8 ? 'FOR EVERY CRAFT' : 'AND EVERY CALLING'}
          </h2>
        </section>
      ) : null}

      {/* =================================================================== */}
      {/* ACT 05 (00:29.5 – 00:34.5): GOLDEN ILLUMINATED WORLD PULSE MAP      */}
      {/* =================================================================== */}
      {act5Op > 0.005 ? (
        <section
          style={{
            position: 'fixed',
            inset: 0,
            opacity: act5Op,
            zIndex: 17,
            display: 'grid',
            placeItems: 'center',
            background: 'radial-gradient(circle at 50% 48%, rgba(217,153,56,0.16) 0%, #040508 66%)',
            perspective: '1200px',
          }}
        >
          <div
            style={{
              width: 'min(90vw, 940px)',
              aspectRatio: '16 / 9',
              borderRadius: 26,
              background: 'rgba(10, 12, 18, 0.88)',
              border: '1px solid rgba(245, 200, 105, 0.32)',
              boxShadow: '0 36px 100px rgba(0,0,0,0.85)',
              position: 'relative',
              overflow: 'hidden',
              transform: `rotateX(24deg) rotateZ(${(invLerp(29.5, 34.5, time) - 0.5) * 6}deg)`,
            }}
          >
            {/* Stylized dotted gold continent grid */}
            <svg viewBox="0 0 1000 560" style={{ width: '100%', height: '100%', opacity: 0.9 }}>
              <defs>
                <radialGradient id="mxv-map-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#fde68a" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#b45309" stopOpacity="0.18" />
                </radialGradient>
              </defs>
              {/* Stylized continental silhouettes */}
              <path
                d="M110,130 L260,115 L315,215 L255,270 L180,255 Z M245,290 L330,310 L315,470 L265,490 L235,380 Z M440,120 L565,115 L595,210 L460,225 Z M455,245 L580,255 L560,440 L485,435 Z M610,125 L865,140 L840,295 L695,335 L625,240 Z M780,375 L905,390 L885,475 L790,460 Z"
                fill="url(#mxv-map-glow)"
                stroke="rgba(255, 232, 168, 0.45)"
                strokeWidth="2"
              />
            </svg>

            {/* Pulsing Golden Audience Beacons */}
            {WORLD_BEACONS.map((b, idx) => {
              const lit = time >= 29.8 + idx * 0.42
              return lit ? (
                <div
                  key={b.name}
                  style={{
                    position: 'absolute',
                    left: `${b.x}%`,
                    top: `${b.y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  <div
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                      background: '#fff6d6',
                      boxShadow: '0 0 24px 6px rgba(245, 185, 66, 0.95)',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      width: 44,
                      height: 44,
                      borderRadius: '50%',
                      border: '1.5px solid rgba(253, 230, 138, 0.8)',
                      animation: 'mxv-pulse-ring 1.8s ease-out infinite',
                    }}
                  />
                </div>
              ) : null
            })}
          </div>

          <h2
            className="mxv-serif-gold"
            style={{
              position: 'absolute',
              bottom: '12vh',
              fontSize: 'clamp(1.25rem, 2.8vw, 2.45rem)',
              margin: 0,
            }}
          >
            KNOW WHO ANSWERS YOUR CALL
          </h2>
        </section>
      ) : null}

      {/* =================================================================== */}
      {/* ACT 06 (00:34.5 – 00:45): GOLDEN DAWN MOUNTAIN GOD-RAY LOCKUP       */}
      {/* =================================================================== */}
      {act6Op > 0.005 ? (
        <section
          style={{
            position: 'fixed',
            inset: 0,
            opacity: act6Op,
            zIndex: 18,
            overflow: 'hidden',
          }}
        >
          {/* Exact same opening mountain range, now radiant in golden sunrise! */}
          <img
            src="/media/india-kerala-mist.webp"
            alt="Golden sunrise illuminating mountain peaks"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '50% 60%',
              transform: `scale(${1.12 - invLerp(34.5, 45, time) * 0.08})`,
              filter: 'brightness(1.06) contrast(1.16) saturate(1.28) sepia(0.18)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(18, 22, 42, 0.72) 0%, rgba(180, 92, 24, 0.24) 48%, rgba(8, 7, 6, 0.78) 100%)',
            }}
          />

          {/* Volumetric Rotating Golden Sunrise God-Rays */}
          <div className="mxv-godrays" />

          {/* Horizontal Anamorphic Golden Lens Flare */}
          <div
            className="mxv-anamorphic-flare"
            style={{
              top: time > 39.8 ? '34%' : '42%',
              opacity: 0.85,
              transition: 'top 1s cubic-bezier(0.19, 1, 0.22, 1)',
            }}
          />

          {/* Brushed-Gold Brand Mark + Wordmark Lockup */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              padding: '0 1.5rem',
              transform: `translateY(${time > 39.8 ? '-36px' : '0px'})`,
              transition: 'transform 1s cubic-bezier(0.19, 1, 0.22, 1)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.15rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <GoldBrandMark size={78} molten={0} />
              <h1
                style={{
                  margin: 0,
                  fontFamily: '"Space Grotesk", sans-serif',
                  fontSize: 'clamp(2.2rem, 5.4vw, 4.6rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  background: 'linear-gradient(180deg, #fff9e6 0%, #f5c869 55%, #b57b28 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                  filter: 'drop-shadow(0 8px 32px rgba(0,0,0,0.75))',
                }}
              >
                {brandName}
              </h1>
            </div>

            <p
              className="mxv-serif-gold"
              style={{
                fontSize: 'clamp(0.85rem, 1.55vw, 1.25rem)',
                marginTop: '1.1rem',
                opacity: easeOut(invLerp(36.0, 37.5, time)),
              }}
            >
              {tagline}
            </p>

            {/* Clean Closing Interactive Claim Bar (40s..45s) */}
            {time >= 39.8 ? (
              <div
                style={{
                  marginTop: '2.1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.45rem 0.5rem 0.45rem 1.35rem',
                  borderRadius: 999,
                  background: 'rgba(10, 12, 18, 0.78)',
                  backdropFilter: 'blur(18px)',
                  border: '1px solid rgba(245, 200, 105, 0.5)',
                  boxShadow: '0 24px 70px rgba(0,0,0,0.7)',
                  opacity: easeOut(invLerp(39.8, 40.6, time)),
                }}
              >
                <span style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '0.96rem', color: 'rgba(248,250,252,0.7)' }}>
                  {brandName}/
                </span>
                <span style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '0.96rem', fontWeight: 700, color: '#fff', minWidth: 96, textAlign: 'left' }}>
                  {typedHandle}
                  <span style={{ color: '#f5c869' }}>|</span>
                </span>
                <button
                  type="button"
                  className="mxv-pill mxv-pill--gold"
                  onClick={() => onNavigatePath('/')}
                >
                  <Sparkles size={13} aria-hidden="true" />
                  <span>Start Project</span>
                </button>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* Minimal Collapsible Edit Overlay (Zero Clutter by Default) */}
      {editOpen ? (
        <aside
          style={{
            position: 'fixed',
            top: '4.5rem',
            right: '1.5rem',
            zIndex: 70,
            width: 310,
            borderRadius: 20,
            padding: '1.15rem',
            background: 'rgba(8, 10, 16, 0.92)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(245, 185, 66, 0.35)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
          }}
        >
          <strong style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '0.86rem', color: '#fde68a' }}>
            LIVE FILM OVERRIDES
          </strong>
          <label style={{ fontSize: '0.72rem', color: '#cbd5e1' }}>
            Brand Wordmark
            <input
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              style={{ width: '100%', marginTop: 4, padding: '0.45rem 0.65rem', borderRadius: 8, border: '1px solid rgba(255,255,255,0.16)', background: 'rgba(255,255,255,0.06)', color: '#fff' }}
            />
          </label>
          <label style={{ fontSize: '0.72rem', color: '#cbd5e1' }}>
            Dawn Lockup Tagline
            <input
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              style={{ width: '100%', marginTop: 4, padding: '0.45rem 0.65rem', borderRadius: 8, border: '1px solid rgba(255,255,255,0.16)', background: 'rgba(255,255,255,0.06)', color: '#fff' }}
            />
          </label>
          <label style={{ fontSize: '0.72rem', color: '#cbd5e1' }}>
            Closing URL Handle
            <input
              value={claimHandle}
              onChange={(e) => setClaimHandle(e.target.value)}
              style={{ width: '100%', marginTop: 4, padding: '0.45rem 0.65rem', borderRadius: 8, border: '1px solid rgba(255,255,255,0.16)', background: 'rgba(255,255,255,0.06)', color: '#fff' }}
            />
          </label>
        </aside>
      ) : null}

      {/* Sleek Bottom Cinema Transport Dock */}
      <div className="mxv-dock" role="region" aria-label="45-second film playback controls">
        <button
          type="button"
          className="mxv-dock__btn mxv-dock__btn--primary"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause film' : 'Play film'}
        >
          {playing ? <Pause size={15} /> : <Play size={15} />}
        </button>
        <button
          type="button"
          className="mxv-dock__btn"
          onClick={() => {
            setTime(0)
            setPlaying(true)
          }}
          aria-label="Restart film"
        >
          <RotateCcw size={14} />
        </button>
        <input
          type="range"
          min={0}
          max={TOTAL_DURATION}
          step={0.05}
          value={time}
          onChange={(e) => {
            setPlaying(false)
            setTime(Number(e.target.value))
          }}
          className="mxv-dock__range"
          aria-label="Scrub 45s timeline"
        />
        <span className="mxv-dock__time">
          {time.toFixed(1)}s / 45.0s
        </span>
        <div className="mxv-dock__acts">
          {ACTS.map((act) => (
            <button
              key={act.id}
              type="button"
              className={`mxv-dock__act ${activeAct.id === act.id ? 'is-active' : ''}`}
              onClick={() => setTime(act.start + 0.15)}
            >
              {act.label}
            </button>
          ))}
        </div>
        <span title="Silent timing preview" style={{ display: 'inline-flex', opacity: 0.6 }}>
          <VolumeX size={14} />
        </span>
      </div>
    </div>
  )
}
