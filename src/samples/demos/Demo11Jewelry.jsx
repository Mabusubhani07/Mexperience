import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { CheckCircle2, Gem, ShoppingBag } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import { Pinned3DScrollStage, ScrollPrismMarquee } from './MotionPrimitives'

const GEM_CHAPTERS = [
  {
    id: 'jw-1',
    badge: 'CONFLICT-FREE BRILLIANCE',
    outlineTitle: '58 FACETS',
    solidTitle: 'PURE LIGHT.',
    copy: 'Each solitaire is hand-cut for maximum prismatic fire and set inside whisper-thin 18K champagne gold prongs.',
    image: '/media/india-diya-light.webp',
    cta: 'Explore Collection ↓',
  },
  {
    id: 'jw-2',
    badge: 'ATELIER BENCHWORK',
    outlineTitle: 'CAST FOR',
    solidTitle: 'HEIRLOOMS.',
    copy: 'Micro-pavé settings inspected under 40× loupe magnification and hallmarked individually in our Bengaluru atelier.',
    image: '/media/india-alleppey-sunset.webp',
    cta: 'Customize Alloy ↑',
  },
]

const ATELIER_FACES = [
  { label: 'CLARITY GRADE', value: 'VVS1', sub: 'GIA certified stones', image: '/media/india-diya-light.webp' },
  { label: 'PRECIOUS ALLOY', value: '18K', sub: 'Recycled solid gold', image: '/media/india-alleppey-sunset.webp' },
  { label: 'BENCH HOURS', value: '64h', sub: 'Per bespoke solitaire', image: '/media/india-udaipur-pichola.webp' },
  { label: 'LIFETIME CARE', value: '∞', sub: 'Complimentary re-polishing', image: '/media/india-taj-mist.webp' },
]

const METALS = [
  { name: '18K Yellow Gold', hex: 0xe9c98b },
  { name: 'Rose Gold', hex: 0xe3a895 },
  { name: 'Platinum 950', hex: 0xdce4ee },
]

const PIECES = [
  { id: 'j1', name: 'Aurelia Solitaire Ring', carat: '1.8 ct VVS1', price: '₹2,45,000' },
  { id: 'j2', name: 'Noor Diamond Pendant', carat: '1.2 ct Radiant', price: '₹1,68,000' },
  { id: 'j3', name: 'Chandrika Ear Cuffs', carat: '0.9 ct Pavé', price: '₹1,12,000' },
]

