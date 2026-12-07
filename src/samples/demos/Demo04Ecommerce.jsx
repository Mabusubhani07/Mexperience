import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { CheckCircle2, Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'

const PRODUCTS = [
  { id: 'p1', name: 'Kala Sculptural Lamp', cat: 'Lighting', price: 14500, finish: 0xd9a16b, desc: 'Brushed brass halo luminaire cast in hand-finished aluminum.' },
  { id: 'p2', name: 'Aether Ceramic Vessel', cat: 'Objects', price: 8200, finish: 0xe6dfd5, desc: 'Minimalist wheel-thrown stoneware glazed in matte alabaster.' },
  { id: 'p3', name: 'Obsidian Sound Cube', cat: 'Audio', price: 22900, finish: 0x262a34, desc: 'Precision acoustic monolith engineered for warm studio sound.' },
  { id: 'p4', name: 'Bronze Incense Tray', cat: 'Objects', price: 4800, finish: 0x9e6a42, desc: 'Solid cast bronze minimalist tray with weighted base.' },
]

export default function Demo04Ecommerce({ onNavigatePath }) {
  const hostRef = useRef(null)
  const [featured, setFeatured] = useState(PRODUCTS[0])
  const [bagOpen, setBagOpen] = useState(false)
  const [cart, setCart] = useState([{ ...PRODUCTS[0], qty: 1 }])
  const [checkedOut, setCheckedOut] = useState(false)
  const colorRef = useRef(PRODUCTS[0].finish)

  useEffect(() => {
    colorRef.current = featured.finish
  }, [featured])

  // Floating 3D Product responding to cursor movement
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
      38,
      Math.max(1, host.clientWidth) / Math.max(1, host.clientHeight),
      0.1,
      100
    )
    camera.position.set(0, 0.3, 5.2)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(host.clientWidth, host.clientHeight)
    host.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0xffffff, 0.7))
    const key = new THREE.DirectionalLight(0xfff1dc, 2.2)
    key.position.set(4, 5, 4)
    scene.add(key)

    const group = new THREE.Group()
    scene.add(group)

    const mat = new THREE.MeshStandardMaterial({
      color: PRODUCTS[0].finish,
      metalness: 0.78,
      roughness: 0.24,
    })
    const halo = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.16, 28, 84), mat)
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.72, 1.35, 48), mat)
    core.position.y = -0.35
    group.add(halo, core)

    let mx = 0
    let my = 0
    const onMove = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 1.4
      my = (e.clientY / window.innerHeight - 0.5) * 0.8
    }
    window.addEventListener('pointermove', onMove, { passive: true })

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
      mat.color.lerp(new THREE.Color(colorRef.current), 0.08)
      group.rotation.y += (mx + t * 0.35 - group.rotation.y) * 0.06
      group.rotation.x += (my * 0.5 - group.rotation.x) * 0.06
      group.position.y = Math.sin(t * 1.6) * 0.1
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement)
    }
  }, [])

  const addToBag = (product) => {
    setCheckedOut(false)
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id)
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
      }
      return [...prev, { ...product, qty: 1 }]
    })
    setBagOpen(true)
  }

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0)
    )
  }

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const itemCount = cart.reduce((s, i) => s + i.qty, 0)

  return (
    <div className="mxdemo mxdemo-04">
      <DemoBackPill onNavigatePath={onNavigatePath} />

      <nav className="mxdemo-nav">
        <div className="mxdemo-logo">
          <span>ATELIER KALA</span>
        </div>
        <button
          type="button"
          className="mxdemo-btn"
          style={{ background: '#D9A16B', color: '#111216', padding: '0.5rem 1.1rem' }}
          onClick={() => setBagOpen(true)}
        >
          <ShoppingBag size={15} />
          <span>Bag ({itemCount})</span>
        </button>
      </nav>

      {/* 3D Floating Product Hero */}
      <section className="mxdemo-sec" style={{ paddingTop: '6.5rem' }}>
        <div className="mxs-container mxdemo-2col">
          <div>
            <span className="mxdemo-kicker" style={{ color: '#D9A16B' }}>
              3D OBJECT SHOWCASE · MOVE CURSOR TO ROTATE
            </span>
            <h1 style={{ fontSize: 'clamp(2.4rem, 5.5vw, 4.8rem)', lineHeight: 0.98, marginTop: '0.6rem' }}>
              {featured.name}
            </h1>
            <p style={{ opacity: 0.78, marginTop: '0.85rem', maxWidth: '46ch' }}>{featured.desc}</p>
            <div style={{ fontSize: '1.65rem', fontWeight: 600, color: '#D9A16B', marginTop: '1rem' }}>
              ₹{featured.price.toLocaleString('en-IN')}
            </div>

            <div className="mxdemo-pills" style={{ marginTop: '1.25rem' }}>
              {PRODUCTS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`mxdemo-pill ${featured.id === p.id ? 'is-active' : ''}`}
                  onClick={() => setFeatured(p)}
                >
                  {p.name.split(' ')[1]}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="mxdemo-btn"
              style={{ marginTop: '1.5rem', background: '#D9A16B', color: '#111216' }}
              onClick={() => addToBag(featured)}
            >
              <ShoppingBag size={15} />
              <span>Add to Shopping Bag</span>
            </button>
          </div>

          <div className="mxdemo-3d-box">
            <div ref={hostRef} className="mxdemo-3d-canvas" />
          </div>
        </div>
      </section>

      {/* Product Catalog Grid */}
      <section className="mxdemo-sec mxdemo-sec--alt">
        <div className="mxs-container">
          <h2>Curated Objects</h2>
          <div className="mxdemo-grid-4">
            {PRODUCTS.map((p) => (
              <article key={p.id} className="mxdemo-panel">
                <span className="mxdemo-kicker" style={{ color: '#D9A16B' }}>
                  {p.cat}
                </span>
                <h3 style={{ marginTop: '0.4rem' }}>{p.name}</h3>
                <p style={{ fontSize: '0.88rem', opacity: 0.72, marginBlock: '0.5rem 1rem' }}>
                  {p.desc}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong>₹{p.price.toLocaleString('en-IN')}</strong>
                  <button
                    type="button"
                    className="mxdemo-pill is-active"
                    onClick={() => addToBag(p)}
                  >
                    + Add
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Slide-out Shopping Bag Drawer */}
      {bagOpen ? (
        <div className="mxdemo-drawer-backdrop" onClick={() => setBagOpen(false)}>
          <aside className="mxdemo-drawer" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3>Shopping Bag ({itemCount})</h3>
              <button type="button" onClick={() => setBagOpen(false)} aria-label="Close bag">
                <X size={18} />
              </button>
            </div>

            <div className="mxdemo-drawer__items">
              {cart.length === 0 ? (
                <p style={{ opacity: 0.6 }}>Your shopping bag is empty.</p>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="mxdemo-drawer__row">
                    <div>
                      <strong>{item.name}</strong>
                      <small style={{ display: 'block', opacity: 0.65 }}>
                        ₹{item.price.toLocaleString('en-IN')}
                      </small>
                    </div>
                    <div className="mxdemo-qty">
                      <button type="button" onClick={() => updateQty(item.id, -1)}>
                        <Minus size={13} />
                      </button>
                      <span>{item.qty}</span>
                      <button type="button" onClick={() => updateQty(item.id, 1)}>
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="mxdemo-summary-line">
              <span>Subtotal</span>
              <strong style={{ color: '#D9A16B', fontSize: '1.25rem' }}>
                ₹{subtotal.toLocaleString('en-IN')}
              </strong>
            </div>

            <button
              type="button"
              disabled={!cart.length}
              className="mxdemo-btn"
              style={{ width: '100%', background: '#D9A16B', color: '#111216', justifyContent: 'center' }}
              onClick={() => {
                setCheckedOut(true)
                setCart([])
              }}
            >
              Complete Demo Checkout
            </button>

            {checkedOut ? (
              <div className="mxdemo-toast">
                <CheckCircle2 size={15} />
                <span>Demo order placed cleanly!</span>
              </div>
            ) : null}
          </aside>
        </div>
      ) : null}

      <DemoStudioCredit brandName="Atelier Kala" onNavigatePath={onNavigatePath} />
    </div>
  )
}
