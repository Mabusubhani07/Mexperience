import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { ChevronLeft, ChevronRight, Expand, Minimize2 } from 'lucide-react'
import ExperienceShell from '../components/ExperienceShell'
import { getExperienceBySlug } from '../samplesData'

const INSTALLATIONS = [
  {
    id: 'chromatic',
    room: 'ROOM 01',
    title: 'Chromatic Ripple',
    artist: 'Generative GLSL Study I',
    desc: 'Harmonic interference fields responding fluidly to cursor velocity across a floating monolith.',
    c1: '#231545',
    c2: '#d6a77a',
    c3: '#8be8ff',
  },
  {
    id: 'obsidian',
    room: 'ROOM 02',
    title: 'Liquid Obsidian',
    artist: 'Generative GLSL Study II',
    desc: 'Molten volcanic glass geometry folding through real-time sine-wave displacement.',
    c1: '#0e0c14',
    c2: '#c84b31',
    c3: '#f2c18d',
  },
  {
    id: 'solaris',
    room: 'ROOM 03',
    title: 'Solaris Flux',
    artist: 'Generative GLSL Study III',
    desc: 'Warm golden light caustics suspended in slow orbital drift inside a darkened gallery chamber.',
    c1: '#1d1208',
    c2: '#e8a855',
    c3: '#fff0d1',
  },
  {
    id: 'prism',
    room: 'ROOM 04',
    title: 'Prism Echo',
    artist: 'Generative GLSL Study IV',
    desc: 'Ultraviolet refraction waves visualizing digital acoustics as spatial sculpture.',
    c1: '#140b29',
    c2: '#a864ff',
    c3: '#ff6ec7',
  },
  {
    id: 'quantum',
    room: 'ROOM 05',
    title: 'Quantum Silk',
    artist: 'Generative GLSL Study V',
    desc: 'Interlaced emerald and indigo wave manifolds shifting organically with every gaze.',
    c1: '#071b1c',
    c2: '#2dd4bf',
    c3: '#a9a4c8',
  },
]

const ART_VERT = `
  uniform float uTime;
  uniform float uDistort;
  uniform vec2 uMouse;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float d = length(uv - uMouse);
    float wave = sin(pos.x * 3.2 + uTime * 1.4) * cos(pos.y * 2.6 + uTime * 1.1) * 0.22 * uDistort;
    wave += exp(-d * 3.5) * sin(d * 18.0 - uTime * 4.5) * 0.26 * uDistort;
    pos.z += wave;
    vWave = wave;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const ART_FRAG = `
  uniform float uTime;
  uniform vec3 uC1;
  uniform vec3 uC2;
  uniform vec3 uC3;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    float flow = sin(vUv.x * 7.0 + uTime * 0.7 + vWave * 6.0) * 0.5 + 0.5;
    float band = cos(vUv.y * 5.0 - uTime * 0.55 + vWave * 4.0) * 0.5 + 0.5;
    vec3 col = mix(uC1, uC2, flow);
    col = mix(col, uC3, smoothstep(0.45, 0.95, band * flow + vWave));
    gl_FragColor = vec4(col, 1.0);
  }
