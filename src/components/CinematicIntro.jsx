import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useReducedMotion } from '../hooks/useReducedMotion'

const BRAND_LETTERS = ['M', 'A', 'A', 'B']

/**
 * High-level visual cinematic pre-entry sequence for Maab Tech Studio.
 * Combines a real-time 3D-projected geodesic core + anamorphic light field on Canvas 2D
 * with a precision SVG reticle, masked letter-by-letter title reveal, live telemetry,
 * and a split cinema-shutter curtain transition into the main Hero.
 */
export default function CinematicIntro({ onRevealStart, onComplete }) {
  const prefersReducedMotion = useReducedMotion()
  const rootRef = useRef(null)
  const canvasRef = useRef(null)
  const progressNumRef = useRef(null)
  const progressFillRef = useRef(null)
  const timelineRef = useRef(null)
  const hasExitedRef = useRef(false)
  const [isExiting, setIsExiting] = useState(false)

  // Real-time canvas animation state shared with GSAP timeline
  const visualStateRef = useRef({
    flareIntensity: 0,
    coreScale: 0.18,
    coreAlpha: 0,
    shockwave: 0,
    warpSpeed: 1,
    fadeOut: 1,
    pointerX: 0,
    pointerY: 0,
  })

  // Lock page scrolling while the intro owns the viewport
  useEffect(() => {
    const prevHtmlOverflow = document.documentElement.style.overflow
    const prevBodyOverflow = document.body.style.overflow
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyOverflow
    }
  }, [])

  // Respect prefers-reduced-motion by entering immediately
  useEffect(() => {
    if (!prefersReducedMotion) return
    onRevealStart?.()
    onComplete?.()
  }, [prefersReducedMotion, onRevealStart, onComplete])

  // Real-time 3D Geodesic Core + Anamorphic Volumetric Light Canvas
  useEffect(() => {
    if (prefersReducedMotion) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 1.75)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const onPointerMove = (e) => {
      visualStateRef.current.pointerX = (e.clientX / width - 0.5) * 2
      visualStateRef.current.pointerY = (e.clientY / height - 0.5) * 2
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    // Build an icosahedron-inspired 3D wireframe lattice (golden ratio vertices)
    const phi = (1 + Math.sqrt(5)) / 2
    const rawVerts = [
      [-1, phi, 0],
      [1, phi, 0],
      [-1, -phi, 0],
      [1, -phi, 0],
      [0, -1, phi],
      [0, 1, phi],
      [0, -1, -phi],
      [0, 1, -phi],
      [phi, 0, -1],
      [phi, 0, 1],
      [-phi, 0, -1],
      [-phi, 0, 1],
    ].map(([x, y, z]) => {
      const len = Math.hypot(x, y, z)
      return { x: x / len, y: y / len, z: z / len }
    })

    const edges = []
    for (let i = 0; i < rawVerts.length; i++) {
      for (let j = i + 1; j < rawVerts.length; j++) {
        const d = Math.hypot(
          rawVerts[i].x - rawVerts[j].x,
          rawVerts[i].y - rawVerts[j].y,
          rawVerts[i].z - rawVerts[j].z
        )
        if (d < 1.12) edges.push([i, j])
      }
    }

    // 3D depth-sorted orbital dust particles
    const particleCount = width < 640 ? 75 : 135
    const particles = Array.from({ length: particleCount }, (_, i) => {
      const angle = (i / particleCount) * Math.PI * 2 * 3.7
      const radius = 0.22 + Math.random() * 0.85
      return {
        angle,
        radius,
        yOffset: (Math.random() - 0.5) * 0.9,
        speed: (0.14 + Math.random() * 0.34) * (i % 2 === 0 ? 1 : -1),
        size: 0.7 + Math.random() * 1.9,
        warmth: Math.random(),
        phase: Math.random() * Math.PI * 2,
      }
    })

    let smoothPx = 0
    let smoothPy = 0
    let rafId = 0
    const startTime = performance.now()

    const project = (x, y, z, cx, cy, baseRadius, fov) => {
      const perspective = fov / (fov + z * baseRadius)
      return {
        sx: cx + x * baseRadius * perspective,
        sy: cy + y * baseRadius * perspective,
        scale: perspective,
        z,
      }
    }

    const render = (now) => {
      const t = (now - startTime) * 0.001
      const st = visualStateRef.current

      smoothPx += (st.pointerX - smoothPx) * 0.06
      smoothPy += (st.pointerY - smoothPy) * 0.06

      ctx.clearRect(0, 0, width, height)

      if (st.fadeOut <= 0.004) {
        rafId = requestAnimationFrame(render)
        return
      }

      const cx = width * 0.5 + smoothPx * 18
      const cy = height * 0.5 + smoothPy * 12
      const minDim = Math.min(width, height)
      const baseRadius = minDim * 0.34 * st.coreScale
      const fov = minDim * 1.35

      ctx.save()
      ctx.globalAlpha = st.fadeOut

      // 1. Deep Atmospheric Core Bloom (Copper + Indigo Cinema Depth)
      const bloomRadius = minDim * (0.48 + st.flareIntensity * 0.22)
      const radial = ctx.createRadialGradient(cx, cy, 4, cx, cy, bloomRadius)
      radial.addColorStop(0, `rgba(242, 206, 152, ${0.22 * st.flareIntensity})`)
      radial.addColorStop(0.28, `rgba(201, 122, 75, ${0.15 * st.flareIntensity})`)
      radial.addColorStop(0.62, `rgba(72, 73, 108, ${0.09 * st.flareIntensity})`)
      radial.addColorStop(1, 'rgba(12, 9, 11, 0)')
      ctx.fillStyle = radial
      ctx.fillRect(0, 0, width, height)

      // 2. Anamorphic Horizontal Optical Lens Streak
      if (st.flareIntensity > 0.02) {
        const streakW = width * (0.65 + st.flareIntensity * 0.45)
        const streakH = Math.max(2, minDim * 0.005)
        const streakGrad = ctx.createLinearGradient(
          cx - streakW * 0.5,
          cy,
          cx + streakW * 0.5,
          cy
        )
        streakGrad.addColorStop(0, 'rgba(201, 122, 75, 0)')
        streakGrad.addColorStop(0.28, `rgba(201, 122, 75, ${0.18 * st.flareIntensity})`)
        streakGrad.addColorStop(0.5, `rgba(255, 241, 214, ${0.62 * st.flareIntensity})`)
        streakGrad.addColorStop(0.72, `rgba(201, 122, 75, ${0.18 * st.flareIntensity})`)
        streakGrad.addColorStop(1, 'rgba(201, 122, 75, 0)')

        ctx.fillStyle = streakGrad
        ctx.fillRect(cx - streakW * 0.5, cy - streakH * 0.5, streakW, streakH)

        // Wide soft anamorphic halo
        const haloGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, streakW * 0.42)
        haloGrad.addColorStop(0, `rgba(251, 232, 198, ${0.16 * st.flareIntensity})`)
        haloGrad.addColorStop(1, 'rgba(251, 232, 198, 0)')
        ctx.save()
        ctx.translate(cx, cy)
        ctx.scale(1, 0.08)
        ctx.fillStyle = haloGrad
        ctx.beginPath()
        ctx.arc(0, 0, streakW * 0.42, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      // 3. 3D-Projected Rotating Geodesic Engineering Core & Orbital Rings
      if (st.coreAlpha > 0.01) {
        const rotY = t * 0.42 * st.warpSpeed + smoothPx * 0.45
        const rotX = t * 0.24 * st.warpSpeed + smoothPy * 0.32
        const cosY = Math.cos(rotY)
        const sinY = Math.sin(rotY)
        const cosX = Math.cos(rotX)
        const sinX = Math.sin(rotX)

        const projected = rawVerts.map((v) => {
          const x1 = v.x * cosY - v.z * sinY
          const z1 = v.x * sinY + v.z * cosY
          const y2 = v.y * cosX - z1 * sinX
          const z2 = v.y * sinX + z1 * cosX
          return project(x1, y2, z2, cx, cy, baseRadius, fov)
        })

        // Wireframe geodesic edges
        ctx.lineWidth = 0.85
        for (let i = 0; i < edges.length; i++) {
          const a = projected[edges[i][0]]
          const b = projected[edges[i][1]]
          const depthAlpha = Math.max(0.08, Math.min(0.45, ((a.z + b.z) * 0.5 + 1.35) * 0.22))
          ctx.strokeStyle = `rgba(232, 195, 146, ${depthAlpha * st.coreAlpha})`
          ctx.beginPath()
          ctx.moveTo(a.sx, a.sy)
          ctx.lineTo(b.sx, b.sy)
          ctx.stroke()
        }

        // Glowing vertex nodes
        for (let i = 0; i < projected.length; i++) {
          const p = projected[i]
          const nodeAlpha = Math.max(0.18, Math.min(0.85, (p.z + 1.2) * 0.42)) * st.coreAlpha
          ctx.fillStyle = `rgba(255, 236, 204, ${nodeAlpha})`
          ctx.beginPath()
          ctx.arc(p.sx, p.sy, Math.max(1.2, 2.2 * p.scale), 0, Math.PI * 2)
          ctx.fill()
        }

        // Two tilted 3D gyroscopic orbital rings
        const drawGyroRing = (ringRadius, tiltX, tiltZ, spinSpeed, colorRgb, alphaMult) => {
          const segments = 72
          ctx.beginPath()
          for (let s = 0; s <= segments; s++) {
            const a = (s / segments) * Math.PI * 2 + t * spinSpeed
            let rx = Math.cos(a) * ringRadius
            let ry = Math.sin(a) * ringRadius
            let rz = 0
            // Tilt X
            const y1 = ry * Math.cos(tiltX) - rz * Math.sin(tiltX)
            const z1 = ry * Math.sin(tiltX) + rz * Math.cos(tiltX)
            // Tilt Z
            const x2 = rx * Math.cos(tiltZ) - y1 * Math.sin(tiltZ)
            const y2 = rx * Math.sin(tiltZ) + y1 * Math.cos(tiltZ)
            const pt = project(x2, y2, z1, cx, cy, baseRadius, fov)
            if (s === 0) ctx.moveTo(pt.sx, pt.sy)
            else ctx.lineTo(pt.sx, pt.sy)
          }
          ctx.strokeStyle = `rgba(${colorRgb}, ${alphaMult * st.coreAlpha})`
          ctx.lineWidth = 1
          ctx.stroke()
        }

        drawGyroRing(1.36, 1.08 + smoothPy * 0.15, 0.35 + t * 0.12, 0.35, '223, 196, 152', 0.24)
        drawGyroRing(1.62, -0.92 + smoothPx * 0.15, -0.42 - t * 0.09, -0.25, '201, 122, 75', 0.2)
      }

      // 4. Shockwave Light Pulse Ring (fires at monogram lock)
      if (st.shockwave > 0.005 && st.shockwave < 0.995) {
        const waveR = minDim * (0.08 + st.shockwave * 0.72)
        const waveAlpha = (1 - st.shockwave) * 0.55
        ctx.strokeStyle = `rgba(246, 219, 173, ${waveAlpha})`
        ctx.lineWidth = 1.6 * (1 - st.shockwave * 0.7)
        ctx.beginPath()
        ctx.arc(cx, cy, waveR, 0, Math.PI * 2)
        ctx.stroke()
      }

      // 5. Spatial Floating Dust & Spark Field
      const fieldScale = Math.max(width, height) * 0.58
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        const curA = p.angle + t * p.speed * st.warpSpeed
        const px = Math.cos(curA) * p.radius * (0.75 + st.coreScale * 0.35)
        const pz = Math.sin(curA) * p.radius
        const py = p.yOffset + Math.sin(t * 0.8 + p.phase) * 0.05
        const pt = project(px, py, pz, cx, cy, fieldScale, fov)

        if (pt.sx < -20 || pt.sx > width + 20 || pt.sy < -20 || pt.sy > height + 20) continue
        const twinkle = 0.45 + 0.55 * Math.sin(t * 2.2 + p.phase)
        const alpha = Math.max(0.05, Math.min(0.75, (pt.z + 1.1) * 0.38)) * twinkle * st.coreAlpha
        const rgb = p.warmth > 0.45 ? '242, 210, 155' : '201, 122, 75'
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`
        ctx.beginPath()
        ctx.arc(pt.sx, pt.sy, Math.max(0.6, p.size * pt.scale), 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.restore()
      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [prefersReducedMotion])

  // Smooth Split-Shutter Exit Routine (shared by auto-finish & Skip button)
  const triggerExit = useCallback(() => {
    if (hasExitedRef.current) return
    hasExitedRef.current = true
    setIsExiting(true)

    timelineRef.current?.kill()

    const root = rootRef.current
    if (!root) {
      onRevealStart?.()
      onComplete?.()
      return
    }

    const st = visualStateRef.current
    const topShutter = root.querySelector('.cine-shutter--top')
    const bottomShutter = root.querySelector('.cine-shutter--bottom')
    const topBar = root.querySelector('.cine-bar--top')
    const bottomBar = root.querySelector('.cine-bar--bottom')
    const stage = root.querySelector('.cine-stage')
    const seam = root.querySelector('.cine-seam')
    const huds = root.querySelectorAll('.cine-hud, .cine-skip')

    const exitTl = gsap.timeline({
      onComplete: () => onComplete?.(),
    })

    exitTl
      .to(huds, { opacity: 0, duration: 0.28, ease: 'power2.out' }, 0)
      .to(
        stage,
        {
          scale: 1.09,
          opacity: 0,
          filter: 'blur(8px)',
          duration: 0.46,
          ease: 'power3.in',
        },
        0
      )
      .to(
        st,
        {
          coreScale: 1.65,
          warpSpeed: 3.2,
          fadeOut: 0,
          duration: 0.55,
          ease: 'power3.in',
        },
        0
      )
      .fromTo(
        seam,
        { scaleX: 0.15, opacity: 0.95 },
        { scaleX: 1, opacity: 0, duration: 0.55, ease: 'power3.out' },
        0.08
      )
      .add(() => {
        onRevealStart?.()
      }, 0.24)
      .to(
        topShutter,
        { yPercent: -102, duration: 0.88, ease: 'power4.inOut' },
        0.18
      )
      .to(
        bottomShutter,
        { yPercent: 102, duration: 0.88, ease: 'power4.inOut' },
        0.18
      )
      .to(topBar, { yPercent: -105, duration: 0.62, ease: 'power3.inOut' }, 0.12)
      .to(bottomBar, { yPercent: 105, duration: 0.62, ease: 'power3.inOut' }, 0.12)
  }, [onComplete, onRevealStart])

  // Master GSAP 4-Beat Cinematic Timeline
  useEffect(() => {
    if (prefersReducedMotion) return
    const root = rootRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      const st = visualStateRef.current
      const progressObj = { value: 0 }

      const seam = root.querySelector('.cine-seam')
      const crest = root.querySelector('.cine-crest')
      const ringOuter = root.querySelector('.cine-crest__ring-outer')
      const ringMid = root.querySelector('.cine-crest__ring-mid')
      const ringInner = root.querySelector('.cine-crest__ring-inner')
      const monogram = root.querySelector('.cine-crest__monogram')
      const chars = root.querySelectorAll('.cine-char')
      const subtitle = root.querySelector('.cine-subtitle')
      const rule = root.querySelector('.cine-rule')
      const disciplines = root.querySelector('.cine-disciplines')
      const huds = root.querySelectorAll('.cine-hud, .cine-skip')

      // Initial states
      gsap.set([crest, ringInner], { scale: 0.72, opacity: 0 })
      gsap.set(monogram, { opacity: 0, scale: 0.78, filter: 'blur(12px)' })
      gsap.set(chars, { yPercent: 118, opacity: 0, filter: 'blur(10px)' })
      gsap.set(subtitle, { yPercent: 115, opacity: 0 })
      gsap.set(rule, { scaleX: 0, opacity: 0 })
      gsap.set(disciplines, { y: 14, opacity: 0 })
      gsap.set(huds, { opacity: 0, y: 8 })

      // Continuous subtle reticle orbit
      gsap.to(ringOuter, { rotation: 360, duration: 24, repeat: -1, ease: 'none' })

      const tl = gsap.timeline()
      timelineRef.current = tl

      // Live progress telemetry (000 -> 100%) across the 3.4s build
      tl.to(
        progressObj,
        {
          value: 100,
          duration: 3.35,
          ease: 'power2.inOut',
          onUpdate: () => {
            const pct = Math.round(progressObj.value)
            if (progressNumRef.current) {
              progressNumRef.current.textContent = `${String(pct).padStart(3, '0')}%`
            }
            if (progressFillRef.current) {
              progressFillRef.current.style.transform = `scaleX(${progressObj.value / 100})`
            }
          },
        },
        0.1
      )

      // BEAT 1 (0.0s -> 1.05s): Horizon Ignition + HUD + 3D Core Boot
      tl.to(
        seam,
        { scaleX: 1, opacity: 0.9, duration: 0.78, ease: 'power3.inOut' },
        0.05
      )
        .to(seam, { opacity: 0, duration: 0.45, ease: 'power2.out' }, 0.82)
        .to(
          st,
          {
            flareIntensity: 1,
            coreScale: 1,
            coreAlpha: 1,
            duration: 1.25,
            ease: 'expo.out',
          },
          0.1
        )
        .to(
          huds,
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.08, ease: 'power3.out' },
          0.25
        )

      // BEAT 2 (0.65s -> 1.75s): Reticle Forge & Monogram Lock + Shockwave
      tl.to(
        crest,
        { scale: 1, opacity: 1, duration: 0.85, ease: 'power3.out' },
        0.62
      )
        .to(
          ringMid,
          { strokeDashoffset: 0, rotation: 90, duration: 1.05, ease: 'power3.inOut' },
          0.66
        )
        .to(
          ringInner,
          { scale: 1, opacity: 1, duration: 0.65, ease: 'back.out(1.4)' },
          0.86
        )
        .to(
          monogram,
          {
            opacity: 1,
            scale: 1,
            filter: 'blur(0px)',
            duration: 0.78,
            ease: 'power4.out',
          },
          0.95
        )
        .to(
          st,
          {
            shockwave: 1,
            duration: 1.15,
            ease: 'power2.out',
          },
          1.08
        )

      // BEAT 3 (1.65s -> 3.35s): Monumental MAAB TECH STUDIO Title Reveal
      tl.to(
        chars,
        {
          yPercent: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.92,
          stagger: 0.075,
          ease: 'power4.out',
        },
        1.55
      )
        .to(
          subtitle,
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
          },
          2.05
        )
        .to(
          rule,
          { scaleX: 1, opacity: 1, duration: 0.72, ease: 'power3.out' },
          2.25
        )
        .to(
          disciplines,
          { y: 0, opacity: 1, duration: 0.68, ease: 'power3.out' },
          2.4
        )
        // Subtle calm breathe before cinema shutters part
        .to(st, { flareIntensity: 1.28, duration: 0.55, ease: 'sine.inOut' }, 2.9)
        .add(() => {
          triggerExit()
        }, 3.55)
    }, root)

    return () => ctx.revert()
  }, [prefersReducedMotion, triggerExit])

  // Keyboard shortcuts to skip (Escape / Space / Enter)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        triggerExit()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [triggerExit])

  if (prefersReducedMotion) return null

  return (
    <div
      ref={rootRef}
      className={`cine-intro ${isExiting ? 'is-exiting' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Maab Tech Studio Cinematic Introduction"
    >
      {/* Split Shutter Blades */}
      <div className="cine-shutter cine-shutter--top" aria-hidden="true" />
      <div className="cine-shutter cine-shutter--bottom" aria-hidden="true" />

      {/* 3D Geodesic Core & Volumetric Light Canvas */}
      <canvas ref={canvasRef} className="cine-canvas" aria-hidden="true" />

      {/* Cinema Vignette & Anamorphic Letterbox Bars */}
      <div className="cine-vignette" aria-hidden="true" />
      <div className="cine-bar cine-bar--top" aria-hidden="true" />
      <div className="cine-bar cine-bar--bottom" aria-hidden="true" />

      {/* Luminous Horizon Seam */}
      <div className="cine-seam" aria-hidden="true" />

      {/* Corner Telemetry HUD */}
      <div className="cine-hud cine-hud--tl" aria-hidden="true">
        <span className="cine-hud__pulse" />
        <span>MAAB // CORE SEQUENCE 01</span>
      </div>

      <div className="cine-hud cine-hud--tr" aria-hidden="true">
        <span>BENGALURU · 13.10° N 77.59° E</span>
      </div>

      <div className="cine-hud cine-hud--bl" aria-hidden="true">
        <div className="cine-progress">
          <span ref={progressNumRef} className="cine-progress__num">
            000%
          </span>
          <div className="cine-progress__track">
            <div ref={progressFillRef} className="cine-progress__fill" />
          </div>
          <span>INIT</span>
        </div>
      </div>

      {/* Central Monumental Stage */}
      <div className="cine-stage">
        <div className="cine-core">
          <div className="cine-crest" aria-hidden="true">
            <svg className="cine-crest__svg" viewBox="0 0 140 140">
              <circle className="cine-crest__ring-outer" cx="70" cy="70" r="64" />
              <circle className="cine-crest__ring-mid" cx="70" cy="70" r="54" />
              <circle className="cine-crest__ring-inner" cx="70" cy="70" r="44" />
              <g className="cine-crest__ticks">
                <line x1="70" y1="2" x2="70" y2="11" />
                <line x1="70" y1="129" x2="70" y2="138" />
                <line x1="2" y1="70" x2="11" y2="70" />
                <line x1="129" y1="70" x2="138" y2="70" />
              </g>
            </svg>
            <span className="cine-crest__monogram">M</span>
          </div>

          <div className="cine-wordmark">
            <div className="cine-title-mask">
              <h1 className="cine-title" aria-label="Maab Tech Studio">
                {BRAND_LETTERS.map((letter, idx) => (
                  <span key={`${letter}-${idx}`} className="cine-char" aria-hidden="true">
                    {letter}
                  </span>
                ))}
              </h1>
            </div>

            <div className="cine-subtitle-mask">
              <p className="cine-subtitle">Tech Studio</p>
            </div>

            <div className="cine-rule" aria-hidden="true" />

            <div className="cine-disciplines">
              <span>Web Software</span>
              <span className="cine-disciplines__dot" aria-hidden="true" />
              <span>Interactive 3D</span>
              <span className="cine-disciplines__dot" aria-hidden="true" />
              <span>Creative Systems</span>
            </div>
          </div>
        </div>
      </div>

      {/* Skip Intro Button */}
      <button
        type="button"
        className="cine-skip"
        onClick={triggerExit}
        aria-label="Skip cinematic introduction"
      >
        <span>Enter Studio</span>
        <span className="cine-skip__arrow" aria-hidden="true">
          →
        </span>
      </button>
    </div>
  )
}
