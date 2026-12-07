import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { Layers, RotateCw, Sparkles } from 'lucide-react'
import ExperienceShell from '../components/ExperienceShell'
import { getExperienceBySlug } from '../samplesData'

const FINISHES = [
  { id: 'obsidian', label: 'Obsidian Titanium', body: 0x1a1f28, accent: 0x78c5ff, ring: 0xd6a77a },
  { id: 'bronze', label: 'Burnished Bronze', body: 0x3a2b24, accent: 0xf0be86, ring: 0xe6a66a },
  { id: 'lunar', label: 'Lunar Silver', body: 0x9aa4b2, accent: 0x8be2ff, ring: 0xffffff },
]

const HOTSPOTS = [
  {
    id: 'dome',
    label: '01 · Acoustic Crystal Dome',
    desc: 'Machined borosilicate dome dispersing 360° spatial acoustics with zero phase distortion.',
    rotY: 0.25,
    rotX: 0.35,
  },
  {
    id: 'coil',
    label: '02 · Copper Flux Ring',
    desc: 'Dual-wound resonance coil delivering effortless sub-bass clarity down to 22 Hz.',
    rotY: 1.4,
    rotX: 0.1,
  },
  {
    id: 'chassis',
    label: '03 · Grade-5 Titanium Shell',
    desc: 'Single-billet CNC-milled enclosure damped internally for acoustic silence.',
    rotY: 2.6,
    rotX: -0.15,
  },
  {
    id: 'core',
    label: '04 · Neural DSP Base',
    desc: 'Real-time room calibration sampling acoustic reflections 48,000 times per second.',
    rotY: 4.1,
    rotX: -0.3,
  },
]

const SPECS = [
  { k: 'Architecture', v: '360° Spatial Acoustic Monolith' },
  { k: 'Chassis', v: 'CNC Grade-5 Anodized Titanium' },
  { k: 'Frequency Response', v: '22 Hz – 40,000 Hz (±1.2 dB)' },
  { k: 'Amplification', v: '640W Tri-Amplified Class-D Array' },
  { k: 'Weight', v: '4.2 kg Solid Billet Core' },
  { k: 'Connectivity', v: 'Wi-Fi 7, AirPlay, Ultra-Low Latency Optical' },
]

