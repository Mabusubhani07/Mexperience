import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { X, Zap } from 'lucide-react'
import ShowcaseHud from '../ShowcaseHud'

const PORTAL_WORKS = [
  { id: 'w1', title: 'Mumbai Velvet', cat: 'COMMERCIAL REEL', img: '/media/india-mumbai-evening.webp', price: '₹2,60,000' },
  { id: 'w2', title: 'Varanasi Dawn', cat: 'SHORT FILM', img: '/media/india-varanasi-ghat.webp', price: '₹1,95,000' },
  { id: 'w3', title: 'Darjeeling Clouds', cat: 'AERIAL CINEMA', img: '/media/india-darjeeling-mist.webp', price: '₹2,25,000' },
  { id: 'w4', title: 'Jaisalmer Citadel', cat: 'BRAND EPIC', img: '/media/india-jaisalmer-cinema.webp', price: '₹3,10,000' },
  { id: 'w5', title: 'National Library', cat: 'LITERARY FILM', img: '/media/india-kolkata-library.webp', price: '₹1,65,000' },
  { id: 'w6', title: 'Taj Morning Mist', cat: 'ARCHITECTURE', img: '/media/india-taj-mist.webp', price: '₹2,45,000' },
]

export default function Site05InfiniteCorridor({ onNavigatePath }) {
  const tunnelRef = useRef(null)
  const [warpSpeed, setWarpSpeed] = useState(1)
  const [selected, setSelected] = useState(null)
  const speedRef = useRef(1)

  useEffect(() => {
    speedRef.current = warpSpeed
  }, [warpSpeed])

  // Real Three.js 3D Warp-Tunnel with 34 glowing neon-crimson & gold portal frames + 900 warp streaks
  useEffect(() => {
    const container = tunnelRef.current
    if (!container) return

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x05050a, 0.018)

    const camera = new THREE.PerspectiveCamera(68, container.clientWidth / container.clientHeight, 0.1, 220)
    camera.position.z = 10

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(container.clientWidth, container.clientHeight)
    container.appendChild(renderer.domElement)

    const rings = []
    const ringGeo = new THREE.RingGeometry(7.2, 7.38, 6)
    for (let i = 0; i < 34; i += 1) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? 0xf5b942 : 0xe11d48,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.72,
      })
      const mesh = new THREE.Mesh(ringGeo, mat)
      mesh.position.z = -i * 5.2
      mesh.rotation.z = i * 0.14
      scene.add(mesh)
      rings.push(mesh)
    }

    // 900 hyperspace star-streaks
    const starCount = 900
    const starPos = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount; i += 1) {
      const angle = Math.random() * Math.PI * 2
      const rad = 4.5 + Math.random() * 14
      starPos[i * 3] = Math.cos(angle) * rad
      starPos[i * 3 + 1] = Math.sin(angle) * rad
      starPos[i * 3 + 2] = -Math.random() * 170
    }
    const starGeo = new THREE.BufferGeometry()
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3))
    const starMat = new THREE.PointsMaterial({
      color: 0xfde68a,
      size: 0.34,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    })
    const stars = new THREE.Points(starGeo, starMat)
    scene.add(stars)

    let targetX = 0
    let targetY = 0
    const onMove = (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 3.2
      targetY = -(e.clientY / window.innerHeight - 0.5) * 2.2
    }
    const onResize = () => {
      if (!container) return
      camera.aspect = container.clientWidth / container.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(container.clientWidth, container.clientHeight)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('resize', onResize)

    let rafId = 0
    const animate = () => {
      const sp = speedRef.current
      camera.position.x += (targetX - camera.position.x) * 0.05
      camera.position.y += (targetY - camera.position.y) * 0.05
      camera.lookAt(0, 0, -40)

      rings.forEach((mesh) => {
        mesh.position.z += 0.45 * sp
        mesh.rotation.z += 0.004 * sp
        if (mesh.position.z > 12) {
          mesh.position.z -= 34 * 5.2
        }
      })

      const attr = starGeo.attributes.position
      for (let i = 0; i < starCount; i += 1) {
        let z = attr.getZ(i) + 0.95 * sp
        if (z > 12) z = -165
        attr.setZ(i, z)
      }
      attr.needsUpdate = true

      renderer.render(scene, camera)
      rafId = requestAnimationFrame(animate)
    }
    rafId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', onResize)
      ringGeo.dispose()
      rings.forEach((m) => m.material.dispose())
      starGeo.dispose()
      starMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div className="mxv-root">
      <ShowcaseHud
        activeSlug="infinite-corridor"
        onNavigatePath={onNavigatePath}
        extraRight={
          <button
            type="button"
            className="mxv-pill mxv-pill--gold"
            onClick={() => setWarpSpeed((s) => (s === 1 ? 2.6 : 1))}
          >
            <Zap size={13} aria-hidden="true" />
            <span>{warpSpeed > 1 ? 'Hyperspace: 2.6×' : 'Engage Warp'}</span>
          </button>
        }
      />

      {/* Fixed Three.js Hyperspace Tunnel Backdrop */}
      <div ref={tunnelRef} style={{ position: 'fixed', inset: 0, zIndex: 1 }} aria-hidden="true" />

      <main style={{ position: 'relative', zIndex: 10, padding: '7rem 1.75rem 6rem', maxWidth: 1320, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '0.76rem', letterSpacing: '0.24em', color: '#fb7185' }}>
            REAL-TIME THREE.JS 3D WARP CORRIDOR · MOVE CURSOR TO STEER
          </span>
          <h1 className="mxv-serif-gold" style={{ margin: '0.6rem 0 0', fontSize: 'clamp(2.3rem, 5.4vw, 4.8rem)' }}>
            KINETIC CORRIDOR
          </h1>
          <p style={{ margin: '1rem auto 0', maxWidth: '56ch', color: 'rgba(241, 245, 249, 0.8)', lineHeight: 1.6 }}>
            Suspended spatial exhibition portals floating inside a live geometric light tunnel. Click any frame to inspect in full cinema mode.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.65rem',
            perspective: '1100px',
          }}
        >
          {PORTAL_WORKS.map((work, i) => (
            <article
              key={work.id}
              onClick={() => setSelected(work)}
              style={{
                borderRadius: 22,
                overflow: 'hidden',
                background: 'rgba(10, 11, 18, 0.72)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                cursor: 'pointer',
                transform: `rotateY(${i % 2 === 0 ? 4 : -4}deg)`,
                transition: 'transform 0.45s cubic-bezier(0.19,1,0.22,1), border-color 0.3s, box-shadow 0.45s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px) rotateY(0deg) scale(1.02)'
                e.currentTarget.style.borderColor = '#f5b942'
                e.currentTarget.style.boxShadow = '0 30px 80px rgba(225, 29, 72, 0.35)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = `rotateY(${i % 2 === 0 ? 4 : -4}deg)`
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.14)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div style={{ aspectRatio: '16 / 10', overflow: 'hidden', position: 'relative' }}>
                <img src={work.img} alt={work.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '1.15rem 1.35rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span style={{ fontSize: '0.68rem', letterSpacing: '0.16em', color: '#fb7185', fontFamily: '"Space Grotesk", sans-serif' }}>
                    {work.cat}
                  </span>
                  <h3 style={{ margin: '0.2rem 0 0', fontFamily: '"Playfair Display", serif', fontSize: '1.35rem' }}>
                    {work.title}
                  </h3>
                </div>
                <span style={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, color: '#f5c869' }}>
                  {work.price}
                </span>
              </div>
            </article>
          ))}
        </div>
      </main>

      {selected ? (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 80,
            background: 'rgba(3, 4, 8, 0.9)',
            backdropFilter: 'blur(20px)',
            display: 'grid',
            placeItems: 'center',
            padding: '2rem',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: 960,
              width: '100%',
              borderRadius: 24,
              overflow: 'hidden',
              background: '#0b0d14',
              border: '1px solid rgba(245, 185, 66, 0.45)',
            }}
          >
            <img src={selected.img} alt={selected.title} style={{ width: '100%', maxHeight: '62vh', objectFit: 'cover', display: 'block' }} />
            <div style={{ padding: '1.4rem 1.8rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <span style={{ fontSize: '0.72rem', letterSpacing: '0.16em', color: '#f5c869' }}>{selected.cat}</span>
                <h2 style={{ margin: '0.25rem 0 0', fontFamily: '"Playfair Display", serif' }}>{selected.title}</h2>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <span style={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, fontSize: '1.25rem', color: '#f5c869' }}>
                  {selected.price} (Demo)
                </span>
                <button type="button" className="mxv-pill" onClick={() => setSelected(null)}>
                  <X size={14} />
                  <span>Close</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
