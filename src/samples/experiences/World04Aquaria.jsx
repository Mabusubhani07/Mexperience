import { useEffect, useRef, useState } from 'react'
import { Waves } from 'lucide-react'
import ExperienceShell from '../components/ExperienceShell'
import StudioBrandMark from '../components/StudioBrandMark'
import WorldFooterSuite from '../components/WorldFooterSuite'
import { getWorldBySlug } from '../samplesData'

const DEPTH_SERVICES = [
  {
    depth: '20M · SUNLIT SURFACE',
    service: 'Premium Website Development',
    desc: 'Crystal-clear, fast-loading responsive websites designed for effortless navigation and clarity.',
    top: '#0c4e73',
    bot: '#062b47',
  },
  {
    depth: '180M · CORAL CURRENT',
    service: 'Motion Design & Animation',
    desc: 'Weightless, liquid scroll transitions and fluid micro-interactions powered by GSAP and Framer Motion.',
    top: '#083857',
    bot: '#041e35',
  },
  {
    depth: '900M · TWILIGHT REEF',
    service: '3D Web Experiences',
    desc: 'Sculpted Three.js environments and interactive shaders that reward deep visitor curiosity.',
    top: '#04223a',
    bot: '#021222',
  },
  {
    depth: '3,200M · BIOLUMINESCENT CORE',
    service: 'Immersive Digital Storytelling',
    desc: 'Distinctive brand narratives that glow unmistakably even in the most crowded digital oceans.',
    top: '#021426',
    bot: '#010913',
  },
]

export default function World04Aquaria({ onNavigatePath }) {
  const world = getWorldBySlug('aquaria')
  const canvasRef = useRef(null)
  const [depthIdx, setDepthIdx] = useState(0)
  const depthRef = useRef(0)

  useEffect(() => {
    depthRef.current = depthIdx
  }, [depthIdx])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = (canvas.width = canvas.offsetWidth)
    let h = (canvas.height = canvas.offsetHeight)
    const onResize = () => {
      w = canvas.width = canvas.offsetWidth
      h = canvas.height = canvas.offsetHeight
    }
    window.addEventListener('resize', onResize)

    const bubbles = Array.from({ length: 75 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.4 + 0.6,
      vy: -Math.random() * 0.5 - 0.15,
      p: Math.random() * Math.PI * 2,
    }))

    let t = 0
    let rafId = 0

    const draw = () => {
      rafId = requestAnimationFrame(draw)
      t += 0.02
      const z = DEPTH_SERVICES[depthRef.current]
      const g = ctx.createLinearGradient(0, 0, 0, h)
      g.addColorStop(0, z.top)
      g.addColorStop(1, z.bot)
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)

      // Sunlit rays
      const rayA = Math.max(0.03, 0.18 - depthRef.current * 0.045)
      for (let i = 0; i < 5; i += 1) {
        const x = w * (0.14 + i * 0.18) + Math.sin(t * 0.5 + i) * 30
        const rg = ctx.createLinearGradient(x, 0, x + 80, h * 0.8)
        rg.addColorStop(0, `rgba(86, 240, 214, ${rayA})`)
        rg.addColorStop(1, 'rgba(86, 240, 214, 0)')
        ctx.fillStyle = rg
        ctx.beginPath()
        ctx.moveTo(x - 24, 0)
        ctx.lineTo(x + 42, 0)
        ctx.lineTo(x + 150, h * 0.85)
        ctx.lineTo(x - 60, h * 0.85)
        ctx.closePath()
        ctx.fill()
      }

      // Bioluminescent jellyfish silhouettes
      for (let j = 0; j < 3; j += 1) {
        const jx = w * (0.25 + j * 0.27) + Math.sin(t * 0.6 + j * 2) * 40
        const jy = h * (0.3 + (j % 2) * 0.25) + Math.cos(t * 0.9 + j) * 24
        ctx.save()
        ctx.translate(jx, jy)
        ctx.beginPath()
        ctx.arc(0, 0, 26 + j * 4, Math.PI, 0)
        ctx.fillStyle = `rgba(86, 240, 214, ${0.18 + depthRef.current * 0.1})`
        ctx.fill()
        ctx.restore()
      }

      bubbles.forEach((b) => {
        b.y += b.vy
        b.x += Math.sin(t + b.p) * 0.25
        if (b.y < -10) {
          b.y = h + 10
          b.x = Math.random() * w
        }
        ctx.beginPath()
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(130, 250, 235, 0.5)'
        ctx.fill()
      })
    }
    draw()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const current = DEPTH_SERVICES[depthIdx]

  return (
    <ExperienceShell experience={world} onNavigatePath={onNavigatePath}>
      <div className="mxs-w04">
        <canvas ref={canvasRef} className="mxs-w04__canvas" />

        <div className="mxs-w04__content">
          <section className="mxs-w04__hero">
            <div className="mxs-container">
              <StudioBrandMark accent={world.accent} subtitle="Aquaria · Deep Digital Ocean" />
              <span className="mxs-w04__kicker">
                <Waves size={14} /> SUBMERSIBLE STUDIO EXPERIENCE · WORLD 04
              </span>
              <h1 className="mxs-w04__title">Dive Into A Different Digital Experience.</h1>
              <p className="mxs-w04__lead">
                Surface-level templates fade fast. <strong>M Experience Studio</strong> crafts
                layered, fluid web experiences with real technical depth beneath the surface.
              </p>
            </div>
          </section>

          <section id="world-services" className="mxs-w04__depths">
            <div className="mxs-container mxs-w04__depth-grid">
              <div className="mxs-w04__depth-tabs" role="tablist">
                {DEPTH_SERVICES.map((item, idx) => (
                  <button
                    key={item.depth}
                    type="button"
                    role="tab"
                    aria-selected={depthIdx === idx}
                    className={`mxs-w04__depth-btn ${depthIdx === idx ? 'is-active' : ''}`}
                    onClick={() => setDepthIdx(idx)}
                  >
                    <span>{item.depth}</span>
                    <strong>{item.service}</strong>
                  </button>
                ))}
              </div>

              <div className="mxs-w04__depth-card">
                <span className="mxs-w04__kicker">{current.depth}</span>
                <h2>{current.service}</h2>
                <p>{current.desc}</p>
              </div>
            </div>
          </section>

          <WorldFooterSuite
            worldTitle="Aquaria"
            accent={world.accent}
            approachKicker="FLUID ENGINEERING"
            approachTitle="How M Experience Studio Crafts Effortless Depth"
            approachSteps={[
              {
                title: 'Charting the Current',
                desc: 'We study visitor flow so interaction feels weightless and natural across every screen.',
              },
              {
                title: 'Bioluminescent Detail',
                desc: 'Thoughtful lighting, hover responses, and motion accents guide attention without noise.',
              },
              {
                title: 'Deep-Sea Stability',
                desc: 'Engineered for high performance under real-world network and mobile conditions.',
              },
            ]}
            contactHeading="Ready to Dive Deeper with M Experience Studio?"
            onNavigatePath={onNavigatePath}
          />
        </div>
      </div>
    </ExperienceShell>
  )
}
