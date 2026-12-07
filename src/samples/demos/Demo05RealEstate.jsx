import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { Building2, CheckCircle2, MapPin } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'

const PROPERTIES = [
  { id: 'v1', type: 'Villa', name: 'The Courtyard Residence', loc: 'Indiranagar, Bengaluru', price: '₹8.4 Cr', area: '4,800 sq.ft', beds: '4 Bed · Private Garden', img: '/media/india-taj-mist.webp' },
  { id: 'v2', type: 'Penthouse', name: 'Skyline Glass Penthouse', loc: 'Sadashivanagar, Bengaluru', price: '₹11.2 Cr', area: '5,600 sq.ft', beds: '4 Bed · Terrace Pool', img: '/media/india-mumbai-evening.webp' },
  { id: 'v3', type: 'Villa', name: 'Sandstone Ridge Villa', loc: 'Nandi Hills, Karnataka', price: '₹6.9 Cr', area: '6,200 sq.ft', beds: '5 Bed · Valley View', img: '/media/india-kerala-mist.webp' },
]

const FLOOR_PLANS = {
  'Ground Floor': [
    { room: 'Double-Height Living Court', dims: '9.2m × 6.4m' },
    { room: 'Chef Kitchen & Pantry', dims: '5.5m × 4.2m' },
    { room: 'Reflective Courtyard Pool', dims: '11.0m × 3.8m' },
  ],
  'Upper Level': [
    { room: 'Primary Suite + Walk-In', dims: '7.4m × 5.6m' },
    { room: 'Library & Study Bridge', dims: '4.8m × 3.6m' },
    { room: 'Guest Suites (×2)', dims: '5.2m × 4.4m' },
  ],
  'Rooftop Terrace': [
    { room: 'Sunset Lounge Pergola', dims: '8.5m × 5.0m' },
    { room: 'Herb & Botanical Deck', dims: '6.0m × 3.2m' },
  ],
}

