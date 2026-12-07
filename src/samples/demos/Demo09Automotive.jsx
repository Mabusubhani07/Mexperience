import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { CheckCircle2, Gauge } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import { Pinned3DScrollStage } from './MotionPrimitives'

const AERO_CHAPTERS = [
  {
    id: 'gt-1',
    badge: 'DUAL-MOTOR VECTORING',
    outlineTitle: '0–100 KM/H',
    solidTitle: 'IN 2.2 SEC.',
    copy: 'Carbon monocoque chassis paired with active rear diffuser blades that shift angle dynamically at 180 km/h.',
    image: '/media/india-mumbai-evening.webp',
    cta: 'Book Track Drive ↓',
  },
  {
    id: 'gt-2',
    badge: '800V ARCHITECTURE',
    outlineTitle: 'SILENT FURY.',
    solidTitle: '980 PS.',
    copy: '10% to 80% trackside charge in 18 minutes with regenerative ceramic braking tuned on alpine switchbacks.',
    image: '/media/india-kolkata-rain.webp',
    cta: 'Reserve Slot ↓',
  },
]

const PAINTS = [
  { name: 'Obsidian', hex: 0x161922 },
  { name: 'Rosso Corsa', hex: 0xc8232c },
  { name: 'Glacier Silver', hex: 0xbac4d0 },
  { name: 'Emerald GT', hex: 0x154734 },
]

const WHEELS = [
  { name: 'Forged Silver', hex: 0xdbe4ee },
  { name: 'Champagne Gold', hex: 0xd9b37c },
  { name: 'Stealth Carbon', hex: 0x20242c },
]

