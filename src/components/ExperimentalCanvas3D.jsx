import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Lightweight sculptural Three.js WebGL backdrop for the Experimental Film Sequence.
 * Renders a floating optical cinema lens ring system, a curved translucent film ribbon,
 * and drifting atmospheric tungsten & violet dust particles.
 * Automatically pauses rendering when off-screen for zero idle GPU overhead.
 */
export default function ExperimentalCanvas3D({ activeAct }) {
  const hostRef = useRef(null)
  const actRef = useRef(activeAct)

  useEffect(() => {
    actRef.current = activeAct
  }, [activeAct])

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
    } catch {
      return
    }

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      42,
      Math.max(1, host.clientWidth) / Math.max(1, host.clientHeight),
      0.1,
      100
    )
    camera.position.set(0, 0, 7.6)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.setSize(host.clientWidth, host.clientHeight)
    host.appendChild(renderer.domElement)

    // Lighting — Warm tungsten key + dusty violet rim
    const ambient = new THREE.AmbientLight(0xffffff, 0.5)
    scene.add(ambient)

    const amberLight = new THREE.PointLight(0xd6a77a, 14, 24)
    amberLight.position.set(4.5, 3.2, 4.5)
    scene.add(amberLight)

    const violetLight = new THREE.PointLight(0xa9a4c8, 11, 24)
    violetLight.position.set(-4.5, -2.5, 3.8)
    scene.add(violetLight)

    // Sculptural 3D Cinema Camera Lens Assembly
    const rig = new THREE.Group()
    scene.add(rig)

    const outerBarrel = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.045, 24, 96),
      new THREE.MeshStandardMaterial({
        color: 0xd6a77a,
        metalness: 0.78,
        roughness: 0.25,
      })
    )
    rig.add(outerBarrel)

    const innerAperture = new THREE.Mesh(
      new THREE.TorusGeometry(1.5, 0.025, 20, 80),
      new THREE.MeshStandardMaterial({
        color: 0xa9a4c8,
        metalness: 0.65,
        roughness: 0.3,
      })
    )
    innerAperture.rotation.x = 0.4
    rig.add(innerAperture)

    const opticalGlass = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.92, 1),
      new THREE.MeshStandardMaterial({
        color: 0x18171c,
        metalness: 0.85,
        roughness: 0.14,
        wireframe: true,
        transparent: true,
        opacity: 0.45,
      })
    )
    rig.add(opticalGlass)

    // Floating Curved Film Frames Orbiting in 3D Space
    const framesGroup = new THREE.Group()
    const frameGeo = new THREE.PlaneGeometry(0.85, 0.52)
    for (let i = 0; i < 8; i += 1) {
      const angle = (i / 8) * Math.PI * 2
      const mat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0xd6a77a : 0xa9a4c8,
        roughness: 0.4,
        metalness: 0.3,
        transparent: true,
        opacity: 0.16,
        side: THREE.DoubleSide,
      })
      const plate = new THREE.Mesh(frameGeo, mat)
      plate.position.set(Math.cos(angle) * 3.15, Math.sin(angle) * 1.45, Math.sin(angle * 2) * 0.9)
      plate.rotation.y = -angle + Math.PI / 2
      framesGroup.add(plate)
    }
    rig.add(framesGroup)

    // Atmospheric Film Dust Particles
    const particleCount = 150
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 14
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8.5
      positions[i * 3 + 2] = (Math.random() - 0.5) * 7
    }
    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const particleMat = new THREE.PointsMaterial({
      color: 0xd6a77a,
      size: 0.045,
      transparent: true,
      opacity: 0.55,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // Pointer Parallax
    let pointerX = 0
    let pointerY = 0
    const onPointerMove = (e) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 0.7
      pointerY = (e.clientY / window.innerHeight - 0.5) * 0.5
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    // Visibility-gated RAF loop
    let isVisible = true
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.05 }
    )
    observer.observe(host)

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
      if (!isVisible) return

      const t = clock.getElapsedTime()
      const actOffset = actRef.current * 0.85

      rig.rotation.y += (pointerX + actOffset * 0.55 - rig.rotation.y) * 0.04
      rig.rotation.x += (-pointerY * 0.65 - rig.rotation.x) * 0.04
      outerBarrel.rotation.z = t * 0.14
      innerAperture.rotation.z = -t * 0.24
      opticalGlass.rotation.y = t * 0.3
      opticalGlass.rotation.x = t * 0.18
      framesGroup.rotation.y = t * 0.16 + actOffset
      framesGroup.rotation.z = Math.sin(t * 0.35) * 0.12
      particles.rotation.y = t * 0.03

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', onResize)
      particleGeo.dispose()
      particleMat.dispose()
      frameGeo.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={hostRef} className="experimental__canvas-wrap" aria-hidden="true" />
}
