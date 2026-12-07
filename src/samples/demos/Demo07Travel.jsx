import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { Globe, Plane, Plus, Trash2 } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import { ScrollDrawPath, ScrollZTunnel } from './MotionPrimitives'

const DESTINATIONS = [
  { id: 'kyoto', name: 'Kyoto, Japan', flight: '₹42,500', hotel: 'Ryokan Cedar House · ₹18,000/nt', rotY: 2.3, tip: 'Dawn bamboo groves & temple tea ceremonies.', image: '/media/india-kerala-mist.webp' },
  { id: 'ladakh', name: 'Leh-Ladakh, India', flight: '₹11,800', hotel: 'Indus Stone Camp · ₹12,500/nt', rotY: 1.4, tip: 'High-altitude starlit passes and monastery valleys.', image: '/media/india-darjeeling-mist.webp' },
  { id: 'amalfi', name: 'Amalfi Coast, Italy', flight: '₹54,200', hotel: 'Cliffside Villa · ₹29,000/nt', rotY: 0.25, tip: 'Lemon groves overlooking turquoise Tyrrhenian cliffs.', image: '/media/india-varanasi-ghat.webp' },
  { id: 'udaipur', name: 'Udaipur, India', flight: '₹7,400', hotel: 'Lake Heritage Haveli · ₹15,500/nt', rotY: 1.28, tip: 'Sunset boat rides across Lake Pichola.', image: '/media/india-udaipur-pichola.webp' },
]

const JOURNEY_STEPS = [
  { num: '01', title: 'Select Orbit', desc: 'Spin the live 3D Meridian globe to compare seasonal routes and direct flights.' },
  { num: '02', title: 'Curate Stays', desc: 'Pair flights with hand-vetted architectural ryokans, heritage havelis, and cliffside villas.' },
  { num: '03', title: 'Build Itinerary', desc: 'Assemble day-by-day local rituals and export your bespoke route blueprint.' },
]

