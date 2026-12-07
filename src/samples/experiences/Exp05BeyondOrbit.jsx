import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { Compass } from 'lucide-react'
import ExperienceShell from '../components/ExperienceShell'
import { getExperienceBySlug } from '../samplesData'

const DESTINATIONS = [
  {
    id: 'aurelia',
    name: 'Aurelia IV',
    sector: 'SECTOR 01 · GOLD EXOPLANET',
    distance: '14.2 Light Years',
    temp: '294 K · Breathable Nitrogen',
    desc: 'An ocean-wrapped amber exoplanet orbiting a calm K-type star with luminous ionized clouds.',
    camPos: [0, 0.3, 6.2],
    lookAt: [0, 0, 0],
  },
  {
    id: 'vespera',
    name: 'Vespera Rings',
    sector: 'SECTOR 02 · RINGED GIANT',
    distance: '48.9 Light Years',
    temp: '118 K · Crystalline Ice Belt',
    desc: 'A violet atmospheric gas giant encircled by translucent ice rings refracting deep nebula light.',
    camPos: [5.4, 1.5, 3.8],
    lookAt: [3.8, 0.7, -2.5],
  },
  {
    id: 'obsidian',
    name: 'Obsidian Moon',
    sector: 'SECTOR 03 · VOLCANIC SATELLITE',
    distance: '49.1 Light Years',
    temp: '610 K · Tidal Magma Veins',
    desc: 'A dense volcanic moon whose fractured basalt crust glows softly along tidal stress lines.',
    camPos: [-4.6, -0.8, 4.4],
    lookAt: [-3.4, -0.8, -1.6],
  },
  {
    id: 'nebula',
    name: 'Deep Nebula Core',
    sector: 'SECTOR 04 · WIDE OBSERVATORY',
    distance: '1,240 Light Years',
    temp: 'Interstellar Plasma Veil',
    desc: 'Pull back across the entire planetary system bathed in custom GLSL volumetric cosmic dust.',
    camPos: [0, 2.2, 10.5],
    lookAt: [0, 0, -1],
  },
]

const NEBULA_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const NEBULA_FRAG = `
  uniform float uTime;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    vec2 uv = vUv * 3.2;
    float n = noise(uv + vec2(uTime * 0.03, uTime * 0.02));
    n += 0.5 * noise(uv * 2.1 - vec2(uTime * 0.04, 0.0));
    n += 0.25 * noise(uv * 4.3 + vec2(0.0, uTime * 0.05));
    n /= 1.75;

    vec3 deep = vec3(0.02, 0.03, 0.08);
    vec3 indigo = vec3(0.18, 0.12, 0.38);
    vec3 cyan = vec3(0.12, 0.55, 0.72);
    vec3 gold = vec3(0.75, 0.48, 0.28);

    vec3 col = mix(deep, indigo, smoothstep(0.28, 0.62, n));
    col = mix(col, cyan, smoothstep(0.55, 0.85, n) * 0.55);
    col = mix(col, gold, smoothstep(0.7, 0.95, n) * 0.32);

    float radial = 1.0 - length(vUv - 0.5) * 1.15;
    gl_FragColor = vec4(col * max(0.25, radial), 1.0);
  }
`

const PLANET_VERT = `
  varying vec3 vNormal;
  varying vec3 vPos;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const PLANET_FRAG = `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uRimColor;
  varying vec3 vNormal;
  varying vec3 vPos;

  void main() {
    float bands = sin(vPos.y * 6.5 + sin(vPos.x * 3.0 + uTime * 0.4) * 1.3) * 0.5 + 0.5;
    vec3 base = mix(uColorA, uColorB, bands);
    float light = max(dot(vNormal, normalize(vec3(0.7, 0.45, 0.6))), 0.08);
    float fresnel = pow(1.0 - max(dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0), 3.0);
    vec3 col = base * light + uRimColor * fresnel * 0.85;
    gl_FragColor = vec4(col, 1.0);
  }
