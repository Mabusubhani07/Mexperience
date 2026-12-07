import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { Compass, Pause, Play } from 'lucide-react'
import ShowcaseHud from '../ShowcaseHud'

const CHAPTERS = [
  {
    id: 'jaisalmer',
    num: 'CHAPTER I',
    heading: '26.91° N · GOLDEN BASTION',
    title: 'THE SANDSTONE CITADEL',
    copy: 'Wind-carved ramparts glowing amber in late Rajasthan light. Shot for sweeping 2.39:1 anamorphic cinema.',
    img: '/media/india-jaisalmer-cinema.webp',
    rate: '₹1,85,000 / Expedition Film',
  },
  {
    id: 'thar',
    num: 'CHAPTER II',
    heading: '27.02° N · DUNE HORIZON',
    title: 'SOLARIS AFTERGLOW',
    copy: 'Liquid gold heat shimmer across endless desert ridges as dusk turns the horizon copper.',
    img: '/media/india-thar-sunset.webp',
    rate: '₹2,10,000 / Aerial + Ground Unit',
  },
  {
    id: 'udaipur',
    num: 'CHAPTER III',
    heading: '24.57° N · LAKE PICHOLA',
    title: 'MIRROR OF TWILIGHT',
    copy: 'Silhouetted wooden hulls gliding across molten amber reflections under calm Aravalli silhouettes.',
    img: '/media/india-udaipur-pichola.webp',
    rate: '₹2,40,000 / Heritage Campaign',
  },
  {
    id: 'varanasi',
    num: 'CHAPTER IV',
    heading: '25.31° N · GANGA DAWN',
    title: 'FIRST LIGHT ON THE GHATS',
    copy: 'Quiet morning haze breaking over stone stairs and timeless timber boats.',
    img: '/media/india-varanasi-ghat.webp',
    rate: '₹1,95,000 / Documentary Feature',
  },
]

