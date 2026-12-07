import { useEffect, useRef, useState } from 'react'
import { CloudRain, Film } from 'lucide-react'
import ShowcaseHud from '../ShowcaseHud'

const NOIR_SCENES = [
  {
    id: 'kolkata',
    slate: 'REEL 01 · 22:14 IST',
    title: 'SOLITARY LAMP, KOLKATA',
    desc: 'Monsoon sheets cutting through warm tungsten haze along rain-slick tramlines.',
    img: '/media/india-kolkata-rain.webp',
    accent: '#F59E0B',
  },
  {
    id: 'mumbai',
    slate: 'REEL 02 · 23:40 IST',
    title: 'MARINE DRIVE REFLECTIONS',
    desc: 'The Queen’s Necklace shimmering across wet coastal asphalt after midnight.',
    img: '/media/india-mumbai-evening.webp',
    accent: '#38BDF8',
  },
  {
    id: 'diya',
    slate: 'REEL 03 · 01:05 IST',
    title: 'EMBER AGAINST THE RAIN',
    desc: 'Macro tungsten flame dancing calmly inside an earthen courtyard shelter.',
    img: '/media/india-diya-light.webp',
    accent: '#FB923C',
  },
  {
    id: 'alleppey',
    slate: 'REEL 04 · 05:48 IST',
    title: 'BACKWATER STILLNESS',
    desc: 'First silver calm settling across mirror-dark Kerala waters at dawn.',
    img: '/media/india-alleppey-sunset.webp',
    accent: '#A78BFA',
  },
]

export default function Site04MonsoonNoir({ onNavigatePath }) {
  const canvasRef = useRef(null)
  const [sceneIdx, setSceneIdx] = useState(0)
  const [rainLevel, setRainLevel] = useState(1.2)
  const rainRef = useRef(1.2)

  useEffect(() => {
    rainRef.current = rainLevel
  }, [rainLevel])

  // Real 60fps 3D Perspective Rain Streaks + Wet-Glass Puddle Ripples + Volumetric Light Cone
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const drops = Array.from({ length: 340 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      z: 0.35 + Math.random() * 1.4,
      len: 16 + Math.random() * 34,
    }))

    const ripples = Array.from({ length: 18 }, () => ({
      x: Math.random() * window.innerWidth,
      y: window.innerHeight * (0.72 + Math.random() * 0.26),
      r: Math.random() * 48,
      maxR: 32 + Math.random() * 54,
    }))

    let rafId = 0
    const render = () => {
      const w = canvas.width
      const h = canvas.height
      const mult = rainRef.current
      ctx.clearRect(0, 0, w, h)

      // Volumetric streetlamp beam cone cutting through the rain
      const cone = ctx.createRadialGradient(w * 0.68, h * 0.22, 18, w * 0.68, h * 0.42, h * 0.72)
      cone.addColorStop(0, 'rgba(251, 191, 36, 0.22)')
      cone.addColorStop(0.45, 'rgba(56, 189, 248, 0.08)')
      cone.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = cone
      ctx.fillRect(0, 0, w, h)

      // Slanted 3D rain streaks
      ctx.lineCap = 'round'
      for (let i = 0; i < drops.length; i += 1) {
        const d = drops[i]
        d.x -= 2.2 * d.z * mult
        d.y += 17.5 * d.z * mult
        if (d.y > h + 40) {
          d.y = -40
          d.x = Math.random() * (w + 180)
        }
        if (d.x < -40) d.x = w + 40

        ctx.strokeStyle = `rgba(219, 234, 254, ${0.14 + d.z * 0.24})`
        ctx.lineWidth = d.z * 1.15
        ctx.beginPath()
        ctx.moveTo(d.x, d.y)
        ctx.lineTo(d.x - 4.5 * d.z, d.y + d.len * d.z)
        ctx.stroke()
      }

      // Concentric puddle reflection ripples along bottom street plane
      for (let i = 0; i < ripples.length; i += 1) {
        const rp = ripples[i]
        rp.r += 0.65 * mult
        if (rp.r > rp.maxR) {
          rp.r = 2
          rp.x = Math.random() * w
          rp.y = h * (0.74 + Math.random() * 0.22)
        }
        const alpha = (1 - rp.r / rp.maxR) * 0.34
        ctx.strokeStyle = `rgba(186, 230, 253, ${alpha})`
        ctx.lineWidth = 1.3
        ctx.beginPath()
        ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.26, 0, 0, Math.PI * 2)
        ctx.stroke()
      }

      rafId = requestAnimationFrame(render)
    }
    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  const active = NOIR_SCENES[sceneIdx]

  return (
    <div className="mxv-root" style={{ height: '100vh', overflow: 'hidden' }}>
      <ShowcaseHud
        activeSlug="monsoon-noir"
        onNavigatePath={onNavigatePath}
        extraRight={
          <button
            type="button"
            className="mxv-pill"
            onClick={() => setRainLevel((v) => (v > 1.5 ? 0.65 : v > 1 ? 1.9 : 1.2))}
          >
            <CloudRain size={13} aria-hidden="true" />
            <span>{rainLevel > 1.5 ? 'Storm Surge' : rainLevel < 1 ? 'Light Drizzle' : 'Monsoon Downpour'}</span>
          </button>
        }
      />

      {NOIR_SCENES.map((sc, idx) => (
        <img
          key={sc.id}
          src={sc.img}
          alt={sc.title}
          style={{
            position: 'fixed',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: idx === sceneIdx ? 1 : 0,
            transform: idx === sceneIdx ? 'scale(1.06)' : 'scale(1.0)',
            filter: 'brightness(0.68) contrast(1.24) saturate(1.1)',
            transition: 'opacity 1.1s ease, transform 5s ease-out',
            zIndex: 1,
          }}
        />
      ))}

      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 2,
          background:
            'linear-gradient(180deg, rgba(4,8,15,0.78) 0%, rgba(4,8,15,0.22) 45%, rgba(3,6,12,0.92) 100%)',
        }}
      />

      <canvas
        ref={canvasRef}
        style={{ position: 'fixed', inset: 0, zIndex: 4, pointerEvents: 'none' }}
        aria-hidden="true"
      />

      <main
        style={{
          position: 'relative',
          zIndex: 10,
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: '0 clamp(1.5rem, 6vw, 5.5rem) 6.5rem',
          maxWidth: 960,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontFamily: '"Space Grotesk", monospace',
            fontSize: '0.76rem',
            letterSpacing: '0.18em',
            color: active.accent,
            marginBottom: '0.7rem',
          }}
        >
          <Film size={14} aria-hidden="true" />
          <span>{active.slate}</span>
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: '"Playfair Display", Georgia, serif',
            fontSize: 'clamp(2.4rem, 5.4vw, 4.8rem)',
            lineHeight: 1.04,
            letterSpacing: '0.04em',
            color: '#f8fafc',
            textShadow: '0 10px 40px rgba(0,0,0,0.85)',
          }}
        >
          {active.title}
        </h1>
        <p
          style={{
            margin: '1rem 0 0',
            maxWidth: '50ch',
            fontSize: '1.04rem',
            lineHeight: 1.65,
            color: 'rgba(226, 232, 240, 0.86)',
          }}
        >
          {active.desc}
        </p>
      </main>

      <div className="mxv-dock">
        {NOIR_SCENES.map((sc, idx) => (
          <button
            key={sc.id}
            type="button"
            className={`mxv-dock__act ${idx === sceneIdx ? 'is-active' : ''}`}
            onClick={() => setSceneIdx(idx)}
          >
            0{idx + 1} · {sc.id.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  )
}
