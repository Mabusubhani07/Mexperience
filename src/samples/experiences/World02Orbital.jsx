import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { Rocket } from 'lucide-react'
import ExperienceShell from '../components/ExperienceShell'
import StudioBrandMark from '../components/StudioBrandMark'
import WorldFooterSuite from '../components/WorldFooterSuite'
import { getWorldBySlug } from '../samplesData'

const SERVICE_PLANETS = [
  {
    id: 'web-dev',
    planet: 'PLANET 01 · SOLIS',
    service: 'Premium Website Development',
    orbitR: 2.3,
    speed: 0.42,
    size: 0.42,
    color: '#7be3ff',
    desc: 'High-craft React, Next.js, and TypeScript websites engineered for speed, accessibility, and impact.',
  },
  {
    id: 'interactive',
    planet: 'PLANET 02 · AURA',
    service: 'Interactive Web Experiences',
    orbitR: 3.5,
    speed: 0.3,
    size: 0.54,
    color: '#d9a773',
    desc: 'Narrative digital worlds where cursor physics, sound, and scroll transform passive pages into exploration.',
  },
  {
    id: '3d-web',
    planet: 'PLANET 03 · KRONOS',
    service: '3D Web Experiences',
    orbitR: 4.8,
    speed: 0.22,
    size: 0.65,
    color: '#a88bff',
    ring: true,
    desc: 'Real-time Three.js, React Three Fiber, and custom WebGL shaders bringing products and brand stories into 3D.',
  },
  {
    id: 'motion',
    planet: 'PLANET 04 · VELA',
    service: 'Motion Design & Animation',
    orbitR: 6.1,
    speed: 0.16,
    size: 0.48,
    color: '#ff7b9c',
    desc: 'Choreographed GSAP ScrollTrigger timelines and fluid Framer Motion systems built with cinema precision.',
  },
]

