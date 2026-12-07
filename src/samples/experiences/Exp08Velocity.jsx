import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { Gauge, Sun } from 'lucide-react'
import ExperienceShell from '../components/ExperienceShell'
import { getExperienceBySlug } from '../samplesData'

const LIGHT_MODES = [
  { id: 'showroom', label: 'Studio White', key: 0xffffff, rim: 0xe85332, bg: '#0b0c10' },
  { id: 'sunset', label: 'Sunset Amber', key: 0xffb878, rim: 0xff5a36, bg: '#160d0b' },
  { id: 'wind', label: 'Wind Tunnel', key: 0x8be4ff, rim: 0x3b82f6, bg: '#08111a' },
  { id: 'night', label: 'Night Track', key: 0xd0d8ff, rim: 0xff2244, bg: '#09090e' },
]

const DRIVE_MODES = [
  { id: 'gt', name: 'Grand Tour', power: '740 PS', accel: '2.9 s', top: '325 km/h', aero: 'Low Drag' },
  { id: 'track', name: 'Track', power: '890 PS', accel: '2.4 s', top: '348 km/h', aero: 'Active +280 kg' },
  { id: 'apex', name: 'Apex Overboost', power: '1,020 PS', accel: '2.1 s', top: '364 km/h', aero: 'Max +410 kg' },
]