export default function Site03DesertOdyssey({ onNavigatePath }) {
  const stormRef = useRef(null)
  const [chapter, setChapter] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  useEffect(() => {
    if (!autoPlay) return
    const timer = window.setInterval(() => {
      setChapter((c) => (c + 1) % CHAPTERS.length)
    }, 6200)
    return () => window.clearInterval(timer)
  }, [autoPlay])

  // Real Three.js 1,800-particle GPU Golden Windblown Sandstorm VFX
  useEffect(() => {
    const container = stormRef.current
    if (!container) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(58, container.clientWidth / container.clientHeight, 0.1, 200)
    camera.position.z = 38

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(container.clientWidth, container.clientHeight)
    container.appendChild(renderer.domElement)

    const count = 1800
    const positions = new Float32Array(count * 3)
    const velocities = new Float32Array(count)
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 120
      positions[i * 3 + 1] = (Math.random() - 0.5) * 65
      positions[i * 3 + 2] = (Math.random() - 0.5) * 55
      velocities[i] = 0.25 + Math.random() * 0.85
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const mat = new THREE.PointsMaterial({
      color: 0xfdba74,
      size: 0.42,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const storm = new THREE.Points(geo, mat)
    scene.add(storm)

    const onResize = () => {
      if (!container) return
      camera.aspect = container.clientWidth / container.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(container.clientWidth, container.clientHeight)
    }
    window.addEventListener('resize', onResize)

    let rafId = 0
    const animate = (now) => {
      const t = now / 1000
      const attr = geo.attributes.position
      for (let i = 0; i < count; i += 1) {
        let x = attr.getX(i) + velocities[i] * 0.58
        let y = attr.getY(i) + Math.sin(t * 1.4 + i) * 0.045
        if (x > 60) x = -60
        attr.setXY(i, x, y)
      }
      attr.needsUpdate = true
      renderer.render(scene, camera)
      rafId = requestAnimationFrame(animate)
    }
    rafId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      geo.dispose()
      mat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  const cur = CHAPTERS[chapter]

  return (
    <div className="mxv-root" style={{ height: '100vh', overflow: 'hidden' }}>
      <div className="mxv-scope-bar mxv-scope-bar--top" />
      <div className="mxv-scope-bar mxv-scope-bar--bottom" />

      <ShowcaseHud
        activeSlug="desert-odyssey"
        onNavigatePath={onNavigatePath}
        extraRight={
          <button
            type="button"
            className="mxv-pill"
            onClick={() => setAutoPlay((v) => !v)}
          >
            {autoPlay ? <Pause size={13} /> : <Play size={13} />}
            <span>{autoPlay ? 'Auto-Reel On' : 'Auto-Reel Paused'}</span>
          </button>
        }
      />

      {/* Full-bleed cross-fading anamorphic frames */}
      {CHAPTERS.map((ch, idx) => (
        <img
          key={ch.id}
          src={ch.img}
          alt={ch.title}
          style={{
            position: 'fixed',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: idx === chapter ? 1 : 0,
            transform: idx === chapter ? 'scale(1.07)' : 'scale(1.0)',
            filter: 'brightness(0.76) contrast(1.18) saturate(1.24)',
            transition: 'opacity 1.2s ease, transform 6.2s ease-out',
            zIndex: 1,
          }}
        />
      ))}

      {/* Warm desert grading veil + solar anamorphic flare */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 2,
          background:
            'radial-gradient(circle at 72% 38%, rgba(249,115,22,0.28) 0%, transparent 52%), linear-gradient(180deg, rgba(10,6,3,0.72) 0%, rgba(10,6,3,0.18) 46%, rgba(10,6,3,0.88) 100%)',
        }}
      />
      <div className="mxv-anamorphic-flare" style={{ top: '38%', zIndex: 4, opacity: 0.72 }} />

      {/* 1,800-Particle GPU Golden Sandstorm */}
      <div ref={stormRef} style={{ position: 'fixed', inset: 0, zIndex: 5, pointerEvents: 'none' }} aria-hidden="true" />

      {/* Cinema Typography Overlay */}
      <main
        style={{
          position: 'relative',
          zIndex: 10,
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 clamp(1.5rem, 7vw, 6.5rem)',
          maxWidth: 1060,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontFamily: '"Space Grotesk", sans-serif',
            fontSize: '0.76rem',
            letterSpacing: '0.2em',
            color: '#fdba74',
            marginBottom: '0.9rem',
          }}
        >
          <Compass size={14} aria-hidden="true" />
          <span>
            {cur.num} · {cur.heading}
          </span>
        </div>

        <h1
          className="mxv-serif-gold"
          style={{
            margin: 0,
            fontSize: 'clamp(2.3rem, 5.8vw, 5.1rem)',
            letterSpacing: '0.12em',
            lineHeight: 1.05,
          }}
        >
          {cur.title}
        </h1>

        <p
          style={{
            margin: '1.15rem 0 0',
            maxWidth: '52ch',
            fontSize: '1.05rem',
            lineHeight: 1.68,
            color: 'rgba(254, 243, 199, 0.88)',
          }}
        >
          {cur.copy}
        </p>

        <div style={{ marginTop: '1.6rem', display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <span
            style={{
              fontFamily: '"Space Grotesk", sans-serif',
              fontSize: '0.88rem',
              fontWeight: 700,
              color: '#fed7aa',
              padding: '0.45rem 0.95rem',
              borderRadius: 999,
              background: 'rgba(15, 9, 4, 0.65)',
              border: '1px solid rgba(251, 146, 60, 0.45)',
            }}
          >
            {cur.rate} (Demo)
          </span>
          <button
            type="button"
            className="mxv-pill mxv-pill--gold"
            onClick={() => onNavigatePath('/')}
          >
            <span>Book Location Production</span>
          </button>
        </div>
      </main>

      {/* Bottom Chapter Dock */}
      <div className="mxv-dock">
        {CHAPTERS.map((ch, idx) => (
          <button
            key={ch.id}
            type="button"
            className={`mxv-dock__act ${idx === chapter ? 'is-active' : ''}`}
            onClick={() => {
              setAutoPlay(false)
              setChapter(idx)
            }}
          >
            0{idx + 1} · {ch.id.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  )
}
