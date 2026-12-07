import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { Orbit } from 'lucide-react'
import ShowcaseHud from '../ShowcaseHud'

const ORBIT_MODES = [
  {
    id: 'zenith',
    label: '01 Zenith Eclipse',
    title: 'GOLDEN ASTROLABE',
    sub: 'Real-time 3D brushed-gold orbital sculpture suspended over misty Himalayan peaks.',
    cam: [0, 1.2, 11.5],
    tier: 'Flagship Brand Film · ₹4,50,000 (Demo)',
  },
  {
    id: 'equator',
    label: '02 Equatorial Sweep',
    title: 'PRECISION IN ORBIT',
    sub: 'Four counter-rotating gimbal rings calibrated to cinematic camera momentum.',
    cam: [7.5, -1.4, 8.2],
    tier: '3D WebGL Launch Site · ₹3,20,000 (Demo)',
  },
  {
    id: 'corona',
    label: '03 Solar Corona',
    title: 'THE ECLIPSE CORE',
    sub: 'Warm specular gold lighting engineered for high-contrast luxury reveal sequences.',
    cam: [-6.4, 3.8, 7.6],
    tier: 'Complete Studio Identity · ₹5,80,000 (Demo)',
  },
]

export default function Site06CelestialOrbit({ onNavigatePath }) {
  const mountRef = useRef(null)
  const [modeIdx, setModeIdx] = useState(0)
  const targetCamRef = useRef(new THREE.Vector3(0, 1.2, 11.5))

  useEffect(() => {
    const [x, y, z] = ORBIT_MODES[modeIdx].cam
    targetCamRef.current.set(x, y, z)
  }, [modeIdx])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(46, container.clientWidth / container.clientHeight, 0.1, 300)
    camera.position.set(0, 1.2, 11.5)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(container.clientWidth, container.clientHeight)
    container.appendChild(renderer.domElement)

    // Lighting for brushed metallic gold specular sheen
    scene.add(new THREE.AmbientLight(0x332b20, 1.6))
    const sun1 = new THREE.PointLight(0xffe8a3, 95, 50)
    sun1.position.set(8, 6, 8)
    scene.add(sun1)
    const sun2 = new THREE.PointLight(0xd97706, 65, 50)
    sun2.position.set(-8, -5, 5)
    scene.add(sun2)

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf5c869,
      metalness: 0.92,
      roughness: 0.22,
    })

    const group = new THREE.Group()
    const ringConfigs = [
      { r: 3.6, tube: 0.065, speed: [0.35, 0.55, 0.1] },
      { r: 2.95, tube: 0.055, speed: [-0.45, 0.25, 0.35] },
      { r: 2.25, tube: 0.048, speed: [0.2, -0.62, 0.25] },
      { r: 1.55, tube: 0.04, speed: [-0.55, -0.35, -0.4] },
    ]
    const rings = ringConfigs.map((cfg) => {
      const mesh = new THREE.Mesh(new THREE.TorusGeometry(cfg.r, cfg.tube, 24, 140), goldMat)
      group.add(mesh)
      return { mesh, speed: cfg.speed }
    })

    // Central dark obsidian eclipse sphere with golden halo
    const coreGeo = new THREE.SphereGeometry(0.92, 48, 48)
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x090a0f,
      metalness: 0.85,
      roughness: 0.15,
      emissive: 0x451a03,
      emissiveIntensity: 0.55,
    })
    const core = new THREE.Mesh(coreGeo, coreMat)
    group.add(core)
    scene.add(group)

    // 2,400-star deep-space nebula field
    const starCount = 2400
    const starPos = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount; i += 1) {
      starPos[i * 3] = (Math.random() - 0.5) * 160
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 120
      starPos[i * 3 + 2] = -20 - Math.random() * 110
    }
    const starGeo = new THREE.BufferGeometry()
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3))
    const starMat = new THREE.PointsMaterial({
      color: 0xfef3c7,
      size: 0.32,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
    })
    const stars = new THREE.Points(starGeo, starMat)
    scene.add(stars)

    const onResize = () => {
      if (!container) return
      camera.aspect = container.clientWidth / container.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(container.clientWidth, container.clientHeight)
    }
    window.addEventListener('resize', onResize)

    let rafId = 0
    const startMs = performance.now()
    const animate = (now) => {
      const t = (now - startMs) / 1000
      camera.position.lerp(targetCamRef.current, 0.045)
      camera.lookAt(0, 0, 0)

      rings.forEach(({ mesh, speed }) => {
        mesh.rotation.x = t * speed[0]
        mesh.rotation.y = t * speed[1]
        mesh.rotation.z = t * speed[2]
      })
      stars.rotation.y = t * 0.015

      renderer.render(scene, camera)
      rafId = requestAnimationFrame(animate)
    }
    rafId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      rings.forEach(({ mesh }) => mesh.geometry.dispose())
      goldMat.dispose()
      coreGeo.dispose()
      coreMat.dispose()
      starGeo.dispose()
      starMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  const cur = ORBIT_MODES[modeIdx]

  return (
    <div className="mxv-root" style={{ height: '100vh', overflow: 'hidden' }}>
      <ShowcaseHud activeSlug="celestial-orbit" onNavigatePath={onNavigatePath} />

      {/* Misty Himalayan Peak Base Layer */}
      <img
        src="/media/india-darjeeling-mist.webp"
        alt="Misty Himalayan horizon"
        style={{
          position: 'fixed',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'brightness(0.32) contrast(1.3) saturate(0.6)',
          zIndex: 1,
        }}
      />
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 2,
          background:
            'radial-gradient(circle at 50% 45%, rgba(234,179,8,0.22) 0%, rgba(5,6,11,0.88) 65%)',
        }}
      />
      <div className="mxv-godrays" style={{ zIndex: 3, opacity: 0.55 }} />

      {/* Live Three.js 3D Metallic Gold Astrolabe */}
      <div ref={mountRef} style={{ position: 'fixed', inset: 0, zIndex: 5 }} aria-hidden="true" />

      {/* Crisp Editorial Overlay */}
      <main
        style={{
          position: 'relative',
          zIndex: 10,
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '6rem clamp(1.5rem, 6vw, 5rem) 6.5rem',
          pointerEvents: 'none',
        }}
      >
        <div>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontFamily: '"Space Grotesk", sans-serif',
              fontSize: '0.76rem',
              letterSpacing: '0.22em',
              color: '#fde68a',
            }}
          >
            <Orbit size={14} />
            <span>THREE.JS METALLIC GOLD ASTROLABE · LIVE ORBITAL CAMERA</span>
          </span>
        </div>

        <div style={{ maxWidth: 640, pointerEvents: 'auto' }}>
          <h1 className="mxv-serif-gold" style={{ margin: 0, fontSize: 'clamp(2.2rem, 5vw, 4.4rem)' }}>
            {cur.title}
          </h1>
          <p style={{ margin: '0.9rem 0 1.25rem', color: 'rgba(241, 245, 249, 0.85)', fontSize: '1.02rem', lineHeight: 1.65 }}>
            {cur.sub}
          </p>
          <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <span
              style={{
                padding: '0.45rem 0.95rem',
                borderRadius: 999,
                background: 'rgba(8, 10, 16, 0.78)',
                border: '1px solid rgba(245, 200, 105, 0.4)',
                fontFamily: '"Space Grotesk", sans-serif',
                fontSize: '0.84rem',
                color: '#fde68a',
              }}
            >
              {cur.tier}
            </span>
            <button
              type="button"
              className="mxv-pill mxv-pill--gold"
              onClick={() => onNavigatePath('/')}
            >
              <span>Enquire With Studio</span>
            </button>
          </div>
        </div>
      </main>

      <div className="mxv-dock">
        {ORBIT_MODES.map((m, idx) => (
          <button
            key={m.id}
            type="button"
            className={`mxv-dock__act ${idx === modeIdx ? 'is-active' : ''}`}
            onClick={() => setModeIdx(idx)}
          >
            {m.label}
          </button>
        ))}
      </div>
    </div>
  )
}