export default function Demo05RealEstate({ onNavigatePath }) {
  const hostRef = useRef(null)
  const [filter, setFilter] = useState('All')
  const [floor, setFloor] = useState('Ground Floor')
  const [inquired, setInquired] = useState(false)

  // Self-Constructing 3D Architectural Villa in Three.js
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
      36,
      Math.max(1, host.clientWidth) / Math.max(1, host.clientHeight),
      0.1,
      100
    )
    camera.position.set(5.2, 3.8, 5.8)
    camera.lookAt(0, 0.7, 0)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(host.clientWidth, host.clientHeight)
    host.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0xfff8ef, 0.9))
    const sun = new THREE.DirectionalLight(0xffe7c7, 1.8)
    sun.position.set(6, 9, 5)
    scene.add(sun)

    const villa = new THREE.Group()
    scene.add(villa)

    const stone = new THREE.MeshStandardMaterial({ color: 0xd9cfc1, roughness: 0.7 })
    const timber = new THREE.MeshStandardMaterial({ color: 0x8e6e4e, roughness: 0.55 })
    const glass = new THREE.MeshStandardMaterial({ color: 0x7aa3b8, metalness: 0.4, roughness: 0.15, transparent: true, opacity: 0.65 })
    const poolMat = new THREE.MeshStandardMaterial({ color: 0x3b8ca8, roughness: 0.15 })

    const parts = [
      { mesh: new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.18, 3.4), stone), goalY: 0, delay: 0.0 },
      { mesh: new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.08, 2.4), poolMat), goalY: 0.11, delay: 0.25 },
      { mesh: new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.0, 2.6), stone), goalY: 0.58, delay: 0.45 },
      { mesh: new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.92, 2.3), glass), goalY: 0.56, delay: 0.65 },
      { mesh: new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.85, 2.2), timber), goalY: 1.5, delay: 0.9 },
      { mesh: new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.14, 2.8), stone), goalY: 1.98, delay: 1.15 },
    ]
    parts[0].mesh.position.set(0, -2, 0)
    parts[1].mesh.position.set(1.2, -2, 0.1)
    parts[2].mesh.position.set(-0.7, -2, -0.1)
    parts[3].mesh.position.set(-0.2, -2, 0.2)
    parts[4].mesh.position.set(-0.3, -2, -0.15)
    parts[5].mesh.position.set(-0.2, 5, -0.1)
    parts.forEach((p) => villa.add(p.mesh))

    const onResize = () => {
      if (!host) return
      camera.aspect = Math.max(1, host.clientWidth) / Math.max(1, host.clientHeight)
      camera.updateProjectionMatrix()
      renderer.setSize(host.clientWidth, host.clientHeight)
    }
    window.addEventListener('resize', onResize)

    const clock = new THREE.Clock()
    let rafId = 0
    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()
      parts.forEach((p) => {
        if (t > p.delay) {
          p.mesh.position.y += (p.goalY - p.mesh.position.y) * 0.09
        }
      })
      villa.rotation.y = Math.sin(t * 0.35) * 0.45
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

  const visibleProps = filter === 'All' ? PROPERTIES : PROPERTIES.filter((p) => p.type === filter)

  return (
    <div className="mxdemo mxdemo-05">
      <DemoBackPill onNavigatePath={onNavigatePath} light />
      <nav className="mxdemo-nav is-light">
        <div className="mxdemo-logo">
          <Building2 size={17} color="#8E6E4E" />
          <span>VERDANT ESTATES</span>
        </div>
        <div className="mxdemo-nav__links">
          <a href="#d05-props">Residences</a>
          <a href="#d05-plans">Floor Plans</a>
          <a href="#d05-inquire">Private Viewing</a>
        </div>
      </nav>

      <section className="mxdemo-sec" style={{ paddingTop: '6.5rem' }}>
        <div className="mxs-container mxdemo-2col">
          <div>
            <span className="mxdemo-kicker" style={{ color: '#8E6E4E' }}>
              3D ARCHITECTURAL VISUALIZATION · SELF-CONSTRUCTING VILLA
            </span>
            <h1 style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.8rem)', lineHeight: 0.98, marginTop: '0.6rem' }}>
              Architecture Shaped by Light &amp; Calm.
            </h1>
            <p style={{ opacity: 0.78, marginTop: '1rem', maxWidth: '46ch' }}>
              Curated modern villas and glass penthouses with transparent architectural plans and
              private concierge viewings.
            </p>
            <a href="#d05-inquire" className="mxdemo-btn" style={{ marginTop: '1.4rem', background: '#1D231F', color: '#F3F0EA' }}>
              Book Private Viewing
            </a>
          </div>
          <div className="mxdemo-3d-box is-light">
            <div ref={hostRef} className="mxdemo-3d-canvas" />
          </div>
        </div>
      </section>

      <section id="d05-props" className="mxdemo-sec mxdemo-sec--warm">
        <div className="mxs-container">
          <div className="mxdemo-head-row">
            <h2>Featured Residences</h2>
            <div className="mxdemo-pills">
              {['All', 'Villa', 'Penthouse'].map((f) => (
                <button
                  key={f}
                  type="button"
                  className={`mxdemo-pill is-light ${filter === f ? 'is-active' : ''}`}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="mxdemo-grid-3">
            {visibleProps.map((prop) => (
              <article key={prop.id} className="mxdemo-card is-light">
                <div className="mxdemo-card__img">
                  <img src={prop.img} alt={prop.name} loading="lazy" />
                  <span className="mxdemo-badge">{prop.type}</span>
                </div>
                <div className="mxdemo-card__body">
                  <small>
                    <MapPin size={12} style={{ display: 'inline', marginRight: 4 }} />
                    {prop.loc}
                  </small>
                  <h3>{prop.name}</h3>
                  <p>{prop.area} · {prop.beds}</p>
                  <strong>{prop.price}</strong>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="d05-plans" className="mxdemo-sec">
        <div className="mxs-container mxdemo-2col">
          <div>
            <span className="mxdemo-kicker" style={{ color: '#8E6E4E' }}>INTERACTIVE FLOOR PLANS</span>
            <h2>Spatial Breakdown</h2>
            <div className="mxdemo-pills" style={{ marginBlock: '1rem 1.5rem' }}>
              {Object.keys(FLOOR_PLANS).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  className={`mxdemo-pill is-light ${floor === lvl ? 'is-active' : ''}`}
                  onClick={() => setFloor(lvl)}
                >
                  {lvl}
                </button>
              ))}
            </div>
            <div className="mxdemo-history-list">
              {FLOOR_PLANS[floor].map((r) => (
                <div key={r.room} className="mxdemo-history-row is-light">
                  <strong>{r.room}</strong>
                  <span>{r.dims}</span>
                </div>
              ))}
            </div>
          </div>

          <form
            id="d05-inquire"
            className="mxdemo-panel is-light"
            onSubmit={(e) => {
              e.preventDefault()
              setInquired(true)
            }}
          >
            <h3>Schedule a Private Tour</h3>
            <input className="mxdemo-input is-light" placeholder="Your Full Name" required />
            <input className="mxdemo-input is-light" type="email" placeholder="Email Address" required />
            <select className="mxdemo-input is-light">
              {PROPERTIES.map((p) => (
                <option key={p.id}>{p.name}</option>
              ))}
            </select>
            <button type="submit" className="mxdemo-btn" style={{ width: '100%', background: '#8E6E4E', color: '#fff', justifyContent: 'center' }}>
              Request Floorplan &amp; Viewing
            </button>
            {inquired ? (
              <div className="mxdemo-toast is-light">
                <CheckCircle2 size={15} />
                <span>Demo viewing request logged cleanly.</span>
              </div>
            ) : null}
          </form>
        </div>
      </section>

      <DemoStudioCredit brandName="Verdant Estates" onNavigatePath={onNavigatePath} light />
    </div>
  )
}