`

export default function Exp10InfiniteGallery({ onNavigatePath }) {
  const experience = getExperienceBySlug('infinite-gallery')
  const hostRef = useRef(null)
  const [roomIdx, setRoomIdx] = useState(0)
  const [distort, setDistort] = useState(1.1)
  const [exhibitionMode, setExhibitionMode] = useState(false)

  const stateRef = useRef({ roomIdx, distort })
  useEffect(() => {
    stateRef.current = { roomIdx, distort }
  }, [roomIdx, distort])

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
      45,
      Math.max(1, host.clientWidth) / Math.max(1, host.clientHeight),
      0.1,
      100
    )
    camera.position.set(0, 0, 5.2)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(host.clientWidth, host.clientHeight)
    host.appendChild(renderer.domElement)

    const uniforms = {
      uTime: { value: 0 },
      uDistort: { value: 1.1 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uC1: { value: new THREE.Color(INSTALLATIONS[0].c1) },
      uC2: { value: new THREE.Color(INSTALLATIONS[0].c2) },
      uC3: { value: new THREE.Color(INSTALLATIONS[0].c3) },
    }

    const monolith = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 4.2, 64, 64),
      new THREE.ShaderMaterial({
        vertexShader: ART_VERT,
        fragmentShader: ART_FRAG,
        uniforms,
        side: THREE.DoubleSide,
      })
    )
    scene.add(monolith)

    // Minimal floating museum frame border
    const frame = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(3.55, 4.35, 0.14)),
      new THREE.LineBasicMaterial({ color: 0xc9a7ff, transparent: true, opacity: 0.35 })
    )
    scene.add(frame)

    let targetRotX = 0
    let targetRotY = 0
    const onMove = (e) => {
      const nx = e.clientX / window.innerWidth
      const ny = 1 - e.clientY / window.innerHeight
      uniforms.uMouse.value.set(nx, ny)
      targetRotY = (nx - 0.5) * 0.55
      targetRotX = -(ny - 0.5) * 0.35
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

    const clock = new THREE.Clock()
    let rafId = 0

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()
      const art = INSTALLATIONS[stateRef.current.roomIdx]

      uniforms.uTime.value = t
      uniforms.uDistort.value += (stateRef.current.distort - uniforms.uDistort.value) * 0.08
      uniforms.uC1.value.lerp(new THREE.Color(art.c1), 0.06)
      uniforms.uC2.value.lerp(new THREE.Color(art.c2), 0.06)
      uniforms.uC3.value.lerp(new THREE.Color(art.c3), 0.06)

      monolith.rotation.y += (targetRotY - monolith.rotation.y) * 0.06
      monolith.rotation.x += (targetRotX - monolith.rotation.x) * 0.06
      frame.rotation.copy(monolith.rotation)

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement)
    }
  }, [])

  const current = INSTALLATIONS[roomIdx]
  const stepRoom = (dir) =>
    setRoomIdx((prev) => (prev + dir + INSTALLATIONS.length) % INSTALLATIONS.length)

  return (
    <ExperienceShell experience={experience} onNavigatePath={onNavigatePath}>
      <div className={`mxs-exp10 ${exhibitionMode ? 'is-fullscreen' : ''}`}>
        <div ref={hostRef} className="mxs-exp10__canvas" />

        <div className="mxs-exp10__hud">
          {!exhibitionMode ? (
            <div className="mxs-exp10__placard">
              <span className="mxs-exp10__kicker">
                {current.room} · THE INFINITE GALLERY
              </span>
              <h1>{current.title}</h1>
              <em>{current.artist}</em>
              <p>{current.desc}</p>

              <label className="mxs-exp10__slider">
                <span>Wave Distortion ({distort.toFixed(1)}x)</span>
                <input
                  type="range"
                  min="0.2"
                  max="2.4"
                  step="0.1"
                  value={distort}
                  onChange={(e) => setDistort(Number(e.target.value))}
                />
              </label>
            </div>
          ) : null}

          <div className="mxs-exp10__nav">
            <button
              type="button"
              className="mxs-chrome-icon"
              onClick={() => stepRoom(-1)}
              aria-label="Previous installation"
            >
              <ChevronLeft size={17} />
            </button>

            <div className="mxs-exp10__rooms">
              {INSTALLATIONS.map((art, i) => (
                <button
                  key={art.id}
                  type="button"
                  className={`mxs-exp10__room-dot ${i === roomIdx ? 'is-active' : ''}`}
                  onClick={() => setRoomIdx(i)}
                  aria-label={`Enter ${art.room}: ${art.title}`}
                >
                  0{i + 1}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="mxs-chrome-icon"
              onClick={() => stepRoom(1)}
              aria-label="Next installation"
            >
              <ChevronRight size={17} />
            </button>

            <button
              type="button"
              className="mxs-chrome-pill"
              onClick={() => setExhibitionMode((v) => !v)}
            >
              {exhibitionMode ? <Minimize2 size={14} /> : <Expand size={14} />}
              <span>{exhibitionMode ? 'Show Placard' : 'Exhibition Mode'}</span>
            </button>
          </div>
        </div>
      </div>
    </ExperienceShell>
  )
}
