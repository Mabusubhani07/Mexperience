import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import ShowcaseHud from '../ShowcaseHud'

const CAUSTIC_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`

const CAUSTIC_FRAG = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uIntensity;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv * 2.0 - 1.0;
    vec2 m = (uMouse - 0.5) * 1.4;
    float d = length(uv - m);

    float w1 = sin(uv.x * 4.5 + uTime * 0.9 + cos(uv.y * 3.8 - uTime * 0.7));
    float w2 = cos(uv.y * 5.2 - uTime * 1.1 + sin(uv.x * 4.1 + uTime * 0.5));
    float caustic = pow(abs(w1 * w2), 2.4);

    // Chromatic prism shift across RGB channels
    float r = pow(abs(sin((uv.x + 0.03) * 5.0 + uTime) * w2), 2.2);
    float g = caustic;
    float b = pow(abs(sin((uv.x - 0.03) * 5.0 + uTime) * w2), 2.2);

    vec3 base = vec3(0.02, 0.03, 0.06);
    vec3 prism = vec3(r * 0.42, g * 0.62, b * 1.05) * (0.55 + uIntensity * 0.75);
    float halo = exp(-d * 2.4) * 0.65;
    vec3 goldFlare = vec3(0.96, 0.78, 0.45) * halo * 0.48;

    gl_FragColor = vec4(base + prism * 0.65 + goldFlare, 1.0);
  }
`

const LENS_SERIES = [
  {
    id: 'prism-01',
    code: 'AE-50 ANAMORPHIC',
    title: 'Mist & Dawn Glass',
    price: '₹3,85,000',
    img: '/media/india-taj-mist.webp',
    spec: 'T1.4 · 1.8× Squeeze · Hand-Coated Sapphire Element',
  },
  {
    id: 'prism-02',
    code: 'AE-85 ARCHIVAL',
    title: 'Library Amber Prime',
    price: '₹4,40,000',
    img: '/media/india-kolkata-library.webp',
    spec: 'T1.2 · Zero-Breathing Cine Mechanics · Titanium Barrel',
  },
  {
    id: 'prism-03',
    code: 'AE-24 HORIZON',
    title: 'Himalayan Wide Glass',
    price: '₹3,20,000',
    img: '/media/india-darjeeling-mist.webp',
    spec: 'T1.8 · Full-Frame VistaVision Coverage · Gold Flare',
  },
]

