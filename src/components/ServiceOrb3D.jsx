import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

/**
 * Interactive Three.js 3D Sculptural Stage for ServicesSection.
 * Smoothly transitions between 8 bespoke lit 3D PBR sculptures as the user switches capabilities.
 */
export default function ServiceOrb3D({ activeIndex = 0 }) {
  const mountRef = useRef(null)
  const activeIndexRef = useRef(activeIndex)

  useEffect(() => {
    activeIndexRef.current = activeIndex
  }, [activeIndex])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    let width = container.clientWidth || 420
    let height = container.clientHeight || 320

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60)
    camera.position.set(0, 0.1, 6.2)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.setSize(width, height)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    container.appendChild(renderer.domElement)

    // Studio Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 1.1))
    scene.add(new THREE.HemisphereLight(0xffffff, 0x1f2e5c, 0.7))

    const key = new THREE.DirectionalLight(0xfff7ee, 1.9)
    key.position.set(4, 6, 5)
    scene.add(key)

    const rim = new THREE.DirectionalLight(0x8fc3e6, 1.2)
    rim.position.set(-5, -3, 3)
    scene.add(rim)

    const matTerra = new THREE.MeshPhysicalMaterial({
      color: 0xe27657,
      roughness: 0.24,
      metalness: 0.12,
      clearcoat: 0.55,
    })
    const matWhite = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.2,
      metalness: 0.05,
      clearcoat: 0.5,
    })
    const matSky = new THREE.MeshPhysicalMaterial({
      color: 0x8fc3e6,
      roughness: 0.24,
      metalness: 0.1,
      clearcoat: 0.5,
    })
    const matGold = new THREE.MeshPhysicalMaterial({
      color: 0xe0a93b,
      roughness: 0.26,
      metalness: 0.55,
      clearcoat: 0.45,
    })

    const disposables = []
    const trackGeo = (g) => {
      disposables.push(g)
      return g
    }

    const groups = []

    // 0: Web Software — Layered Rounded Architectural Stack
    const g0 = new THREE.Group()
    const b1 = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(2.1, 0.44, 1.45, 5, 0.14)), matWhite)
    b1.position.y = -0.62
    const b2 = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.75, 0.44, 1.25, 5, 0.14)), matTerra)
    b2.position.set(0.14, 0, 0.1)
    const b3 = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.35, 0.44, 1.05, 5, 0.14)), matSky)
    b3.position.set(-0.12, 0.62, 0.18)
    g0.add(b1, b2, b3)
    groups.push(g0)

    // 1: Interactive 3D — Glossy Torus Knot
    const g1 = new THREE.Group()
    g1.add(
      new THREE.Mesh(trackGeo(new THREE.TorusKnotGeometry(1.05, 0.3, 128, 28)), matTerra),
      new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.72, 0.05, 16, 72)), matWhite)
    )
    groups.push(g1)

    // 2: Content Writing — Layered Sculptural Editorial Plates
    const g2 = new THREE.Group()
    for (let i = 0; i < 3; i++) {
      const plate = new THREE.Mesh(
        trackGeo(new RoundedBoxGeometry(1.55, 2.0, 0.14, 4, 0.06)),
        i === 1 ? matTerra : matWhite
      )
      plate.position.set((i - 1) * 0.28, (i - 1) * 0.12, (i - 1) * 0.34)
      plate.rotation.y = (i - 1) * 0.18
      g2.add(plate)
    }
    groups.push(g2)

    // 3: Video Editing — Concentric Cinema Reels & Core
    const g3 = new THREE.Group()
    const rOuter = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.32, 0.16, 24, 72)), matWhite)
    const rInner = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.86, 0.12, 20, 60)), matTerra)
    rInner.rotation.x = Math.PI / 3
    const core = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.4, 28, 28)), matGold)
    g3.add(rOuter, rInner, core)
    groups.push(g3)

    // 4: Short Film Scripts — Widescreen Cinema Frame & Floating Sphere
    const g4 = new THREE.Group()
    const frame = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(2.3, 1.25, 0.24, 5, 0.1)), matWhite)
    const lens = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.54, 32, 32)), matTerra)
    lens.position.z = 0.35
    g4.add(frame, lens)
    groups.push(g4)

    // 5: Books & Literary — Open Sculpted Twin Monolith Pages
    const g5 = new THREE.Group()
    const leftP = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.22, 1.78, 0.16, 4, 0.06)), matWhite)
    leftP.position.set(-0.62, 0, 0)
    leftP.rotation.y = 0.38
    const rightP = new THREE.Mesh(trackGeo(new RoundedBoxGeometry(1.22, 1.78, 0.16, 4, 0.06)), matSky)
    rightP.position.set(0.62, 0, 0)
    rightP.rotation.y = -0.38
    const spine = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.12, 0.12, 1.82, 20)), matTerra)
    g5.add(leftP, rightP, spine)
    groups.push(g5)

    // 6: Photography — Optical Multi-Ring Aperture
    const g6 = new THREE.Group()
    g6.add(
      new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.38, 0.14, 24, 72)), matSky),
      new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.95, 0.11, 20, 64)), matWhite),
      new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.55, 0)), matTerra)
    )
    groups.push(g6)

    // 7: Creative Direction — Sculptural Orbit Cluster
    const g7 = new THREE.Group()
    g7.add(new THREE.Mesh(trackGeo(new THREE.IcosahedronGeometry(0.85, 1)), matTerra))
    const sat1 = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.32, 24, 24)), matWhite)
    sat1.position.set(1.35, 0.65, 0.25)
    const sat2 = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.28, 24, 24)), matGold)
    sat2.position.set(-1.3, -0.55, 0.45)
    const sat3 = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.22, 0.45, 10, 20)), matSky)
    sat3.position.set(-0.2, 1.35, -0.3)
    g7.add(sat1, sat2, sat3)
    groups.push(g7)

    groups.forEach((g, idx) => {
      g.scale.setScalar(idx === activeIndexRef.current ? 1 : 0.001)
      g.visible = idx === activeIndexRef.current
      scene.add(g)
    })

    let isVisible = true
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.02 }
    )
    observer.observe(container)

    const onResize = () => {
      width = container.clientWidth || 420
      height = container.clientHeight || 320
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
      renderer.setSize(width, height)
    }
    window.addEventListener('resize', onResize)

    let rafId = 0
    const t0 = performance.now()

    const animate = (now) => {
      rafId = requestAnimationFrame(animate)
      if (!isVisible) return
      const t = (now - t0) * 0.001
      const currentIdx = activeIndexRef.current % groups.length

      for (let i = 0; i < groups.length; i++) {
        const g = groups[i]
        const targetScale = i === currentIdx ? 1 : 0.001
        const nextScale = g.scale.x + (targetScale - g.scale.x) * 0.14
        g.scale.setScalar(nextScale)
        g.visible = nextScale > 0.015
        if (g.visible) {
          g.rotation.y = t * 0.55 + i * 0.4
          g.rotation.x = Math.sin(t * 0.7 + i) * 0.22
          g.position.y = Math.sin(t * 1.15) * 0.08
        }
      }

      renderer.render(scene, camera)
    }

    rafId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener('resize', onResize)
      disposables.forEach((g) => g.dispose())
      matTerra.dispose()
      matWhite.dispose()
      matSky.dispose()
      matGold.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={mountRef} style={{ width: '100%', height: '100%' }} aria-hidden="true" />
}