export default function Demo07Travel({ onNavigatePath }) {
  const hostRef = useRef(null)
  const [dest, setDest] = useState(DESTINATIONS[0])
  const [itinerary, setItinerary] = useState([
    'Day 01 — Arrive & twilight lakeside walk',
    'Day 02 — Guided architectural heritage tour',
  ])
  const [newStop, setNewStop] = useState('')
  const rotRef = useRef(DESTINATIONS[0].rotY)

  useEffect(() => {
    rotRef.current = dest.rotY
  }, [dest])

  // Real-Time 3D Rotating Globe + Curved Flight Path Arcs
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
      40,
      Math.max(1, host.clientWidth) / Math.max(1, host.clientHeight),
      0.1,
      100
    )
    camera.position.set(0, 0.3, 5.4)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(host.clientWidth, host.clientHeight)
    host.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0xd8f8ff, 0.65))
    const key = new THREE.PointLight(0x4adede, 22, 24)
    key.position.set(4, 3, 5)
    scene.add(key)

    const globeGroup = new THREE.Group()
    scene.add(globeGroup)

    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.65, 42, 42),
      new THREE.MeshStandardMaterial({ color: 0x0d2b45, roughness: 0.45, metalness: 0.2 })
    )
    const wire = new THREE.Mesh(
      new THREE.SphereGeometry(1.67, 24, 18),
      new THREE.MeshBasicMaterial({ color: 0x4adede, wireframe: true, transparent: true, opacity: 0.2 })
    )
    globeGroup.add(sphere, wire)

    // Flight Arc Rings
    for (let i = 0; i < 3; i += 1) {
      const arc = new THREE.Mesh(
        new THREE.TorusGeometry(1.88 + i * 0.08, 0.014, 10, 80, Math.PI * 0.85),
        new THREE.MeshBasicMaterial({ color: i === 0 ? 0xffc86b : 0x4adede, transparent: true, opacity: 0.78 })
      )
      arc.rotation.set(0.4 + i * 0.6, i * 1.1, 0.3)
      globeGroup.add(arc)
    }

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
      globeGroup.rotation.y += (rotRef.current - globeGroup.rotation.y) * 0.05
      globeGroup.rotation.y += 0.002
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement)
    }
  }, [])

  const addActivity = (e) => {
    e.preventDefault()
    if (!newStop.trim()) return
    setItinerary((prev) => [...prev, `Day 0${prev.length + 1} — ${newStop.trim()}`])
    setNewStop('')
  }

  return (
    <div className="mxdemo mxdemo-07">
      <DemoBackPill onNavigatePath={onNavigatePath} />
      <nav className="mxdemo-nav">
        <div className="mxdemo-logo">
          <Globe size={17} color="#4ADEDE" />
          <span>MERIDIAN TRAVEL</span>
        </div>
        <div className="mxdemo-nav__links">
          <a href="#d07-globe">3D Globe</a>
          <a href="#d07-itinerary">Itinerary Builder</a>
        </div>
      </nav>

      <section id="d07-globe" className="mxdemo-sec" style={{ paddingTop: '6.5rem' }}>
        <div className="mxs-container mxdemo-2col">
          <div>
            <span className="mxdemo-kicker" style={{ color: '#4ADEDE' }}>
              <Plane size={13} style={{ display: 'inline', marginRight: 6 }} />
              INTERACTIVE 3D GLOBE · FLIGHT &amp; STAY FINDER
            </span>
            <h1 style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.8rem)', lineHeight: 0.98, marginTop: '0.55rem' }}>
              Explore Without Borders.
            </h1>
            <p style={{ opacity: 0.78, marginTop: '0.85rem' }}>
              Select a destination to spin the 3D globe, inspect live return flight estimates, and
              build your custom trip itinerary.
            </p>

            <div className="mxdemo-pills" style={{ marginTop: '1.4rem' }}>
              {DESTINATIONS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  className={`mxdemo-pill ${dest.id === d.id ? 'is-active' : ''}`}
                  onClick={() => setDest(d)}
                >
                  {d.name}
                </button>
              ))}
            </div>

            <div className="mxdemo-panel" style={{ marginTop: '1.35rem' }}>
              <span className="mxdemo-kicker" style={{ color: '#4ADEDE' }}>SELECTED ROUTE</span>
              <h3 style={{ marginTop: '0.3rem' }}>{dest.name}</h3>
              <p style={{ opacity: 0.78, fontSize: '0.92rem' }}>{dest.tip}</p>
              <div className="mxdemo-summary-line">
                <span>Return Flights</span>
                <strong style={{ color: '#4ADEDE' }}>{dest.flight}</strong>
              </div>
              <div className="mxdemo-summary-line">
                <span>Curated Stay</span>
                <strong>{dest.hotel}</strong>
              </div>
            </div>
          </div>

          <div className="mxdemo-3d-box">
            <div ref={hostRef} className="mxdemo-3d-canvas" />
          </div>
        </div>
      </section>

      {/* Z-Depth 3D Destination Tunnel */}
      <ScrollZTunnel
        eyebrow="ORBIT YOU CAN REACH · 3D HORIZON TUNNEL"
        emblemLabel="PLAN YOUR ROUTE BELOW"
        accent="#4ADEDE"
        bg="#040D17"
        cards={DESTINATIONS.map((d) => ({
          title: d.name,
          tag: `FLIGHT ${d.flight}`,
          image: d.image,
        }))}
      />

      {/* Scroll-Drawn Journey Ribbon */}
      <ScrollDrawPath
        eyebrow="MERIDIAN FLIGHT CHOREOGRAPHY"
        heading="Three Steps From Map to Boarding"
        strokeColor="#4ADEDE"
        nodeBg="#061321"
        nodeText="#4ADEDE"
        theme="dark"
        steps={JOURNEY_STEPS}
      />

      <section id="d07-itinerary" className="mxdemo-sec mxdemo-sec--alt">
        <div className="mxs-container mxdemo-2col">
          <div>
            <span className="mxdemo-kicker" style={{ color: '#4ADEDE' }}>CUSTOM TRIP PLANNER</span>
            <h2>{dest.name} Itinerary Builder</h2>
            <form onSubmit={addActivity} style={{ display: 'flex', gap: '0.6rem', marginTop: '1.25rem' }}>
              <input
                className="mxdemo-input"
                placeholder="Add activity or place..."
                value={newStop}
                onChange={(e) => setNewStop(e.target.value)}
              />
              <button type="submit" className="mxdemo-btn" style={{ background: '#4ADEDE', color: '#061321' }}>
                <Plus size={15} /> Add
              </button>
            </form>
          </div>

          <div className="mxdemo-history-list">
            {itinerary.map((step, i) => (
              <div key={`${step}-${i}`} className="mxdemo-history-row">
                <span>{step}</span>
                <button
                  type="button"
                  onClick={() => setItinerary((prev) => prev.filter((_, idx) => idx !== i))}
                  aria-label="Remove stop"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DemoStudioCredit brandName="Meridian Travel" onNavigatePath={onNavigatePath} />
    </div>
  )
}
