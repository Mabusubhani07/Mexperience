import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { BookOpen, CheckCircle2, GraduationCap } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'
import { ScrollDrawPath, ScrollPrismMarquee } from './MotionPrimitives'

const FACULTIES = [
  { id: 'design', building: 'DESIGN PAVILION', color: '#7C9EFF', course: 'Interactive Typography & UI Systems', mentor: 'Prof. Meera Iyer', lessons: 18, progress: 72 },
  { id: 'code', building: 'ENGINEERING LAB', color: '#38BDF8', course: 'Creative WebGL & Three.js Architecture', mentor: 'Dr. Rohan Kulkarni', lessons: 24, progress: 45 },
  { id: 'film', building: 'CINEMA HALL', color: '#F59E0B', course: 'Visual Storytelling & Film Direction', mentor: 'Ananya Sen', lessons: 14, progress: 88 },
  { id: 'strategy', building: 'STRATEGY TOWER', color: '#A78BFA', course: 'Digital Brand Positioning & Craft', mentor: 'Vikramaditya Rao', lessons: 12, progress: 30 },
]

const ACADEMY_FACES = [
  { label: 'COMPLETION RATE', value: '94%', sub: 'Cohort studio projects', image: '/media/writing-typewriter.webp' },
  { label: 'MENTOR CRITICS', value: '120+', sub: 'Practicing studio leads', image: '/media/writing-fountain-pen.webp' },
  { label: 'LIVE LABS', value: '42', sub: 'Interactive weekly critiques', image: '/media/india-kolkata-rain.webp' },
  { label: 'CAPSTONE OUTPUT', value: '4.8×', sub: 'Portfolio readiness lift', image: '/media/india-thar-sunset.webp' },
]

const LEARNING_STEPS = [
  { num: '01', title: 'Spatial Studio', desc: 'Join live architectural critiques inside small 16-student digital ateliers.' },
  { num: '02', title: 'Ship Weekly', desc: 'Build production typography, WebGL prototypes, and interactive essays every Friday.' },
  { num: '03', title: 'Public Showcase', desc: 'Present your finished capstone work in the Nexus global exhibition.' },
]