export default function Exp02Object001({ onNavigatePath }) {
  const experience = getExperienceBySlug('object-001')
  const canvasHostRef = useRef(null)
  const [exploded, setExploded] = useState(false)
  const [finishIdx, setFinishIdx] = useState(0)
  const [activeHotspot, setActiveHotspot] = useState(HOTSPOTS[0])
  const [autoSpin, setAutoSpin] = useState(true)

  const stateRef = useRef({ exploded, finishIdx, targetRotY: 0.25, targetRotX: 0.25, autoSpin })

  useEffect(() => {
    stateRef.current.exploded = exploded
    stateRef.current.finishIdx = finishIdx
    stateRef.current.autoSpin = autoSpin
  }, [exploded, finishIdx, autoSpin])

  const selectHotspot = (spot) => {
    setActiveHotspot(spot)
    setAutoSpin(false)
    stateRef.current.targetRotY = spot.rotY
    stateRef.current.targetRotX = spot.rotX
  }

  useEffect(() => {
    const host = canvasHostRef.current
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
    camera.position.set(0, 0.35, 6.8)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(host.clientWidth, host.clientHeight)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    host.appendChild(renderer.domElement)

    // Controlled Studio Lighting Rig
    scene.add(new THREE.AmbientLight(0xdce8ff, 0.65))
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4)
    keyLight.position.set(5, 6, 5)
    scene.add(keyLight)

    const rimLight = new THREE.PointLight(0x78c5ff, 18, 22)
    rimLight.position.set(-4.5, 2.2, -2.5)
    scene.add(rimLight)

    const warmLight = new THREE.PointLight(0xd6a77a, 14, 20)
    warmLight.position.set(3.5, -2.5, 3)
    scene.add(warmLight)

    // Sculpted 6-Layer Flagship 3D Product
    const product = new THREE.Group()
    scene.add(product)

    const bodyMat = new THREE.MeshStandardMaterial({
      color: FINISHES[0].body,
      metalness: 0.88,
      roughness: 0.24,
    })
    const accentMat = new THREE.MeshStandardMaterial({
      color: FINISHES[0].ring,
      metalness: 0.92,
      roughness: 0.18,
    })
    const glowMat = new THREE.MeshStandardMaterial({
      color: FINISHES[0].accent,
      emissive: FINISHES[0].accent,
      emissiveIntensity: 1.5,
      roughness: 0.2,
    })
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xd8ecff,
      metalness: 0.1,
      roughness: 0.08,
      transmission: 0.72,
      transparent: true,
      opacity: 0.85,
    })

    const layers = []

    const basePlate = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.32, 0.28, 64), bodyMat)
    basePlate.userData = { restY: -1.35, explodeY: -2.45 }
    layers.push(basePlate)

    const dspCore = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.34, 48), accentMat)
    dspCore.userData = { restY: -0.92, explodeY: -1.55 }
    layers.push(dspCore)

    const lowerShell = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.15, 0.9, 64), bodyMat)
    lowerShell.userData = { restY: -0.22, explodeY: -0.45 }
    layers.push(lowerShell)

    const fluxRing = new THREE.Mesh(new THREE.TorusGeometry(1.14, 0.065, 24, 96), glowMat)
    fluxRing.rotation.x = Math.PI / 2
    fluxRing.userData = { restY: 0.35, explodeY: 0.55 }
    layers.push(fluxRing)

    const upperShell = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 1.12, 0.65, 64), bodyMat)
    upperShell.userData = { restY: 0.82, explodeY: 1.45 }
    layers.push(upperShell)

    const crystalDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.86, 48, 32, 0, Math.PI * 2, 0, Math.PI / 2),
      glassMat
    )
    crystalDome.userData = { restY: 1.12, explodeY: 2.35 }
    layers.push(crystalDome)

    layers.forEach((mesh) => {
      mesh.position.y = mesh.userData.restY
      product.add(mesh)
    })

    // Subtle floating orbital measurement ring
    const orbitRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.008, 12, 100),
      new THREE.MeshBasicMaterial({ color: 0x78c5ff, transparent: true, opacity: 0.35 })
    )
    orbitRing.rotation.x = Math.PI / 2.25
    scene.add(orbitRing)

    // Pointer & Scroll interaction
    let pointerX = 0
    let pointerY = 0
    let dragging = false
    let prevX = 0
    let prevY = 0

    const onDown = (e) => {
      dragging = true
      prevX = e.clientX
      prevY = e.clientY
      stateRef.current.autoSpin = false
    }
    const onMove = (e) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 0.4
      pointerY = (e.clientY / window.innerHeight - 0.5) * 0.35
      if (dragging) {
        stateRef.current.targetRotY += (e.clientX - prevX) * 0.01
        stateRef.current.targetRotX = Math.max(
          -0.8,
          Math.min(0.8, stateRef.current.targetRotX + (e.clientY - prevY) * 0.008)
        )
        prevX = e.clientX
        prevY = e.clientY
      }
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
    const clock = new THREE.Clock()

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()
      const s = stateRef.current
      const fin = FINISHES[s.finishIdx]

      bodyMat.color.lerp(new THREE.Color(fin.body), 0.08)
      accentMat.color.lerp(new THREE.Color(fin.ring), 0.08)
      glowMat.color.lerp(new THREE.Color(fin.accent), 0.08)
      glowMat.emissive.lerp(new THREE.Color(fin.accent), 0.08)
      rimLight.color.lerp(new THREE.Color(fin.accent), 0.08)

      if (s.autoSpin) {
        s.targetRotY += 0.0045
      }

      const scrollFactor = Math.min(1, window.scrollY / 700)
      product.rotation.y += (s.targetRotY + pointerX + scrollFactor * 1.4 - product.rotation.y) * 0.07
      product.rotation.x += (s.targetRotX + pointerY * 0.6 - product.rotation.x) * 0.07
      product.position.y = Math.sin(t * 1.4) * 0.08

      layers.forEach((mesh) => {
        const goalY = s.exploded ? mesh.userData.explodeY : mesh.userData.restY
        mesh.position.y += (goalY - mesh.position.y) * 0.08
      })

      orbitRing.rotation.z = t * 0.18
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
      <div className="mxs-exp02">
        <section className="mxs-exp02__hero">
          <div className="mxs-container mxs-exp02__layout">
            <div className="mxs-exp02__copy">
              <span className="mxs-exp02__kicker">
                <Sparkles size={13} /> FLAGSHIP ACOUSTIC ARCHITECTURE
              </span>
              <h1 className="mxs-exp02__title">OBJECT 001</h1>
              <p className="mxs-exp02__lead">
                Machined from a solid billet of Grade-5 titanium. Engineered to dissolve the
                boundary between sculpture and pure spatial sound. Drag to orbit, or trigger
                Exploded View to inspect all six acoustic layers.
              </p>

              {/* Controls */}
              <div className="mxs-exp02__controls">
                <button
                  type="button"
                  className={`mxs-exp02__btn ${exploded ? 'is-active' : ''}`}
                  onClick={() => setExploded((v) => !v)}
                >
                  <Layers size={15} />
                  <span>{exploded ? 'Assemble Monolith' : 'Exploded View'}</span>
                </button>
                <button
                  type="button"
                  className="mxs-exp02__btn"
                  onClick={() => setAutoSpin((v) => !v)}
                >
                  <RotateCw size={15} />
                  <span>{autoSpin ? 'Pause Orbit' : 'Resume Orbit'}</span>
                </button>
              </div>

              {/* Finish Switcher */}
              <div className="mxs-exp02__finishes">
                <span className="mxs-exp02__mini-label">Material Finish</span>
                <div className="mxs-exp02__finish-row">
                  {FINISHES.map((fin, idx) => (
                    <button
                      key={fin.id}
                      type="button"
                      className={`mxs-exp02__finish-pill ${finishIdx === idx ? 'is-active' : ''}`}
                      onClick={() => setFinishIdx(idx)}
                    >
                      {fin.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interactive Product Hotspots */}
              <div className="mxs-exp02__hotspots">
                <span className="mxs-exp02__mini-label">Interactive Components</span>
                <div className="mxs-exp02__hotspot-grid">
                  {HOTSPOTS.map((spot) => (
                    <button
                      key={spot.id}
                      type="button"
                      className={`mxs-exp02__hotspot-btn ${activeHotspot.id === spot.id ? 'is-active' : ''}`}
                      onClick={() => selectHotspot(spot)}
                    >
                      {spot.label}
                    </button>
                  ))}
                </div>
                <div className="mxs-exp02__hotspot-card">
                  <strong>{activeHotspot.label}</strong>
                  <p>{activeHotspot.desc}</p>
                </div>
              </div>
            </div>

            {/* Interactive Three.js 3D Stage */}
            <div className="mxs-exp02__stage">
              <div ref={canvasHostRef} className="mxs-exp02__canvas" />
              <div className="mxs-exp02__stage-hint">
                DRAG TO ROTATE 360° · SCROLL TO INSPECT · REAL-TIME THREE.JS
              </div>
            </div>
          </div>
        </section>

        {/* Precision Specification Matrix */}
        <section className="mxs-exp02__specs">
          <div className="mxs-container">
            <span className="mxs-exp02__kicker">TECHNICAL SPECIFICATIONS</span>
            <div className="mxs-exp02__spec-grid">
              {SPECS.map((item) => (
                <div key={item.k} className="mxs-exp02__spec-row">
                  <span>{item.k}</span>
                  <strong>{item.v}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </ExperienceShell>
  )
}