export default function Demo09Automotive({ onNavigatePath }) {
  const hostRef = useRef(null)
  const [ignited, setIgnited] = useState(false)
  const [paintIdx, setPaintIdx] = useState(1)
  const [wheelIdx, setWheelIdx] = useState(0)
  const [booked, setBooked] = useState(false)

  const cfgRef = useRef({ paintIdx: 1, wheelIdx: 0, ignited: false })

  useEffect(() => {
    const t = window.setTimeout(() => setIgnited(true), 600)
    return () => window.clearTimeout(t)
  }, [])

  useEffect(() => {
    cfgRef.current = { paintIdx, wheelIdx, ignited }
  }, [paintIdx, wheelIdx, ignited])

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      return
    }
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      34,
      Math.max(1, host.clientWidth) / Math.max(1, host.clientHeight),
      0.1,
      100
    )
    camera.position.set(5.2, 1.8, 5.6)
    camera.lookAt(0, 0.35, 0)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(host.clientWidth, host.clientHeight)
    host.appendChild(renderer.domElement)

    const ambient = new THREE.AmbientLight(0xffffff, 0.1)
    scene.add(ambient)
    const key = new THREE.DirectionalLight(0xffffff, 0.2)
    key.position.set(4, 7, 4)
    scene.add(key)

    const car = new THREE.Group()
    scene.add(car)

    const paintMat = new THREE.MeshStandardMaterial({ color: PAINTS[1].hex, metalness: 0.9, roughness: 0.18 })
    const rimMat = new THREE.MeshStandardMaterial({ color: WHEELS[0].hex, metalness: 0.92, roughness: 0.2 })
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x0b0e14, metalness: 0.95, roughness: 0.08 })
    const headMat = new THREE.MeshStandardMaterial({ color: 0xe6f6ff, emissive: 0x8be4ff, emissiveIntensity: 0 })
    const tailMat = new THREE.MeshStandardMaterial({ color: 0xff2222, emissive: 0xff1111, emissiveIntensity: 0 })

    const chassis = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.5, 1.9), paintMat)
    chassis.position.y = 0.5
    const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.92, 32, 24), glassMat)
    canopy.scale.set(1.75, 0.6, 0.86)
    canopy.position.set(-0.1, 0.86, 0)
    const headL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.5), headMat)
    headL.position.set(2.16, 0.54, 0.56)
    const headR = headL.clone()
    headR.position.z = -0.56
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 1.78), tailMat)
    tail.position.set(-2.16, 0.62, 0)
    car.add(chassis, canopy, headL, headR, tail)

    const tireMat = new THREE.MeshStandardMaterial({ color: 0x101114, roughness: 0.8 })
    ;[
      [1.38, 0.36, 0.94],
      [1.38, 0.36, -0.94],
      [-1.35, 0.36, 0.94],
      [-1.35, 0.36, -0.94],
    ].forEach(([x, y, z]) => {
      const wg = new THREE.Group()
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.26, 28), tireMat)
      t.rotation.x = Math.PI / 2
      const r = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.28, 16), rimMat)
      r.rotation.x = Math.PI / 2
      wg.add(t, r)
      wg.position.set(x, y, z)
      car.add(wg)
    })

    let dragging = false
    let prevX = 0
    let targetRot = -0.5
    const onDown = (e) => {
      dragging = true
      prevX = e.clientX
    }
    const onMove = (e) => {
      if (!dragging) return
      targetRot += (e.clientX - prevX) * 0.01
      prevX = e.clientX
    }
    const onUp = () => {
      dragging = false
    }
    renderer.domElement.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerup', onUp)

    const onResize = () => {
      if (!host) return
      camera.aspect = Math.max(1, host.clientWidth) / Math.max(1, host.clientHeight)
      camera.updateProjectionMatrix()
      renderer.setSize(host.clientWidth, host.clientHeight)
    }
    window.addEventListener('resize', onResize)

    let rafId = 0
    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const c = cfgRef.current
      paintMat.color.lerp(new THREE.Color(PAINTS[c.paintIdx].hex), 0.08)
      rimMat.color.lerp(new THREE.Color(WHEELS[c.wheelIdx].hex), 0.08)

      const lightGoal = c.ignited ? 1 : 0
      ambient.intensity += (lightGoal * 0.65 - ambient.intensity) * 0.05
      key.intensity += (lightGoal * 2.5 - key.intensity) * 0.05
      headMat.emissiveIntensity += (lightGoal * 3.2 - headMat.emissiveIntensity) * 0.08
      tailMat.emissiveIntensity += (lightGoal * 2.8 - tailMat.emissiveIntensity) * 0.08

      if (!dragging) targetRot += 0.004
      car.rotation.y += (targetRot - car.rotation.y) * 0.08
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(rafId)
      renderer.domElement.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div className="mxdemo mxdemo-09">
      <DemoBackPill onNavigatePath={onNavigatePath} />
      <nav className="mxdemo-nav">
        <div className="mxdemo-logo">
          <Gauge size={18} color="#EF4438" />
          <span>VALKYRIE MOTOR</span>
        </div>
        <div className="mxdemo-nav__links">
          <a href="#d09-config">360° Configurator</a>
          <a href="#d09-drive">Book Test Drive</a>
        </div>
      </nav>

      <section id="d09-config" className="mxdemo-sec" style={{ paddingTop: '6.5rem' }}>
        <div className="mxs-container mxdemo-2col">
          <div>
            <span className="mxdemo-kicker" style={{ color: '#EF4438' }}>
              FLAGSHIP ELECTRIC HYPER-GT · DRAG TO ROTATE 360°
            </span>
            <h1 style={{ fontSize: 'clamp(2.6rem, 5.8vw, 5rem)', lineHeight: 0.95, marginTop: '0.55rem' }}>
              VALKYRIE E-GT
            </h1>
            <p style={{ opacity: 0.78, marginTop: '0.85rem' }}>
              980 PS dual-motor torque vectoring. 0–100 km/h in 2.2 seconds. Configure exterior
              paint and wheel finish live below.
            </p>

            <div className="mxdemo-field" style={{ marginTop: '1.3rem' }}>
              <span>Exterior Paint ({PAINTS[paintIdx].name})</span>
              <div className="mxdemo-pills">
                {PAINTS.map((p, idx) => (
                  <button
                    key={p.name}
                    type="button"
                    className={`mxdemo-pill ${paintIdx === idx ? 'is-active' : ''}`}
                    onClick={() => setPaintIdx(idx)}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="mxdemo-field" style={{ marginTop: '1rem' }}>
              <span>Alloy Wheels ({WHEELS[wheelIdx].name})</span>
              <div className="mxdemo-pills">
                {WHEELS.map((w, idx) => (
                  <button
                    key={w.name}
                    type="button"
                    className={`mxdemo-pill ${wheelIdx === idx ? 'is-active' : ''}`}
                    onClick={() => setWheelIdx(idx)}
                  >
                    {w.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mxdemo-3d-box">
            <div ref={hostRef} className="mxdemo-3d-canvas" />
          </div>
        </div>
      </section>

      {/* Scroll-Scrubbed 3D Hypercar Telemetry Stage */}
      <Pinned3DScrollStage
        shape="car"
        color="#EF4438"
        accent="#F8FAFC"
        bg="#07070A"
        textColor="#F8F8FA"
        chapters={AERO_CHAPTERS}
        onChapterCta={() => {
          const el = document.getElementById('d09-drive')
          if (el) el.scrollIntoView({ behavior: 'smooth' })
        }}
      />

      <section id="d09-drive" className="mxdemo-sec mxdemo-sec--alt">
        <div className="mxs-container mxdemo-2col">
          <div className="mxdemo-grid-2">
            {[
              ['Power', '980 PS'],
              ['0–100 km/h', '2.2 sec'],
              ['WLTP Range', '640 km'],
              ['800V Charge', '18 min'],
            ].map(([k, v]) => (
              <div key={k} className="mxdemo-panel">
                <small style={{ opacity: 0.6 }}>{k}</small>
                <strong style={{ display: 'block', fontSize: '1.6rem', color: '#EF4438' }}>{v}</strong>
              </div>
            ))}
          </div>

          <form
            className="mxdemo-panel"
            onSubmit={(e) => {
              e.preventDefault()
              setBooked(true)
            }}
          >
            <h3>Book Private Track Test Drive</h3>
            <input className="mxdemo-input" placeholder="Driver Full Name" required />
            <input className="mxdemo-input" type="date" defaultValue="2026-12-22" required />
            <button type="submit" className="mxdemo-btn" style={{ width: '100%', background: '#EF4438', color: '#fff', justifyContent: 'center' }}>
              Reserve Demo Test Drive
            </button>
            {booked ? (
              <div className="mxdemo-toast">
                <CheckCircle2 size={15} />
                <span>Test drive slot reserved for Valkyrie E-GT ({PAINTS[paintIdx].name}).</span>
              </div>
            ) : null}
          </form>
        </div>
      </section>

      <DemoStudioCredit brandName="Valkyrie Motor" onNavigatePath={onNavigatePath} />
    </div>
  )
}
