import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { Sparkles } from 'lucide-react'
import ExperienceShell from '../components/ExperienceShell'
import StudioBrandMark from '../components/StudioBrandMark'
import WorldFooterSuite from '../components/WorldFooterSuite'
import { getWorldBySlug } from '../samplesData'

const REALMS = [
  {
    id: 'island',
    realm: 'REALM 01 · FLOATING SANCTUARY',
    service: '3D Web Experiences',
    desc: 'Weightless Three.js environments and architectural islands floating inside the browser.',
    cam: [0, 1.4, 7.2],
  },
  {
    id: 'stairs',
    realm: 'REALM 02 · INFINITE STAIRCASE',
    service: 'Interactive Web Experiences',
    desc: 'Unexpected scroll paths and impossible Escher-inspired transitions that reward curiosity.',
    cam: [4.2, 2.2, 5.4],
  },
  {
    id: 'spire',
    realm: 'REALM 03 · LEVITATION SPIRE',
    service: 'Motion Design & Animation',
    desc: 'Dreamlike GSAP and Framer Motion choreography giving digital interfaces tactile grace.',
    cam: [-4.4, 0.8, 5.8],
  },
  {
    id: 'horizon',
    realm: 'REALM 04 · BEYOND HORIZON',
    service: 'Immersive Digital Storytelling',
    desc: 'Original brand worlds where writing, imagery, and interactive code become one dream.',
    cam: [0, 3.4, 9.2],
  },
]

