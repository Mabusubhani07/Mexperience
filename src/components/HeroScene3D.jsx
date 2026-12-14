import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

/**
 * Interactive Real-Time Three.js 3D Sculptural Centerpiece for the Maab Tech Studio Hero.
 * Sculpted PBR architectural forms in Deep Navy (#1F2E5C), Crisp White (#FFFFFF),
 * Sky (#8FC3E6), and Mustard Gold (#E0A93B) floating over the Terracotta studio stage.
 */
export default function HeroScene3D() {
  const mountRef = useRef(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    let width = container.clientWidth || window.innerWidth
    let height = container.clientHeight || window.innerHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100)
    camera.position.set(0, 0.2, 9.2)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.setSize(width, height)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.08
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    container.appendChild(renderer.domElement)

    // Warm Architectural Studio Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 1.15)
    scene.add(ambient)

    const hemi = new THREE.HemisphereLight(0xffffff, 0xe27657, 0.72)
    scene.add(hemi)

    const keyLight = new THREE.DirectionalLight(0xfff9f2, 1.85)
    keyLight.position.set(5, 7, 6)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.set(1024, 1024)
    keyLight.shadow.bias = -0.0005
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(0x8fc3e6, 1.15)
    rimLight.position.set(-6, -2, 4)
    scene.add(rimLight)

    const warmBounce = new THREE.PointLight(0xffcbb8, 1.4, 18)
    warmBounce.position.set(2, -4, 3)
    scene.add(warmBounce)

    // Shared Tactile PBR Materials
    const matNavy = new THREE.MeshPhysicalMaterial({
      color: 0x1f2e5c,
      roughness: 0.26,
      metalness: 0.14,
      clearcoat: 0.55,
      clearcoatRoughness: 0.22,
    })

    const matWhite = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.22,
      metalness: 0.04,
      clearcoat: 0.45,
      clearcoatRoughness: 0.18,
    })

    const matSky = new THREE.MeshPhysicalMaterial({
      color: 0x8fc3e6,
      roughness: 0.24,
      metalness: 0.08,
      clearcoat: 0.5,
    })

    const matGold = new THREE.MeshPhysicalMaterial({
      color: 0xe0a93b,
      roughness: 0.28,
      metalness: 0.52,
      clearcoat: 0.4,
    })

    const matGlass = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.12,
      metalness: 0.05,
      transmission: 0.48,
      opacity: 0.82,
      transparent: true,
      ior: 1.4,
    })

    // Master Sculptural Assembly Group (offset right on desktop)
    const sculpture = new THREE.Group()
    const updateSculptureAnchor = () => {
      const isDesktop = width >= 1024
      sculpture.position.set(isDesktop ? 2.15 : 0, isDesktop ? 0.05 : -0.35, 0)
      sculpture.scale.setScalar(isDesktop ? 1.0 : 0.78)
    }
    updateSculptureAnchor()
    scene.add(sculpture)

    // 1. Central Deep Navy Rounded Architectural Monolith
    const geoCore = new RoundedBoxGeometry(1.75, 2.2, 1.15, 6, 0.26)
    const coreMesh = new THREE.Mesh(geoCore, matNavy)
    coreMesh.castShadow = true
    coreMesh.receiveShadow = true
    sculpture.add(coreMesh)

    // 2. Crisp White Inset Architectural Frame Slab
    const geoSlab = new RoundedBoxGeometry(2.15, 0.42, 1.5, 5, 0.14)
    const slabMesh = new THREE.Mesh(geoSlab, matWhite)
    slabMesh.position.set(0, -0.58, 0.22)
    slabMesh.rotation.z = -0.14
    slabMesh.castShadow = true
    slabMesh.receiveShadow = true
    sculpture.add(slabMesh)

    // 3. Sculpted Ceramic White Orbital Torus Ring
    const geoRing = new THREE.TorusGeometry(2.05, 0.11, 28, 96)
    const ringMesh = new THREE.Mesh(geoRing, matWhite)
    ringMesh.rotation.set(1.12, 0.42, 0.18)
    ringMesh.castShadow = true
    sculpture.add(ringMesh)

    // 4. Secondary Frosted Glass Ring
    const geoRing2 = new THREE.TorusGeometry(2.48, 0.055, 20, 88)
    const ring2Mesh = new THREE.Mesh(geoRing2, matGlass)
    ring2Mesh.rotation.set(-0.88, -0.45, 0.35)
    sculpture.add(ring2Mesh)

    // 5. Floating Tactile Satellite Modules (Sky, Gold, White, Navy)
    const geoCapsule = new THREE.CapsuleGeometry(0.28, 0.68, 12, 24)
    const skyCapsule = new THREE.Mesh(geoCapsule, matSky)
    skyCapsule.position.set(1.55, 1.15, 0.65)
    skyCapsule.rotation.set(0.5, 0.2, -0.6)
    skyCapsule.castShadow = true
    sculpture.add(skyCapsule)

    const geoSphere = new THREE.SphereGeometry(0.42, 32, 32)
    const goldSphere = new THREE.Mesh(geoSphere, matGold)
    goldSphere.position.set(-1.45, 0.92, 0.82)
    goldSphere.castShadow = true
    sculpture.add(goldSphere)

    const geoCubeSmall = new RoundedBoxGeometry(0.68, 0.68, 0.68, 5, 0.14)
    const whiteCube = new THREE.Mesh(geoCubeSmall, matWhite)
    whiteCube.position.set(1.42, -1.18, 0.72)
    whiteCube.rotation.set(0.45, 0.65, 0.2)
    whiteCube.castShadow = true
    sculpture.add(whiteCube)

    const geoPillSmall = new THREE.SphereGeometry(0.24, 24, 24)
    const navyOrb = new THREE.Mesh(geoPillSmall, matNavy)
    navyOrb.position.set(-1.52, -1.05, -0.25)
    sculpture.add(navyOrb)

    // Interactive Cursor Spring + Click Spin Impulse
    const target = { rx: 0, ry: 0 }
    let spinImpulse = 0
    let isVisible = true

    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2
      const ny = (e.clientY / window.innerHeight - 0.5) * 2
      target.ry = nx * 0.52
      target.rx = ny * 0.34
    }

    const onPointerDown = () => {
      spinImpulse += 0.22
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    container.addEventListener('pointerdown', onPointerDown)

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.02 }
    )
    observer.observe(container)

    const onResize = () => {
      width = container.clientWidth || window.innerWidth
      height = container.clientHeight || window.innerHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
      renderer.setSize(width, height)
      updateSculptureAnchor()
    }
    window.addEventListener('resize', onResize)

    let rafId = 0
    let extraRotY = 0
    const t0 = performance.now()

    const animate = (now) => {
      rafId = requestAnimationFrame(animate)
      if (!isVisible) return

      const t = (now - t0) * 0.001
      spinImpulse *= 0.94
      extraRotY += spinImpulse

      // Smooth spring tilt toward cursor + gentle idle motion
      sculpture.rotation.y += (target.ry + Math.sin(t * 0.45) * 0.18 + extraRotY - sculpture.rotation.y) * 0.06
      sculpture.rotation.x += (target.rx + Math.cos(t * 0.38) * 0.08 - sculpture.rotation.x) * 0.06
      sculpture.position.y = (width >= 1024 ? 0.05 : -0.35) + Math.sin(t * 1.05) * 0.12

      // Independent organic counter-motion for rings & satellites
      coreMesh.rotation.y = Math.sin(t * 0.5) * 0.14
      ringMesh.rotation.z = 0.18 + t * 0.28
      ring2Mesh.rotation.z = 0.35 - t * 0.22
      skyCapsule.position.y = 1.15 + Math.sin(t * 1.4) * 0.14
      skyCapsule.rotation.x = 0.5 + t * 0.32
      goldSphere.position.y = 0.92 + Math.cos(t * 1.25 + 0.8) * 0.16
      whiteCube.position.y = -1.18 + Math.sin(t * 1.35 + 1.6) * 0.14
      whiteCube.rotation.y = 0.65 + t * 0.38
      navyOrb.position.y = -1.05 + Math.cos(t * 1.15) * 0.12

      renderer.render(scene, camera)
    }

    rafId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointerMove)
      container.removeEventListener('pointerdown', onPointerDown)
      geoCore.dispose()
      geoSlab.dispose()
      geoRing.dispose()
      geoRing2.dispose()
      geoCapsule.dispose()
      geoSphere.dispose()
      geoCubeSmall.dispose()
      geoPillSmall.dispose()
      matNavy.dispose()
      matWhite.dispose()
      matSky.dispose()
      matGold.dispose()
      matGlass.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={mountRef} className="hero-3d__canvas-wrap" aria-hidden="true" />
}
