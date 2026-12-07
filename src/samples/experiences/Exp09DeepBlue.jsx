import { useEffect, useRef, useState } from 'react'
import { Waves } from 'lucide-react'
import ExperienceShell from '../components/ExperienceShell'
import { getExperienceBySlug } from '../samplesData'

const OCEAN_ZONES = [
  {
    id: 'sunlight',
    name: 'Epipelagic · Sunlight Zone',
    depth: 40,
    pressure: '5 ATM',
    temp: '24°C',
    bgTop: '#0b4b6f',
    bgBot: '#062640',
    species: 'Giant Oceanic Manta Ray (Mobula birostris)',
    note: 'Warm sunlit rays refract through clear currents where schooling rays glide effortlessly.',
  },
  {
    id: 'twilight',
    name: 'Mesopelagic · Twilight Zone',
    depth: 420,
    pressure: '43 ATM',
    temp: '11°C',
    bgTop: '#062c49',
    bgBot: '#041628',
    species: 'Crystal Comb Jelly (Beroe forskalii)',
    note: 'Faint cerulean light fades as translucent organisms ignite their own cyan bioluminescence.',
  },
  {
    id: 'midnight',
    name: 'Bathypelagic · Midnight Zone',
    depth: 1800,
    pressure: '181 ATM',
    temp: '4°C',
    bgTop: '#031526',
    bgBot: '#020b15',
    species: 'Deep-Sea Crown Jellyfish (Atolla wyvillei)',
    note: 'Complete solar absence punctuated only by drifting marine snow and electric blue alarms.',
  },
  {
    id: 'abyss',
    name: 'Abyssopelagic · The Trench',
    depth: 4000,
    pressure: '401 ATM',
    temp: '1.8°C',
    bgTop: '#020c17',
    bgBot: '#01060d',
    species: 'Abyssal Bioluminescent Siphonophore',
    note: 'Near-freezing stillness at 4,000 meters where delicate glowing filaments drift like living galaxies.',
  },
]