export default function World12Dreamscape({ onNavigatePath }) {
  const world = getWorldBySlug('dreamscape')
  const hostRef = useRef(null)
  const [realmIdx, setRealmIdx] = useState(0)
  const realmRef = useRef(0)

  useEffect(() => {
    realmRef.current = realmIdx
  }, [realmIdx])

  // Three.js Surreal Floating Islands & Impossible Staircases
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
      44,
      Math.max(1, host.clientWidth) / Math.max(1, host.clientHeight),
      0.1,
      100
    )
    camera.position.set(0, 1.4, 7.2)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(host.clientWidth, host.clientHeight)
    host.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0xf6d8e8, 0.7))
    const peachLight = new THREE.PointLight(0xf2b89b, 22, 30)
    peachLight.position.set(5, 5, 4)
    scene.add(peachLight)

    const violetLight = new THREE.PointLight(0x9b87f5, 18, 28)
    violetLight.position.set(-5, -2, 3)
    scene.add(violetLight)

    const dreamGroup = new THREE.Group()
    scene.add(dreamGroup)

    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0x3b2d56,
      roughness: 0.45,
      metalness: 0.25,
    })
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf2b89b,
      roughness: 0.25,
      metalness: 0.72,
    })

    // Central Floating Island (inverted tapered cone + flat terrace)
    const island = new THREE.Mesh(new THREE.ConeGeometry(1.75, 2.2, 7), stoneMat)
    island.rotation.x = Math.PI
    island.position.y = -0.8
    dreamGroup.add(island)

    // Surreal Portal Arch on top of the island
    const arch = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.08, 20, 64), goldMat)
    arch.position.y = 1.05
    dreamGroup.add(arch)

    // Levitating Core Sphere inside the arch
    const orb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.36, 1),
      new THREE.MeshStandardMaterial({
        color: 0xfbe0cf,
        emissive: 0xf2b89b,
        emissiveIntensity: 0.9,
        roughness: 0.15,
      })
    )
    orb.position.y = 1.05
    dreamGroup.add(orb)

    // Impossible Floating Staircase Spiraling Around the Island
    const stepsGroup = new THREE.Group()
    for (let i = 0; i < 16; i += 1) {
      const angle = (i / 16) * Math.PI * 2
      const step = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.1, 0.26), i % 3 === 0 ? goldMat : stoneMat)
      step.position.set(Math.cos(angle) * 2.65, -0.6 + i * 0.18, Math.sin(angle) * 2.65)
      step.rotation.y = -angle
      stepsGroup.add(step)
    }
    dreamGroup.add(stepsGroup)

    // Secondary Floating Mini-Islands
    const satellites = [
      [3.4, 0.9, -1.8, 0.55],
      [-3.2, -0.2, -1.4, 0.65],
      [2.1, 2.3, -2.5, 0.4],
    ].map(([x, y, z, s]) => {
      const m = new THREE.Mesh(new THREE.ConeGeometry(s, s * 1.4, 6), stoneMat)
      m.rotation.x = Math.PI
      m.position.set(x, y, z)
      dreamGroup.add(m)
      return { mesh: m, baseY: y }
    })

    const onResize = () => {
      if (!host) return
      const w = Math.max(1, host.clientWidth)
      const h = Math.max(1, host.clientHeight)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    const clock = new THREE.Clock()
    let rafId = 0

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      dreamGroup.position.y = Math.sin(t * 0.8) * 0.16
      stepsGroup.rotation.y = t * 0.12
      orb.rotation.y = t * 0.8
      orb.rotation.x = t * 0.5
      satellites.forEach((s, i) => {
        s.mesh.position.y = s.baseY + Math.sin(t * 1.1 + i * 2) * 0.22
      })

      const target = REALMS[realmRef.current].cam
      camera.position.lerp(new THREE.Vector3(...target), 0.045)
      camera.lookAt(0, 0.6, 0)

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

  const current = REALMS[realmIdx]

  return (
    <ExperienceShell experience={world} onNavigatePath={onNavigatePath}>
      <div className="mxs-w12">
        <section id="world-services" className="mxs-w12__hero">
          <div ref={hostRef} className="mxs-w12__canvas" />

          <div className="mxs-container mxs-w12__overlay">
            <div>
              <StudioBrandMark accent={world.accent} subtitle="Dreamscape · Surreal Worlds" />
              <span className="mxs-w12__kicker">
                <Sparkles size={13} /> SURREAL DIGITAL STUDIO · WORLD 12
              </span>
              <h1 className="mxs-w12__title">
                Imagine It.{' '}
                <span className="mxs-serif-italic" style={{ color: '#F2B89B' }}>
                  We Build It.
                </span>
              </h1>
              <p className="mxs-w12__lead">
                Where impossible staircases meet clean production engineering. Travel across four
                dream realms of <strong>M Experience Studio</strong>.
              </p>
            </div>

            <div className="mxs-w12__portals">
              <div className="mxs-w12__portal-tabs" role="tablist">
                {REALMS.map((r, idx) => (
                  <button
                    key={r.id}
                    type="button"
                    role="tab"
                    aria-selected={realmIdx === idx}
                    className={`mxs-w12__portal-btn ${realmIdx === idx ? 'is-active' : ''}`}
                    onClick={() => setRealmIdx(idx)}
                  >
                    <span>0{idx + 1}</span>
                    <strong>{r.service}</strong>
                  </button>
                ))}
              </div>
              <div className="mxs-w12__realm-card">
                <span className="mxs-w12__kicker">{current.realm}</span>
                <h3>{current.service}</h3>
                <p>{current.desc}</p>
              </div>
            </div>
          </div>
        </section>

        <WorldFooterSuite
          worldTitle="Dreamscape"
          accent={world.accent}
          approachKicker="TURNING DREAMS INTO REALITY"
          approachTitle="How M Experience Studio Builds the Unimaginable"
          approachSteps={[
            {
              title: 'Fearless Imagination',
              desc: 'We ask what your digital presence could feel like if templates did not exist.',
            },
            {
              title: 'Grounded Engineering',
              desc: 'Surreal 3D art backed by clean React, TypeScript, and fast responsive architecture.',
            },
            {
              title: 'Unforgettable Reality',
              desc: 'Websites visitors remember, share, and come back to explore.',
            },
          ]}
          contactHeading="Imagine It. M Experience Studio Will Build It."
          onNavigatePath={onNavigatePath}
        />
      </div>
    </ExperienceShell>
  )
}