export default function Demo11Jewelry({ onNavigatePath }) {
  const hostRef = useRef(null)
  const [metalIdx, setMetalIdx] = useState(0)
  const [bag, setBag] = useState([])
  const [ordered, setOrdered] = useState(false)
  const metalRef = useRef(0)

  useEffect(() => {
    metalRef.current = metalIdx
  }, [metalIdx])

  // Real-Time Three.js Rotating Faceted Diamond & Ring Band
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
    camera.position.set(0, 0.4, 5.2)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(host.clientWidth, host.clientHeight)
    host.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0xffffff, 0.5))
    const l1 = new THREE.PointLight(0xfff4dd, 28, 24)
    l1.position.set(4, 5, 5)
    scene.add(l1)
    const l2 = new THREE.PointLight(0xbbe4ff, 22, 24)
    l2.position.set(-4, -2, 4)
    scene.add(l2)

    const rig = new THREE.Group()
    scene.add(rig)

    const diamond = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.05, 0),
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0.12,
        roughness: 0.04,
        transmission: 0.82,
        ior: 2.42,
        reflectivity: 1,
        transparent: true,
        opacity: 0.92,
      })
    )
    diamond.position.y = 0.55

    const bandMat = new THREE.MeshStandardMaterial({
      color: METALS[0].hex,
      metalness: 0.96,
      roughness: 0.14,
    })
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.12, 24, 96), bandMat)
    band.position.y = -0.55
    rig.add(diamond, band)

    const onResize = () => {
      if (!host) return
      camera.aspect = Math.max(1, host.clientWidth) / Math.max(1, host.clientHeight)
      camera.updateProjectionMatrix()
      renderer.setSize(host.clientWidth, host.clientHeight)
    }
    window.addEventListener('resize', onResize)

    let rafId = 0
    const clock = new THREE.Clock()
    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()
      bandMat.color.lerp(new THREE.Color(METALS[metalRef.current].hex), 0.08)
      diamond.rotation.y = t * 0.7
      diamond.rotation.x = Math.sin(t * 0.5) * 0.25
      rig.rotation.y = Math.sin(t * 0.35) * 0.45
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

  return (
    <div className="mxdemo mxdemo-11">
      <DemoBackPill onNavigatePath={onNavigatePath} />
      <nav className="mxdemo-nav">
        <div className="mxdemo-logo">
          <Gem size={17} color="#E9C98B" />
          <span>ZAVERI ATELIER</span>
        </div>
        <span className="mxdemo-pill is-active">
          <ShoppingBag size={13} style={{ display: 'inline', marginRight: 6 }} />
          Boutique Bag ({bag.length})
        </span>
      </nav>

      <section className="mxdemo-sec" style={{ paddingTop: '6.5rem' }}>
        <div className="mxs-container mxdemo-2col">
          <div>
            <span className="mxdemo-kicker" style={{ color: '#E9C98B' }}>
              HIGH JEWELRY · REAL-TIME 3D DIAMOND REFRACTION
            </span>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.8rem, 6vw, 5.4rem)', lineHeight: 0.95, marginTop: '0.6rem' }}>
              Light Cut Into <em>Eternity.</em>
            </h1>
            <p style={{ opacity: 0.78, marginTop: '0.9rem' }}>
              Ethically sourced solitaire diamonds paired with bespoke precious-metal settings.
              Select a band alloy below to customize the 3D showcase.
            </p>

            <div className="mxdemo-pills" style={{ marginTop: '1.35rem' }}>
              {METALS.map((m, idx) => (
                <button
                  key={m.name}
                  type="button"
                  className={`mxdemo-pill ${metalIdx === idx ? 'is-active' : ''}`}
                  onClick={() => setMetalIdx(idx)}
                >
                  {m.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mxdemo-3d-box">
            <div ref={hostRef} className="mxdemo-3d-canvas" />
          </div>
        </div>
      </section>

      {/* Scroll-Pinned 3D Faceted Gemstone Choreography */}
      <Pinned3DScrollStage
        shape="diamond"
        color="#F8F4EC"
        accent="#E9C98B"
        bg="#08070B"
        textColor="#F7F3EB"
        chapters={GEM_CHAPTERS}
      />

      {/* 3D Rotating Craft Spec Prism Over Editorial Marquee */}
      <ScrollPrismMarquee
        marqueeText="cut for eternity • luminous solitaire craft • bespoke 18k gold • "
        faces={ATELIER_FACES}
        theme="dark"
        accent="#B89050"
      />

      <section className="mxdemo-sec mxdemo-sec--alt">
        <div className="mxs-container">
          <h2>Signature Creations</h2>
          <div className="mxdemo-grid-3" style={{ marginTop: '1.5rem' }}>
            {PIECES.map((p) => (
              <article key={p.id} className="mxdemo-panel">
                <span style={{ color: '#E9C98B', fontSize: '0.72rem', letterSpacing: '0.18em' }}>
                  {p.carat} · {METALS[metalIdx].name}
                </span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.65rem', marginTop: '0.35rem' }}>
                  {p.name}
                </h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.1rem' }}>
                  <strong>{p.price}</strong>
                  <button
                    type="button"
                    className="mxdemo-pill is-active"
                    onClick={() => {
                      setOrdered(false)
                      setBag((prev) => [...prev, `${p.name} (${METALS[metalIdx].name})`])
                    }}
                  >
                    + Add to Bag
                  </button>
                </div>
              </article>
            ))}
          </div>

          {bag.length ? (
            <div className="mxdemo-panel" style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
              <span>Selected: {bag.join(' · ')}</span>
              <button
                type="button"
                className="mxdemo-btn"
                style={{ background: '#E9C98B', color: '#0C0B0F' }}
                onClick={() => {
                  setOrdered(true)
                  setBag([])
                }}
              >
                Reserve Boutique Order
              </button>
            </div>
          ) : null}

          {ordered ? (
            <div className="mxdemo-toast" style={{ marginTop: '1rem' }}>
              <CheckCircle2 size={15} />
              <span>Private jewelry order demonstration confirmed.</span>
            </div>
          ) : null}
        </div>
      </section>

      <DemoStudioCredit brandName="Zaveri Atelier" onNavigatePath={onNavigatePath} />
    </div>
  )
}