export default function Exp09DeepBlue({ onNavigatePath }) {
  const experience = getExperienceBySlug('deep-blue')
  const canvasRef = useRef(null)
  const [zoneIdx, setZoneIdx] = useState(0)
  const zoneRef = useRef(0)

  useEffect(() => {
    zoneRef.current = zoneIdx
  }, [zoneIdx])

  // Volumetric Ocean Canvas (God-rays, Bioluminescent Plankton, Animated Jellyfish & Manta)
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

    const particles = Array.from({ length: 85 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.4 + 0.6,
      vy: -Math.random() * 0.45 - 0.12,
      phase: Math.random() * Math.PI * 2,
    }))

    const jellies = Array.from({ length: 4 }, (_, i) => ({
      x: (i + 1) * (w / 5),
      y: h * (0.28 + (i % 2) * 0.28),
      size: 26 + i * 7,
      phase: i * 1.6,
    }))

    let mouseX = w * 0.5
    const onMove = (e) => {
      mouseX = e.clientX
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    let rafId = 0
    let t = 0

    const draw = () => {
      rafId = requestAnimationFrame(draw)
      t += 0.02
      const z = OCEAN_ZONES[zoneRef.current]

      const bg = ctx.createLinearGradient(0, 0, 0, h)
      bg.addColorStop(0, z.bgTop)
      bg.addColorStop(1, z.bgBot)
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, w, h)

      // Volumetric God-Rays (fade out in deeper zones)
      const rayStrength = Math.max(0.03, 0.2 - zoneRef.current * 0.055)
      for (let i = 0; i < 6; i += 1) {
        const rx = w * (0.12 + i * 0.16) + Math.sin(t * 0.5 + i) * 35
        const grad = ctx.createLinearGradient(rx, 0, rx + 70, h * 0.85)
        grad.addColorStop(0, `rgba(110, 240, 230, ${rayStrength})`)
        grad.addColorStop(1, 'rgba(110, 240, 230, 0)')
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.moveTo(rx - 30, 0)
        ctx.lineTo(rx + 45, 0)
        ctx.lineTo(rx + 150, h * 0.9)
        ctx.lineTo(rx - 70, h * 0.9)
        ctx.closePath()
        ctx.fill()
      }

      // Animated Glowing Jellyfish
      jellies.forEach((j) => {
        const pulse = Math.sin(t * 1.8 + j.phase)
        j.y += pulse * 0.35 - 0.12
        j.x += Math.sin(t * 0.5 + j.phase) * 0.3 + (mouseX / w - 0.5) * 0.25
        if (j.y < -80) j.y = h + 60
        if (j.x < -60) j.x = w + 60
        if (j.x > w + 60) j.x = -60

        const glowAlpha = 0.22 + zoneRef.current * 0.16
        ctx.save()
        ctx.translate(j.x, j.y)
        ctx.beginPath()
        ctx.arc(0, 0, j.size * (1 + pulse * 0.08), Math.PI, 0)
        ctx.fillStyle = `rgba(91, 242, 216, ${glowAlpha})`
        ctx.shadowColor = '#5BF2D8'
        ctx.shadowBlur = 18
        ctx.fill()

        // Flowing tentacles
        ctx.strokeStyle = `rgba(130, 248, 232, ${glowAlpha * 0.85})`
        ctx.lineWidth = 1.2
        for (let k = -2; k <= 2; k += 1) {
          ctx.beginPath()
          ctx.moveTo(k * (j.size * 0.3), 0)
          ctx.quadraticCurveTo(
            k * 10 + Math.sin(t * 2.2 + k) * 12,
            j.size * 1.1,
            k * 6 - Math.sin(t * 2 + k) * 14,
            j.size * 2.2
          )
          ctx.stroke()
        }
        ctx.restore()
      })

      // Bioluminescent Plankton & Bubbles
      particles.forEach((p) => {
        p.y += p.vy
        p.x += Math.sin(t + p.phase) * 0.25
        if (p.y < -10) {
          p.y = h + 10
          p.x = Math.random() * w
        }
        const glow = 0.25 + (Math.sin(t * 2 + p.phase) * 0.5 + 0.5) * 0.55
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(110, 250, 232, ${glow})`
        ctx.fill()
      })
    }
    draw()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  const zone = OCEAN_ZONES[zoneIdx]

  return (
    <ExperienceShell experience={experience} onNavigatePath={onNavigatePath}>
      <div className="mxs-exp09">
        <canvas ref={canvasRef} className="mxs-exp09__canvas" />

        <div className="mxs-exp09__hud">
          <div className="mxs-container mxs-exp09__grid">
            <div className="mxs-exp09__info">
              <span className="mxs-exp09__kicker">
                <Waves size={14} /> DEEP BLUE EXPEDITION · DEPTH {zone.depth}M
              </span>
              <h1 className="mxs-exp09__title">{zone.name}</h1>
              <p className="mxs-exp09__desc">{zone.note}</p>

              <div className="mxs-exp09__species">
                <span>SONAR DISCOVERY</span>
                <strong>{zone.species}</strong>
              </div>

              <div className="mxs-exp09__metrics">
                <div>
                  <span>DEPTH</span>
                  <strong>{zone.depth} m</strong>
                </div>
                <div>
                  <span>PRESSURE</span>
                  <strong>{zone.pressure}</strong>
                </div>
                <div>
                  <span>WATER TEMP</span>
                  <strong>{zone.temp}</strong>
                </div>
              </div>
            </div>

            <aside className="mxs-exp09__depth-control" aria-label="Ocean depth zone selector">
              <span className="mxs-exp09__depth-label">DESCEND THROUGH OCEAN ZONES</span>
              {OCEAN_ZONES.map((z, idx) => (
                <button
                  key={z.id}
                  type="button"
                  className={`mxs-exp09__zone-btn ${zoneIdx === idx ? 'is-active' : ''}`}
                  onClick={() => setZoneIdx(idx)}
                >
                  <span>{z.depth}m</span>
                  <strong>{z.name.split('·')[1]?.trim()}</strong>
                </button>
              ))}
            </aside>
          </div>
        </div>
      </div>
    </ExperienceShell>
  )
}