export default function Site02PrismOptics({ onNavigatePath }) {
  const mountRef = useRef(null)
  const mouseRef = useRef({ x: 0.5, y: 0.5 })
  const [activeLens, setActiveLens] = useState(0)
  const [prismBoost, setPrismBoost] = useState(1)
  const boostRef = useRef(1)

  useEffect(() => {
    boostRef.current = prismBoost
  }, [prismBoost])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(container.clientWidth, container.clientHeight)
    container.appendChild(renderer.domElement)

    // Pass 1: Full-screen GLSL Prismatic Caustics Shader
    const bgScene = new THREE.Scene()
    const bgCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uIntensity: { value: 1 },
    }
    const bgQuad = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        vertexShader: CAUSTIC_VERT,
        fragmentShader: CAUSTIC_FRAG,
        uniforms,
        depthWrite: false,
      })
    )
    bgScene.add(bgQuad)

    // Pass 2: Floating 3D Refractive Crystal Sculpture & Orbital Rings
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100)
    camera.position.z = 8.5

    const keyLight = new THREE.PointLight(0x60a5fa, 45, 30)
    keyLight.position.set(4, 3, 5)
    scene.add(keyLight)

    const warmLight = new THREE.PointLight(0xf5c869, 36, 30)
    warmLight.position.set(-4, -2, 4)
    scene.add(warmLight)

    const crystalGeo = new THREE.OctahedronGeometry(1.85, 0)
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xdbeafe,
      metalness: 0.15,
      roughness: 0.08,
      transmission: 0.85,
      thickness: 1.4,
      ior: 1.75,
      clearcoat: 1,
      wireframe: false,
    })
    const crystal = new THREE.Mesh(crystalGeo, crystalMat)
    scene.add(crystal)

    const wireGeo = new THREE.OctahedronGeometry(2.02, 0)
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x93c5fd,
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    })
    const wire = new THREE.Mesh(wireGeo, wireMat)
    scene.add(wire)

    const ringGeo = new THREE.TorusGeometry(3.15, 0.025, 16, 120)
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xf5c869, transparent: true, opacity: 0.55 })
    const ring = new THREE.Mesh(ringGeo, ringMat)
    ring.rotation.x = Math.PI * 0.35
    scene.add(ring)

    const onMove = (e) => {
      mouseRef.current = {
        x: e.clientX / Math.max(1, window.innerWidth),
        y: 1 - e.clientY / Math.max(1, window.innerHeight),
      }
    }
    const onResize = () => {
      if (!container) return
      camera.aspect = container.clientWidth / container.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(container.clientWidth, container.clientHeight)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('resize', onResize)

    renderer.autoClear = false
    let rafId = 0
    const startMs = performance.now()
    const animate = (now) => {
      const t = (now - startMs) / 1000
      uniforms.uTime.value = t
      uniforms.uMouse.value.lerp(new THREE.Vector2(mouseRef.current.x, mouseRef.current.y), 0.06)
      uniforms.uIntensity.value = boostRef.current

      crystal.rotation.y = t * 0.55 + (mouseRef.current.x - 0.5) * 1.4
      crystal.rotation.x = t * 0.3 + (mouseRef.current.y - 0.5) * 1.1
      wire.rotation.copy(crystal.rotation)
      ring.rotation.z = -t * 0.45
      ring.rotation.y = Math.sin(t * 0.6) * 0.4

      renderer.clear()
      renderer.render(bgScene, bgCam)
      renderer.clearDepth()
      renderer.render(scene, camera)
      rafId = requestAnimationFrame(animate)
    }
    rafId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', onResize)
      crystalGeo.dispose()
      crystalMat.dispose()
      wireGeo.dispose()
      wireMat.dispose()
      ringGeo.dispose()
      ringMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  const current = LENS_SERIES[activeLens]

  return (
    <div className="mxv-root">
      <ShowcaseHud
        activeSlug="prism-optics"
        onNavigatePath={onNavigatePath}
        extraRight={
          <button
            type="button"
            className="mxv-pill"
            onClick={() => setPrismBoost((v) => (v === 1 ? 1.8 : 1))}
          >
            <Sparkles size={13} aria-hidden="true" />
            <span>{prismBoost > 1 ? 'Caustics: Overdrive' : 'Boost Caustics'}</span>
          </button>
        }
      />

      {/* Full-Viewport Live GLSL + 3D Refractive Crystal Hero */}
      <section style={{ position: 'relative', minHeight: '100vh', display: 'grid', placeItems: 'center', overflow: 'hidden' }}>
        <div ref={mountRef} style={{ position: 'absolute', inset: 0, zIndex: 1 }} aria-hidden="true" />
        <div
          style={{
            position: 'relative',
            zIndex: 5,
            textAlign: 'center',
            padding: '6rem 1.5rem 4rem',
            maxWidth: 920,
            pointerEvents: 'none',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              fontFamily: '"Space Grotesk", sans-serif',
              fontSize: '0.76rem',
              letterSpacing: '0.26em',
              color: '#93c5fd',
              marginBottom: '1rem',
            }}
          >
            REAL-TIME GLSL CAUSTICS · MOVE CURSOR TO BEND LIGHT
          </span>
          <h1
            className="mxv-serif-gold"
            style={{
              margin: 0,
              fontSize: 'clamp(2.5rem, 6.2vw, 5.4rem)',
              letterSpacing: '0.14em',
              lineHeight: 1.05,
            }}
          >
            AETHERIA OPTICS
          </h1>
          <p
            style={{
              margin: '1.25rem auto 0',
              maxWidth: '54ch',
              color: 'rgba(226, 232, 240, 0.85)',
              fontSize: '1.05rem',
              lineHeight: 1.65,
            }}
          >
            Bespoke Indian cinema glass engineered for velvet mist dispersion, controlled golden flare, and liquid low-light bokeh.
          </p>
        </div>
      </section>

      {/* Interactive Optical Glass Inspection Deck */}
      <section
        style={{
          position: 'relative',
          zIndex: 10,
          background: 'linear-gradient(180deg, rgba(5,6,9,0.92) 0%, #06080f 100%)',
          padding: '5rem 1.75rem 6rem',
          borderTop: '1px solid rgba(96, 165, 250, 0.2)',
        }}
      >
        <div style={{ maxWidth: 1240, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.25rem', marginBottom: '2.5rem' }}>
            <div>
              <span style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '0.74rem', letterSpacing: '0.18em', color: '#60a5fa' }}>
                OPTICAL SERIES · DEMO COMMISSIONS IN INR (₹)
              </span>
              <h2 style={{ margin: '0.4rem 0 0', fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.9rem, 3.5vw, 3rem)' }}>
                Three Signature Cinema Primes
              </h2>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {LENS_SERIES.map((lens, idx) => (
                <button
                  key={lens.id}
                  type="button"
                  className={`mxv-pill ${activeLens === idx ? 'mxv-pill--gold' : ''}`}
                  onClick={() => setActiveLens(idx)}
                >
                  {lens.code}
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '2rem',
              alignItems: 'center',
              background: 'rgba(15, 23, 42, 0.55)',
              border: '1px solid rgba(147, 197, 253, 0.24)',
              borderRadius: 28,
              padding: '1.8rem',
              boxShadow: '0 32px 90px rgba(0,0,0,0.6)',
            }}
          >
            <div style={{ position: 'relative', borderRadius: 20, overflow: 'hidden', aspectRatio: '16 / 10' }}>
              <img
                src={current.img}
                alt={current.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.12) saturate(1.18)' }}
              />
              <div className="mxv-anamorphic-flare" style={{ top: '48%', opacity: 0.7 }} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <span style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '0.74rem', letterSpacing: '0.18em', color: '#93c5fd' }}>
                {current.code}
              </span>
              <h3 style={{ margin: 0, fontFamily: '"Playfair Display", serif', fontSize: '2.2rem' }}>
                {current.title}
              </h3>
              <p style={{ margin: 0, color: 'rgba(203, 213, 225, 0.8)', lineHeight: 1.6 }}>
                {current.spec}
              </p>
              <div style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '2.1rem', fontWeight: 700, color: '#f5c869' }}>
                {current.price}{' '}
                <span style={{ fontSize: '0.78rem', color: 'rgba(203,213,225,0.6)', fontWeight: 500 }}>
                  (Demo Studio Pricing)
                </span>
              </div>
              <div style={{ paddingTop: '0.5rem' }}>
                <button
                  type="button"
                  className="mxv-pill mxv-pill--gold"
                  onClick={() => onNavigatePath('/')}
                >
                  <span>Commission Through Mexperience</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