export default function Demo08Education({ onNavigatePath }) {
  const hostRef = useRef(null)
  const [activeIdx, setActiveIdx] = useState(0)
  const [enrolled, setEnrolled] = useState(['design', 'film'])
  const idxRef = useRef(0)

  useEffect(() => {
    idxRef.current = activeIdx
  }, [activeIdx])

  // Three.js 3D University Campus with 4 Faculty Buildings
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
      38,
      Math.max(1, host.clientWidth) / Math.max(1, host.clientHeight),
      0.1,
      100
    )
    camera.position.set(5.4, 4.2, 5.8)
    camera.lookAt(0, 0.4, 0)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(host.clientWidth, host.clientHeight)
    host.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0xdbeafe, 0.7))
    const key = new THREE.DirectionalLight(0xffffff, 1.9)
    key.position.set(5, 8, 5)
    scene.add(key)

    const campus = new THREE.Group()
    scene.add(campus)

    const ground = new THREE.Mesh(
      new THREE.CylinderGeometry(3.4, 3.6, 0.16, 48),
      new THREE.MeshStandardMaterial({ color: 0x162038, roughness: 0.7 })
    )
    campus.add(ground)

    const coords = [
      [-1.1, -0.9, 1.5],
      [1.1, -0.9, 1.9],
      [-1.1, 1.0, 1.2],
      [1.1, 1.0, 2.2],
    ]
    const bldgs = FACULTIES.map((f, i) => {
      const [x, z, h] = coords[i]
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, h, 1.1),
        new THREE.MeshStandardMaterial({
          color: f.color,
          roughness: 0.32,
          metalness: 0.35,
          emissive: f.color,
          emissiveIntensity: 0.15,
        })
      )
      mesh.position.set(x, h / 2 + 0.08, z)
      campus.add(mesh)
      return mesh
    })

    const onResize = () => {
      if (!host) return
      camera.aspect = Math.max(1, host.clientWidth) / Math.max(1, host.clientHeight)
      camera.updateProjectionMatrix()
      renderer.setSize(host.clientWidth, host.clientHeight)
    }
    window.addEventListener('resize', onResize)

    let rafId = 0
    const clock = new THREE.Clock()
    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()
      campus.rotation.y = Math.sin(t * 0.25) * 0.45
      bldgs.forEach((b, i) => {
        const isAct = i === idxRef.current
        b.material.emissiveIntensity += ((isAct ? 0.65 : 0.12) - b.material.emissiveIntensity) * 0.08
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

  const faculty = FACULTIES[activeIdx]
  const isEnrolled = enrolled.includes(faculty.id)

  const toggleEnroll = () => {
    setEnrolled((prev) =>
      prev.includes(faculty.id) ? prev.filter((id) => id !== faculty.id) : [...prev, faculty.id]
    )
  }

  return (
    <div className="mxdemo mxdemo-08">
      <DemoBackPill onNavigatePath={onNavigatePath} />
      <nav className="mxdemo-nav">
        <div className="mxdemo-logo">
          <GraduationCap size={18} color="#7C9EFF" />
          <span>NEXUS ACADEMY</span>
        </div>
        <div className="mxdemo-nav__links">
          <a href="#d08-campus">3D Campus</a>
          <a href="#d08-dash">My Dashboard ({enrolled.length})</a>
        </div>
      </nav>

      <section id="d08-campus" className="mxdemo-sec" style={{ paddingTop: '6.5rem' }}>
        <div className="mxs-container mxdemo-2col">
          <div>
            <span className="mxdemo-kicker" style={{ color: '#7C9EFF' }}>
              3D SPATIAL CAMPUS · SELECT A FACULTY BUILDING
            </span>
            <h1 style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.6rem)', lineHeight: 0.98, marginTop: '0.55rem' }}>
              Learn Inside Living Classrooms.
            </h1>
            <p style={{ opacity: 0.78, marginTop: '0.85rem' }}>
              Explore interactive faculty buildings across design, creative engineering, cinema,
              and digital strategy.
            </p>

            <div className="mxdemo-pills" style={{ marginTop: '1.3rem' }}>
              {FACULTIES.map((f, idx) => (
                <button
                  key={f.id}
                  type="button"
                  className={`mxdemo-pill ${activeIdx === idx ? 'is-active' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                >
                  {f.building}
                </button>
              ))}
            </div>

            <div className="mxdemo-panel" style={{ marginTop: '1.3rem' }}>
              <span style={{ color: faculty.color, fontSize: '0.7rem', letterSpacing: '0.2em' }}>
                {faculty.building} · {faculty.lessons} STUDIO LESSONS
              </span>
              <h3 style={{ marginTop: '0.35rem' }}>{faculty.course}</h3>
              <button
                type="button"
                className="mxdemo-btn"
                style={{ marginTop: '1rem', background: faculty.color, color: '#0C1222' }}
                onClick={toggleEnroll}
              >
                {isEnrolled ? <CheckCircle2 size={15} /> : <BookOpen size={15} />}
                <span>{isEnrolled ? 'Enrolled in Dashboard' : 'Enroll in Course'}</span>
              </button>
            </div>
          </div>

          <div className="mxdemo-3d-box">
            <div ref={hostRef} className="mxdemo-3d-canvas" />
          </div>
        </div>
      </section>

      {/* Scroll-Rotating 3D Metric Cube Over Editorial Marquee */}
      <ScrollPrismMarquee
        marqueeText="build real craft • live studio critiques • ship every week • "
        faces={ACADEMY_FACES}
        theme="dark"
        accent="#4F46E5"
      />

      {/* Scroll-Drawn Curriculum Path */}
      <ScrollDrawPath
        eyebrow="COHORT ARCHITECTURE"
        heading="How Every Fellow Graduates"
        strokeColor="#7C9EFF"
        nodeBg="#0D1120"
        nodeText="#7C9EFF"
        theme="dark"
        steps={LEARNING_STEPS}
      />

      <section id="d08-dash" className="mxdemo-sec mxdemo-sec--alt">
        <div className="mxs-container">
          <span className="mxdemo-kicker" style={{ color: '#7C9EFF' }}>ACTIVE FELLOWSHIP TRACKS</span>
          <h2>Student Learning Dashboard</h2>
          <div className="mxdemo-grid-2" style={{ marginTop: '1.5rem' }}>
            {FACULTIES.filter((f) => enrolled.includes(f.id)).map((f) => (
              <div key={f.id} className="mxdemo-panel">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div>
                    <strong>{f.course}</strong>
                    <small style={{ display: 'block', opacity: 0.65, marginTop: '0.2rem' }}>Mentor: {f.mentor}</small>
                  </div>
                  <span style={{ color: f.color, fontWeight: 700 }}>{f.progress}%</span>
                </div>
                <div className="mxdemo-progress-track">
                  <div style={{ width: `${f.progress}%`, background: f.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DemoStudioCredit brandName="Nexus Academy" onNavigatePath={onNavigatePath} />
    </div>
  )
}