`

export default function Exp05BeyondOrbit({ onNavigatePath }) {
  const experience = getExperienceBySlug('beyond-orbit')
  const hostRef = useRef(null)
  const [activeDest, setActiveDest] = useState(DESTINATIONS[0])
  const destRef = useRef(DESTINATIONS[0])

  useEffect(() => {
    destRef.current = activeDest
  }, [activeDest])

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true })
    } catch {
      return
    }

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      48,
      Math.max(1, host.clientWidth) / Math.max(1, host.clientHeight),
      0.1,
      200
    )
    camera.position.set(0, 0.3, 6.2)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(host.clientWidth, host.clientHeight)
    host.appendChild(renderer.domElement)

    // Custom GLSL Nebula Backdrop Plane
    const nebulaUniforms = { uTime: { value: 0 } }
    const nebula = new THREE.Mesh(
      new THREE.PlaneGeometry(75, 45),
      new THREE.ShaderMaterial({
        vertexShader: NEBULA_VERT,
        fragmentShader: NEBULA_FRAG,
        uniforms: nebulaUniforms,
        depthWrite: false,
      })
    )
    nebula.position.z = -24
    scene.add(nebula)

    // Starfield
    const starCount = 1200
    const starPos = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount; i += 1) {
      starPos[i * 3] = (Math.random() - 0.5) * 48
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 30
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 32 - 4
    }
    const starGeo = new THREE.BufferGeometry()
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3))
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xe6f4ff, size: 0.06, transparent: true, opacity: 0.85 })
    )
    scene.add(stars)

    // Shader Planet Factory
    const makePlanet = (radius, colA, colB, rim, pos) => {
      const uniforms = {
        uTime: { value: 0 },
        uColorA: { value: new THREE.Color(colA) },
        uColorB: { value: new THREE.Color(colB) },
        uRimColor: { value: new THREE.Color(rim) },
      }
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(radius, 48, 48),
        new THREE.ShaderMaterial({
          vertexShader: PLANET_VERT,
          fragmentShader: PLANET_FRAG,
          uniforms,
        })
      )
      mesh.position.set(...pos)
      scene.add(mesh)
      return { mesh, uniforms }
    }

    const p1 = makePlanet(1.45, '#1d3c66', '#d69c65', '#7be4ff', [0, 0, 0])
    const p2 = makePlanet(1.15, '#3b246e', '#9278e8', '#d2b8ff', [3.8, 0.7, -2.5])
    const p3 = makePlanet(0.75, '#18141c', '#d85c34', '#ff9466', [-3.4, -0.8, -1.6])

    // Ring around Vespera
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.55, 2.35, 64),
      new THREE.MeshBasicMaterial({
        color: 0xbbaaff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.35,
      })
    )
    ring.position.copy(p2.mesh.position)
    ring.rotation.x = Math.PI / 2.6
    ring.rotation.y = 0.35
    scene.add(ring)

    let mouseX = 0
    let mouseY = 0
    const onMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 1.4
      mouseY = (e.clientY / window.innerHeight - 0.5) * 1.0
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    const onResize = () => {
      if (!host) return
      const w = Math.max(1, host.clientWidth)
      const h = Math.max(1, host.clientHeight)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    const currentLook = new THREE.Vector3(0, 0, 0)
    const clock = new THREE.Clock()
    let rafId = 0

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      nebulaUniforms.uTime.value = t
      p1.uniforms.uTime.value = t
      p2.uniforms.uTime.value = t * 1.2
      p3.uniforms.uTime.value = t * 0.8

      p1.mesh.rotation.y = t * 0.14
      p2.mesh.rotation.y = -t * 0.11
      p3.mesh.rotation.y = t * 0.18
      ring.rotation.z = t * 0.08
      stars.rotation.y = t * 0.012

      const d = destRef.current
      const scrollZoom = Math.min(3.2, window.scrollY * 0.005)
      const goalPos = new THREE.Vector3(
        d.camPos[0] + mouseX,
        d.camPos[1] - mouseY * 0.7,
        d.camPos[2] + scrollZoom
      )
      camera.position.lerp(goalPos, 0.045)
      currentLook.lerp(new THREE.Vector3(...d.lookAt), 0.05)
      camera.lookAt(currentLook)

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', onResize)
      starGeo.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <ExperienceShell experience={experience} onNavigatePath={onNavigatePath}>
      <div className="mxs-exp05">
        <div ref={hostRef} className="mxs-exp05__canvas" />

        <div className="mxs-exp05__hud">
          <div className="mxs-container mxs-exp05__grid">
            <div className="mxs-exp05__telemetry">
              <span className="mxs-exp05__kicker">
                <Compass size={13} /> {activeDest.sector}
              </span>
              <h1 className="mxs-exp05__title">{activeDest.name}</h1>
              <p className="mxs-exp05__desc">{activeDest.desc}</p>
              <div className="mxs-exp05__stats">
                <div>
                  <span>DISTANCE</span>
                  <strong>{activeDest.distance}</strong>
                </div>
                <div>
                  <span>ENVIRONMENT</span>
                  <strong>{activeDest.temp}</strong>
                </div>
              </div>
            </div>

            <nav className="mxs-exp05__nav" aria-label="Planetary destinations">
              <span className="mxs-exp05__nav-label">SELECT PLANETARY DESTINATION</span>
              {DESTINATIONS.map((dest, idx) => (
                <button
                  key={dest.id}
                  type="button"
                  className={`mxs-exp05__dest-btn ${activeDest.id === dest.id ? 'is-active' : ''}`}
                  onClick={() => setActiveDest(dest)}
                >
                  <span>0{idx + 1}</span>
                  <strong>{dest.name}</strong>
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </ExperienceShell>
  )
}