export default function Exp08Velocity({ onNavigatePath }) {
  const experience = getExperienceBySlug('velocity')
  const hostRef = useRef(null)
  const [lightIdx, setLightIdx] = useState(0)
  const [driveMode, setDriveMode] = useState(DRIVE_MODES[1])
  const lightRef = useRef(0)

  useEffect(() => {
    lightRef.current = lightIdx
  }, [lightIdx])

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
    camera.position.set(5.4, 1.9, 5.8)
    camera.lookAt(0, 0.35, 0)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(host.clientWidth, host.clientHeight)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.25
    host.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0xffffff, 0.45))
    const overhead = new THREE.DirectionalLight(0xffffff, 2.6)
    overhead.position.set(2, 8, 4)
    scene.add(overhead)

    const rim = new THREE.PointLight(0xe85332, 22, 24)
    rim.position.set(-5, 2.5, -3)
    scene.add(rim)

    // Showroom Turntable Platform
    const stageGroup = new THREE.Group()
    scene.add(stageGroup)

    const turntable = new THREE.Mesh(
      new THREE.CylinderGeometry(3.4, 3.6, 0.14, 72),
      new THREE.MeshStandardMaterial({ color: 0x151820, metalness: 0.75, roughness: 0.25 })
    )
    turntable.position.y = -0.1
    stageGroup.add(turntable)

    const ringGlow = new THREE.Mesh(
      new THREE.TorusGeometry(3.42, 0.025, 16, 96),
      new THREE.MeshStandardMaterial({ color: 0xe85332, emissive: 0xe85332, emissiveIntensity: 1.8 })
    )
    ringGlow.rotation.x = Math.PI / 2
    ringGlow.position.y = -0.02
    stageGroup.add(ringGlow)

    // Sculptural Low-Slung Aerodynamic Hyper-GT Silhouette
    const car = new THREE.Group()
    stageGroup.add(car)

    const paintMat = new THREE.MeshStandardMaterial({
      color: 0x1b202b,
      metalness: 0.92,
      roughness: 0.16,
    })
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x0b0f17,
      metalness: 0.95,
      roughness: 0.06,
    })
    const tailMat = new THREE.MeshStandardMaterial({
      color: 0xff2a2a,
      emissive: 0xff2222,
      emissiveIntensity: 2.6,
    })
    const headMat = new THREE.MeshStandardMaterial({
      color: 0xe6f4ff,
      emissive: 0xbadcff,
      emissiveIntensity: 2.2,
    })

    // Main lower sculpted chassis
    const body = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.52, 1.92), paintMat)
    body.position.set(0, 0.52, 0)
    car.add(body)

    // Tapered front nose
    const nose = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.34, 1.8), paintMat)
    nose.position.set(2.2, 0.42, 0)
    nose.rotation.z = -0.16
    car.add(nose)

    // Teardrop cabin canopy
    const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.95, 32, 24), glassMat)
    canopy.scale.set(1.75, 0.62, 0.88)
    canopy.position.set(-0.1, 0.88, 0)
    car.add(canopy)

    // Active rear aero wing
    const wing = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.06, 1.95), paintMat)
    wing.position.set(-2.05, 1.04, 0)
    wing.rotation.z = 0.12
    car.add(wing)

    // Full-width LED tail light bar & twin front blades
    const tailBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 1.76), tailMat)
    tailBar.position.set(-2.22, 0.66, 0)
    car.add(tailBar)

    const headLeft = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, 0.45), headMat)
    headLeft.position.set(2.84, 0.44, 0.56)
    car.add(headLeft)
    const headRight = headLeft.clone()
    headRight.position.z = -0.56
    car.add(headRight)

    // 4 Alloy Wheels
    const wheelGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.28, 32)
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x101114, roughness: 0.78 })
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.9, roughness: 0.2 })
    const wheelPositions = [
      [1.42, 0.38, 0.94],
      [1.42, 0.38, -0.94],
      [-1.38, 0.38, 0.94],
      [-1.38, 0.38, -0.94],
    ]
    wheelPositions.forEach(([x, y, z]) => {
      const wGroup = new THREE.Group()
      const tire = new THREE.Mesh(wheelGeo, tireMat)
      tire.rotation.x = Math.PI / 2
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.3, 16), rimMat)
      hub.rotation.x = Math.PI / 2
      wGroup.add(tire, hub)
      wGroup.position.set(x, y, z)
      car.add(wGroup)
    })

    // Interactive Drag Rotation
    let dragging = false
    let prevX = 0
    let targetRotY = -0.55

    const onDown = (e) => {
      dragging = true
      prevX = e.clientX
    }
    const onMove = (e) => {
      if (!dragging) return
      targetRotY += (e.clientX - prevX) * 0.01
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
      const w = Math.max(1, host.clientWidth)
      const h = Math.max(1, host.clientHeight)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    let rafId = 0
    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const lm = LIGHT_MODES[lightRef.current]
      overhead.color.lerp(new THREE.Color(lm.key), 0.08)
      rim.color.lerp(new THREE.Color(lm.rim), 0.08)
      ringGlow.material.color.lerp(new THREE.Color(lm.rim), 0.08)
      ringGlow.material.emissive.lerp(new THREE.Color(lm.rim), 0.08)

      if (!dragging) targetRotY += 0.004
      stageGroup.rotation.y += (targetRotY - stageGroup.rotation.y) * 0.08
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
    <ExperienceShell experience={experience} onNavigatePath={onNavigatePath}>
      <div className="mxs-exp08" style={{ background: LIGHT_MODES[lightIdx].bg }}>
        <section className="mxs-exp08__hero">
          <div className="mxs-container mxs-exp08__grid">
            <div className="mxs-exp08__copy">
              <span className="mxs-exp08__kicker">
                <Gauge size={14} /> VELOCITY V12 HYBRID · FLAGSHIP REVEAL
              </span>
              <h1 className="mxs-exp08__title">VELOCITY GT</h1>
              <p className="mxs-exp08__lead">
                Sculpted entirely by airflow. Drag the 3D showroom turntable to inspect the
                aerodynamic profile and switch studio lighting rigs in real time.
              </p>

              {/* Studio Lighting Switcher */}
              <div className="mxs-exp08__group">
                <span className="mxs-exp08__label">
                  <Sun size={13} /> STUDIO LIGHTING RIG
                </span>
                <div className="mxs-exp08__pills">
                  {LIGHT_MODES.map((m, idx) => (
                    <button
                      key={m.id}
                      type="button"
                      className={`mxs-exp08__pill ${lightIdx === idx ? 'is-active' : ''}`}
                      onClick={() => setLightIdx(idx)}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Drive Mode Selector */}
              <div className="mxs-exp08__group">
                <span className="mxs-exp08__label">DRIVE MODE TELEMETRY</span>
                <div className="mxs-exp08__pills">
                  {DRIVE_MODES.map((dm) => (
                    <button
                      key={dm.id}
                      type="button"
                      className={`mxs-exp08__pill ${driveMode.id === dm.id ? 'is-active' : ''}`}
                      onClick={() => setDriveMode(dm)}
                    >
                      {dm.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Telemetry Spec Strip */}
              <div className="mxs-exp08__telemetry">
                <div>
                  <span>OUTPUT</span>
                  <strong>{driveMode.power}</strong>
                </div>
                <div>
                  <span>0–100 KM/H</span>
                  <strong>{driveMode.accel}</strong>
                </div>
                <div>
                  <span>TOP SPEED</span>
                  <strong>{driveMode.top}</strong>
                </div>
                <div>
                  <span>DOWNFORCE</span>
                  <strong>{driveMode.aero}</strong>
                </div>
              </div>
            </div>

            <div className="mxs-exp08__stage">
              <div ref={hostRef} className="mxs-exp08__canvas" />
              <div className="mxs-exp08__hint">DRAG HORIZONTALLY TO ROTATE 3D SHOWROOM TURNTABLE</div>
            </div>
          </div>
        </section>
      </div>
    </ExperienceShell>
  )
}