export default function World02Orbital({ onNavigatePath }) {
  const world = getWorldBySlug('orbital')
  const hostRef = useRef(null)
  const [launched, setLaunched] = useState(false)
  const [activeIdx, setActiveIdx] = useState(0)
  const activeRef = useRef(0)

  useEffect(() => {
    activeRef.current = activeIdx
  }, [activeIdx])

  useEffect(() => {
    const t = window.setTimeout(() => setLaunched(true), 1200)
    return () => window.clearTimeout(t)
  }, [])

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
      46,
      Math.max(1, host.clientWidth) / Math.max(1, host.clientHeight),
      0.1,
      200
    )
    camera.position.set(0, 4.8, 10.5)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(host.clientWidth, host.clientHeight)
    host.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0xcce6ff, 0.5))
    const sunLight = new THREE.PointLight(0xffcf88, 32, 40)
    scene.add(sunLight)

    // Glowing Studio Core Star ("M Experience Core")
    const sun = new THREE.Mesh(
      new THREE.SphereGeometry(1.05, 40, 40),
      new THREE.MeshBasicMaterial({ color: 0xffd18c })
    )
    scene.add(sun)

    // Starfield
    const starCount = 900
    const posArr = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount; i += 1) {
      posArr[i * 3] = (Math.random() - 0.5) * 60
      posArr[i * 3 + 1] = (Math.random() - 0.5) * 40
      posArr[i * 3 + 2] = (Math.random() - 0.5) * 50
    }
    const starGeo = new THREE.BufferGeometry()
    starGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3))
    scene.add(
      new THREE.Points(
        starGeo,
        new THREE.PointsMaterial({ color: 0xdff2ff, size: 0.08, transparent: true, opacity: 0.8 })
      )
    )

    // Orbiting Service Planets
    const planetMeshes = SERVICE_PLANETS.map((p, idx) => {
      const orbitLine = new THREE.Mesh(
        new THREE.TorusGeometry(p.orbitR, 0.012, 8, 96),
        new THREE.MeshBasicMaterial({ color: p.color, transparent: true, opacity: 0.25 })
      )
      orbitLine.rotation.x = Math.PI / 2
      scene.add(orbitLine)

      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(p.size, 32, 32),
        new THREE.MeshStandardMaterial({
          color: p.color,
          roughness: 0.35,
          metalness: 0.25,
          emissive: p.color,
          emissiveIntensity: 0.18,
        })
      )
      if (p.ring) {
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(p.size * 1.4, p.size * 2.1, 48),
          new THREE.MeshBasicMaterial({
            color: p.color,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.45,
          })
        )
        ring.rotation.x = Math.PI / 2.4
        mesh.add(ring)
      }
      mesh.userData = { angle: idx * 1.6 }
      scene.add(mesh)
      return mesh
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
    const lookTarget = new THREE.Vector3(0, 0, 0)
    let rafId = 0

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const dt = clock.getDelta()

      planetMeshes.forEach((mesh, idx) => {
        const def = SERVICE_PLANETS[idx]
        mesh.userData.angle += dt * def.speed
        mesh.position.set(
          Math.cos(mesh.userData.angle) * def.orbitR,
          Math.sin(mesh.userData.angle * 0.7) * 0.35,
          Math.sin(mesh.userData.angle) * def.orbitR
        )
        mesh.rotation.y += dt * 0.6
      })

      const focused = planetMeshes[activeRef.current]
      if (focused) {
        const camGoal = new THREE.Vector3(
          focused.position.x + 2.4,
          focused.position.y + 1.8,
          focused.position.z + 3.6
        )
        camera.position.lerp(camGoal, 0.04)
        lookTarget.lerp(focused.position, 0.06)
        camera.lookAt(lookTarget)
      }

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      starGeo.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement)
    }
  }, [])

  const active = SERVICE_PLANETS[activeIdx]

  return (
    <ExperienceShell experience={world} onNavigatePath={onNavigatePath}>
      <div className="mxs-w02">
        {/* Rocket Ignition Opening Curtain */}
        {!launched ? (
          <div className="mxs-w02__launch-intro" aria-hidden="true">
            <Rocket size={38} color="#7BE3FF" />
            <span>M EXPERIENCE STUDIO · ORBITAL IGNITION SEQUENCE</span>
          </div>
        ) : null}

        {/* 3D Solar System Hero + Mission Control */}
        <section id="world-services" className="mxs-w02__hero">
          <div ref={hostRef} className="mxs-w02__canvas" />

          <div className="mxs-container mxs-w02__overlay">
            <div className="mxs-w02__top-copy">
              <StudioBrandMark accent={world.accent} subtitle="Orbital Mission Control" />
              <h1 className="mxs-w02__title">We Build Beyond the Ordinary.</h1>
              <p className="mxs-w02__lead">
                M Experience Studio navigates the digital cosmos—click any orbiting service planet
                below to lock camera telemetry onto our capabilities.
              </p>
            </div>

            <div className="mxs-w02__console">
              <div className="mxs-w02__planet-tabs" role="tablist">
                {SERVICE_PLANETS.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={activeIdx === idx}
                    className={`mxs-w02__planet-btn ${activeIdx === idx ? 'is-active' : ''}`}
                    onClick={() => setActiveIdx(idx)}
                  >
                    <span style={{ color: p.color }}>{p.planet}</span>
                    <strong>{p.service}</strong>
                  </button>
                ))}
              </div>

              <div className="mxs-w02__telemetry-card">
                <span style={{ color: active.color, fontSize: '0.7rem', letterSpacing: '0.2em' }}>
                  ORBIT LOCKED · {active.planet}
                </span>
                <h3>{active.service}</h3>
                <p>{active.desc}</p>
              </div>
            </div>
          </div>
        </section>

        <WorldFooterSuite
          worldTitle="Orbital"
          accent={world.accent}
          approachKicker="MISSION CONTROL · LAUNCH SEQUENCE"
          approachTitle="How M Experience Studio Launches Digital Flagships"
          approachSteps={[
            {
              title: 'Pre-Flight Discovery',
              desc: 'Trajectory mapping, audience intelligence, and technical architecture tailored to your goals.',
            },
            {
              title: 'Propulsion & Engineering',
              desc: 'Three.js, React, GSAP, and high-efficiency frontend code built for zero-lag flight.',
            },
            {
              title: 'Orbital Deployment',
              desc: 'Cross-device verification, speed tuning, and smooth launch into production.',
            },
          ]}
          contactHeading="Ready for Liftoff with M Experience Studio?"
          onNavigatePath={onNavigatePath}
        />
      </div>
    </ExperienceShell>
  )
}
