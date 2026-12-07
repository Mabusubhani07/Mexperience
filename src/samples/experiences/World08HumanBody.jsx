import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { Activity } from 'lucide-react'
import ExperienceShell from '../components/ExperienceShell'
import StudioBrandMark from '../components/StudioBrandMark'
import WorldFooterSuite from '../components/WorldFooterSuite'
import { getWorldBySlug } from '../samplesData'

const ORGANS = [
  {
    id: 'brain',
    name: '01 · The Brain',
    represents: 'Creative Thinking & Strategy',
    service: 'Concept Architecture & Interactive UX',
    color: '#63D8FF',
    y: 1.55,
    desc: 'Every M Experience Studio build starts with sharp strategic imagination—structuring flows, concepts, and original creative direction.',
  },
  {
    id: 'eyes',
    name: '02 · The Eyes',
    represents: 'Visual Storytelling & Motion',
    service: 'Art Direction, Typography & Animation',
    color: '#F5C478',
    y: 1.28,
    desc: 'Editorial visual balance, dramatic lighting, and fluid GSAP/Framer Motion choreography that captivate visitors at first glance.',
  },
  {
    id: 'heart',
    name: '03 · The Heart',
    represents: 'Passion for Design & Craft',
    service: 'Emotion-First Brand Experiences',
    color: '#FF6B7A',
    y: 0.42,
    desc: 'Obsessive care for detail, micro-interactions, and authentic human feeling—so websites resonate emotionally instead of feeling robotic.',
  },
  {
    id: 'nerves',
    name: '04 · The Nervous System',
    represents: 'Technology & Engineering',
    service: 'React, TypeScript, Three.js & WebGL',
    color: '#A78BFA',
    y: -0.45,
    desc: 'High-speed reactive neural pathways of clean frontend engineering connecting interactions, 3D scenes, and data at 60 FPS.',
  },
]

export default function World08HumanBody({ onNavigatePath }) {
  const world = getWorldBySlug('human-body')
  const hostRef = useRef(null)
  const [activeOrgan, setActiveOrgan] = useState(ORGANS[0])
  const organRef = useRef(ORGANS[0])

  useEffect(() => {
    organRef.current = activeOrgan
  }, [activeOrgan])

  // Interactive 3D Conceptual Digital Human Body Silhouette in Three.js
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
    camera.position.set(0, 0.55, 6.2)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(host.clientWidth, host.clientHeight)
    host.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0xbbe6ff, 0.6))
    const key = new THREE.PointLight(0x63d8ff, 18, 22)
    key.position.set(3, 3, 4)
    scene.add(key)

    const figure = new THREE.Group()
    scene.add(figure)

    const wireMat = new THREE.MeshStandardMaterial({
      color: 0x3b7ea1,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    })

    // Conceptual Holographic Anatomy Forms
    const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.56, 2), wireMat)
    head.position.y = 1.48
    figure.add(head)

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.56, 1.85, 16, 6), wireMat)
    torso.position.y = 0.08
    figure.add(torso)

    const spine = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 2.75, 12),
      new THREE.MeshBasicMaterial({ color: 0xa78bfa, transparent: true, opacity: 0.65 })
    )
    spine.position.y = 0.25
    figure.add(spine)

    // Illuminated Interactive Organ Nodes
    const nodes = {}
    ORGANS.forEach((o) => {
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(o.id === 'brain' ? 0.24 : 0.17, 24, 24),
        new THREE.MeshStandardMaterial({
          color: o.color,
          emissive: o.color,
          emissiveIntensity: 1.4,
          roughness: 0.2,
        })
      )
      m.position.set(o.id === 'heart' ? 0.18 : 0, o.y, o.id === 'eyes' ? 0.42 : 0.15)
      figure.add(m)
      nodes[o.id] = m
    })

    // Orbiting biometric scan ring
    const scanRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.35, 0.012, 12, 80),
      new THREE.MeshBasicMaterial({ color: 0x63d8ff, transparent: true, opacity: 0.55 })
    )
    scanRing.rotation.x = Math.PI / 2
    figure.add(scanRing)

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
      const current = organRef.current

      figure.rotation.y = Math.sin(t * 0.45) * 0.45
      scanRing.position.y += (current.y - scanRing.position.y) * 0.08
      scanRing.material.color.lerp(new THREE.Color(current.color), 0.1)

      Object.entries(nodes).forEach(([id, mesh]) => {
        const isSel = id === current.id
        const pulse = isSel ? 1.25 + Math.sin(t * 5) * 0.15 : 0.85
        mesh.scale.setScalar(pulse)
      })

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
    <ExperienceShell experience={world} onNavigatePath={onNavigatePath}>
      <div className="mxs-w08">
        <section id="world-services" className="mxs-w08__hero">
          <div className="mxs-container mxs-w08__grid">
            <div className="mxs-w08__copy">
              <StudioBrandMark accent={world.accent} subtitle="The Human Body · Digital Anatomy" />
              <span className="mxs-w08__kicker">
                <Activity size={14} /> BIOMETRIC STUDIO ANATOMY · WORLD 08
              </span>
              <h1 className="mxs-w08__title">The Anatomy Of A Great Digital Experience.</h1>
              <p className="mxs-w08__lead">
                Inspect the living anatomy of <strong>M Experience Studio</strong>. Select each
                vital system to scan how strategy, design passion, technology, and storytelling work
                together.
              </p>

              <div className="mxs-w08__organ-tabs" role="tablist">
                {ORGANS.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    role="tab"
                    aria-selected={activeOrgan.id === o.id}
                    className={`mxs-w08__organ-btn ${activeOrgan.id === o.id ? 'is-active' : ''}`}
                    style={{ '--organ-col': o.color }}
                    onClick={() => setActiveOrgan(o)}
                  >
                    <strong>{o.name}</strong>
                    <span>{o.represents}</span>
                  </button>
                ))}
              </div>

              <div className="mxs-w08__scan-card" style={{ borderColor: `${activeOrgan.color}66` }}>
                <span style={{ color: activeOrgan.color, fontSize: '0.72rem', letterSpacing: '0.2em' }}>
                  SCANNING · {activeOrgan.represents.toUpperCase()}
                </span>
                <h3>{activeOrgan.service}</h3>
                <p>{activeOrgan.desc}</p>
              </div>
            </div>

            <div className="mxs-w08__stage">
              <div ref={hostRef} className="mxs-w08__canvas" />
              <div className="mxs-w08__hint">REAL-TIME 3D CONCEPTUAL ANATOMY · CLICK ORGANS TO SCAN</div>
            </div>
          </div>
        </section>

        <WorldFooterSuite
          worldTitle="The Human Body"
          accent={world.accent}
          approachKicker="DIAGNOSTIC ENGINEERING"
          approachTitle="How M Experience Studio Keeps Every System in Sync"
          approachSteps={[
            {
              title: 'Cognitive Strategy',
              desc: 'Clear information architecture ensuring every visitor immediately understands your value.',
            },
            {
              title: 'Visual & Emotional Pulse',
              desc: 'Design craft and purposeful motion that make digital interactions feel alive.',
            },
            {
              title: 'Precision Frontend Core',
              desc: 'Clean, scalable React and WebGL code delivering smooth vital signs on all devices.',
            },
          ]}
          contactHeading="Bring Your Brand's Digital Anatomy to Life"
          onNavigatePath={onNavigatePath}
        />
      </div>
    </ExperienceShell>
  )
}
