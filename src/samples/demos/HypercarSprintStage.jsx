import { useEffect, useRef, useState } from 'react'
import { Flame, Gauge, Pause, Play, Zap } from 'lucide-react'

/**
 * 60fps Interactive High-Speed Hypercar Highway / Tunnel Sprint Compositor
 * Animates the real studio Valkyrie hypercar photograph with:
 * - Perspective rushing asphalt & glowing lane markings flying toward/past the camera
 * - Sweeping overhead tunnel light reflections across the crimson bodywork
 * - Spinning radial wheel-blur rotors positioned on front & rear alloys
 * - Volumetric LED headlight cones cutting through rushing wind streaks
 * - Live suspension micro-vibration + acceleration pitch when BOOST is engaged
 */
export default function HypercarSprintStage({
  paintFilter = 'hue-rotate(0deg) saturate(1.12) contrast(1.06)',
  lightsOn = true,
}) {
  const [mode, setMode] = useState('sprint') // 'cruise' | 'sprint' | 'boost'
  const [paused, setPaused] = useState(false)
  const [displayKmh, setDisplayKmh] = useState(248)

  const canvasRef = useRef(null)
  const carWrapRef = useRef(null)
  const frontWheelRef = useRef(null)
  const rearWheelRef = useRef(null)
  const modeRef = useRef(mode)
  const pausedRef = useRef(paused)
  const speedRef = useRef(248)

  useEffect(() => {
    modeRef.current = mode
  }, [mode])

  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const streaks = Array.from({ length: 65 }, () => ({
      x: Math.random(),
      y: Math.random(),
      len: 0.04 + Math.random() * 0.14,
      speed: 0.008 + Math.random() * 0.022,
      alpha: 0.12 + Math.random() * 0.42,
      layer: Math.random() > 0.45 ? 'road' : 'air',
    }))

    const lights = Array.from({ length: 5 }, (_, i) => ({
      x: i * 0.24,
      w: 0.09 + (i % 2) * 0.04,
    }))

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, canvas.clientWidth * dpr)
      canvas.height = Math.max(1, canvas.clientHeight * dpr)
    }
    resize()
    window.addEventListener('resize', resize)

    let rafId = 0
    let wheelAngle = 0
    let roadOffset = 0
    let hudTick = 0

    const tick = (t) => {
      rafId = requestAnimationFrame(tick)
      const w = canvas.width
      const h = canvas.height
      if (!w || !h) return

      const targetKmh = pausedRef.current
        ? 0
        : modeRef.current === 'boost'
          ? 318
          : modeRef.current === 'sprint'
            ? 248
            : 124

      speedRef.current += (targetKmh - speedRef.current) * 0.05
      const spd = speedRef.current
      const norm = spd / 260

      hudTick += 1
      if (hudTick % 6 === 0) {
        setDisplayKmh(Math.round(spd + (spd > 20 ? Math.sin(t * 0.01) * 2 : 0)))
      }

      ctx.clearRect(0, 0, w, h)

      // 1. Rushing Dark Highway Perspective Floor + Glowing Lane Dashes
      const horizonY = h * 0.68
      const roadGrad = ctx.createLinearGradient(0, horizonY, 0, h)
      roadGrad.addColorStop(0, 'rgba(10, 12, 18, 0.0)')
      roadGrad.addColorStop(0.28, 'rgba(18, 22, 32, 0.72)')
      roadGrad.addColorStop(1, 'rgba(8, 10, 15, 0.92)')
      ctx.fillStyle = roadGrad
      ctx.fillRect(0, horizonY, w, h - horizonY)

      roadOffset = (roadOffset + 0.022 * norm) % 1
      // Angled rushing road lane dashes sweeping front-left to back-right
      ctx.save()
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)'
      ctx.lineWidth = Math.max(2, h * 0.006)
      for (let i = -1; i < 8; i += 1) {
        const p = (i / 6 + roadOffset) % 1.2
        const x1 = w * (1.15 - p * 1.35)
        const y1 = h * (0.76 + p * 0.24)
        const x2 = x1 + w * 0.11 * (0.6 + p)
        const y2 = y1 - h * 0.028 * (0.6 + p)
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y2)
        ctx.stroke()
      }

      // Crimson brake/tail ambient ground reflection under chassis
      const underGlow = ctx.createRadialGradient(w * 0.52, h * 0.84, w * 0.02, w * 0.52, h * 0.84, w * 0.36)
      underGlow.addColorStop(0, 'rgba(220, 38, 38, 0.26)')
      underGlow.addColorStop(1, 'rgba(220, 38, 38, 0)')
      ctx.fillStyle = underGlow
      ctx.fillRect(0, horizonY, w, h - horizonY)
      ctx.restore()

      // 2. Sweeping Overhead Highway Tunnel Light Ribbons
      for (const lt of lights) {
        lt.x += 0.011 * norm
        if (lt.x > 1.25) lt.x = -0.25
        const lx = lt.x * w
        const lw = lt.w * w
        const stripGrad = ctx.createLinearGradient(lx, 0, lx + lw, h * 0.65)
        stripGrad.addColorStop(0, 'rgba(255, 255, 255, 0.22)')
        stripGrad.addColorStop(0.5, 'rgba(226, 232, 240, 0.09)')
        stripGrad.addColorStop(1, 'rgba(255, 255, 255, 0)')
        ctx.fillStyle = stripGrad
        ctx.beginPath()
        ctx.moveTo(lx, 0)
        ctx.lineTo(lx + lw, 0)
        ctx.lineTo(lx + lw - w * 0.16, h * 0.7)
        ctx.lineTo(lx - w * 0.16, h * 0.7)
        ctx.closePath()
        ctx.fill()
      }

      // 3. High-Speed Wind & Asphalt Speed Streaks
      for (const s of streaks) {
        s.x += s.speed * (0.4 + norm * 2.1)
        if (s.x > 1.2) {
          s.x = -0.2
          s.y = s.layer === 'road' ? 0.72 + Math.random() * 0.26 : 0.12 + Math.random() * 0.56
        }
        const sx = s.x * w
        const sy = s.y * h
        const slen = s.len * w * (0.5 + norm * 1.45)
        const grad = ctx.createLinearGradient(sx, sy, sx - slen, sy + slen * 0.04)
        const isBoost = modeRef.current === 'boost'
        grad.addColorStop(0, isBoost ? `rgba(255, 110, 110, ${s.alpha})` : `rgba(255, 255, 255, ${s.alpha})`)
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)')
        ctx.strokeStyle = grad
        ctx.lineWidth = s.layer === 'road' ? 2.4 : 1.4
        ctx.beginPath()
        ctx.moveTo(sx, sy)
        ctx.lineTo(sx - slen, sy + slen * 0.04)
        ctx.stroke()
      }

      // 4. Live Chassis Suspension Micro-Vibration & Acceleration Squat
      if (carWrapRef.current) {
        const vibY = spd > 10 ? Math.sin(t * 0.065) * (1.2 + norm * 2.2) : 0
        const vibX = spd > 10 ? Math.cos(t * 0.042) * (0.8 + norm * 1.6) : 0
        const pitch = modeRef.current === 'boost' && !pausedRef.current ? -1.4 : modeRef.current === 'sprint' && !pausedRef.current ? -0.6 : 0
        const zoom = modeRef.current === 'boost' && !pausedRef.current ? 1.07 : 1.03
        carWrapRef.current.style.transform = `translate3d(${vibX.toFixed(2)}px, ${vibY.toFixed(2)}px, 0) rotate(${pitch}deg) scale(${zoom})`
      }

      // 5. Spinning Motion-Blur Alloy Wheel Rotors
      wheelAngle = (wheelAngle - norm * 24) % 360
      if (frontWheelRef.current) {
        frontWheelRef.current.style.transform = `translate(-50%, -50%) scaleX(0.76) rotate(${wheelAngle}deg)`
        frontWheelRef.current.style.opacity = String(Math.min(0.9, norm * 0.85))
      }
      if (rearWheelRef.current) {
        rearWheelRef.current.style.transform = `translate(-50%, -50%) scaleX(0.68) rotate(${wheelAngle}deg)`
        rearWheelRef.current.style.opacity = String(Math.min(0.85, norm * 0.8))
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  const gear = displayKmh > 270 ? 6 : displayKmh > 215 ? 5 : displayKmh > 160 ? 4 : displayKmh > 105 ? 3 : displayKmh > 55 ? 2 : 1
  const gForce = mode === 'boost' && !paused ? '1.68G' : mode === 'sprint' && !paused ? '1.12G' : paused ? '0.00G' : '0.45G'

  return (
    <div
      style={{
        position: 'relative',
        borderRadius: '26px',
        overflow: 'hidden',
        aspectRatio: '16 / 9',
        background: '#050609',
        border: '1px solid rgba(255,255,255,0.14)',
        boxShadow: '0 36px 80px -28px rgba(0,0,0,0.75)',
      }}
    >
      {/* Sprinting Hypercar Photo Layer with Live Suspension Motion & Spinning Wheel Blur */}
      <div
        ref={carWrapRef}
        style={{
          position: 'absolute',
          inset: '-2%',
          transition: 'transform 120ms ease-out',
          willChange: 'transform',
        }}
      >
        <img
          src="/media/demos/hypercar-studio.jpg"
          alt="Valkyrie GT-09 sprinting at high speed"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: `${paintFilter} contrast(1.08) brightness(${lightsOn ? 1.05 : 0.78})`,
            transition: 'filter 0.5s ease',
          }}
        />

        {/* Front Left Alloy Wheel High-Speed Spin Blur Overlay */}
        <div
          ref={frontWheelRef}
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '54.5%',
            top: '71.5%',
            width: '15%',
            aspectRatio: '1',
            borderRadius: '999px',
            background:
              'conic-gradient(from 0deg, rgba(255,255,255,0.34) 0deg, transparent 28deg, rgba(20,20,24,0.45) 60deg, rgba(255,255,255,0.28) 95deg, transparent 130deg, rgba(255,255,255,0.32) 190deg, transparent 235deg, rgba(20,20,24,0.42) 280deg, rgba(255,255,255,0.3) 330deg)',
            filter: 'blur(2.5px)',
            mixBlendMode: 'screen',
            pointerEvents: 'none',
          }}
        />

        {/* Rear Left Alloy Wheel High-Speed Spin Blur Overlay */}
        <div
          ref={rearWheelRef}
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '86.2%',
            top: '65.5%',
            width: '11.5%',
            aspectRatio: '1',
            borderRadius: '999px',
            background:
              'conic-gradient(from 0deg, rgba(255,255,255,0.3) 0deg, transparent 35deg, rgba(20,20,24,0.45) 85deg, rgba(255,255,255,0.25) 140deg, transparent 200deg, rgba(255,255,255,0.28) 270deg, transparent 330deg)',
            filter: 'blur(2.5px)',
            mixBlendMode: 'screen',
            pointerEvents: 'none',
          }}
        />

        {/* Volumetric LED Headlight Forward Cone */}
        {lightsOn && (
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: 0,
              top: '36%',
              width: '44%',
              height: '46%',
              background:
                'radial-gradient(ellipse at 72% 45%, rgba(219,234,254,0.52), rgba(147,197,253,0.16) 44%, transparent 74%)',
              mixBlendMode: 'screen',
              pointerEvents: 'none',
            }}
          />
        )}
      </div>

      {/* 60fps Rushing Highway, Overhead Tunnel Reflections & Wind Streaks Canvas */}
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 3 }}
      />

      {/* Top Live Highway Status & Controls */}
      <div
        style={{
          position: 'absolute',
          top: '1rem',
          left: '1rem',
          right: '1rem',
          zIndex: 5,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.6rem',
        }}
      >
        <span className="mxd-video-badge" style={{ position: 'static' }}>
          <i style={{ background: mode === 'boost' ? '#EF4444' : '#22C55E' }} />
          LIVE HIGHWAY SPRINT · {mode.toUpperCase()}
        </span>

        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          {[
            ['cruise', 'Cruise 124'],
            ['sprint', 'Sprint 248'],
            ['boost', 'Max Boost 318'],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setPaused(false)
                setMode(id)
              }}
              style={{
                padding: '0.4rem 0.85rem',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.24)',
                background: mode === id && !paused ? (id === 'boost' ? '#DC2626' : '#FFFFFF') : 'rgba(9,9,11,0.72)',
                color: mode === id && !paused ? (id === 'boost' ? '#FFFFFF' : '#09090B') : '#FFFFFF',
                fontSize: '0.7rem',
                fontWeight: 700,
                cursor: 'pointer',
                backdropFilter: 'blur(8px)',
              }}
            >
              {id === 'boost' && <Flame size={11} style={{ display: 'inline', marginRight: 4 }} />}
              {label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume sprint' : 'Pause sprint'}
            style={{
              width: 32,
              height: 32,
              borderRadius: 999,
              border: '1px solid rgba(255,255,255,0.24)',
              background: 'rgba(9,9,11,0.78)',
              color: '#FFFFFF',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
            }}
          >
            {paused ? <Play size={13} /> : <Pause size={13} />}
          </button>
        </div>
      </div>

      {/* Bottom Live Cockpit Telemetry Bar */}
      <div
        style={{
          position: 'absolute',
          bottom: '1rem',
          left: '1rem',
          right: '1rem',
          zIndex: 5,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          padding: '0.85rem 1.25rem',
          borderRadius: '16px',
          background: 'rgba(5,6,9,0.78)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.14)',
          color: '#FFFFFF',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
          <Gauge size={18} color="#EF4444" />
          <strong style={{ fontFamily: 'var(--f-syne)', fontSize: '2rem', lineHeight: 1, color: mode === 'boost' ? '#EF4444' : '#FFFFFF' }}>
            {displayKmh}
          </strong>
          <small style={{ opacity: 0.7, fontSize: '0.72rem', letterSpacing: '0.14em' }}>KM/H</small>
        </div>

        <div style={{ display: 'flex', gap: '1.35rem', fontSize: '0.78rem', fontWeight: 700 }}>
          <span>GEAR <strong style={{ color: '#EF4444' }}>0{gear}</strong></span>
          <span>FORCE <strong style={{ color: '#60A5FA' }}>{gForce}</strong></span>
          <span><Zap size={12} color="#FACC15" style={{ display: 'inline', marginRight: 3 }} /> 980 PS AWD</span>
        </div>
      </div>
    </div>
  )
}
