import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useReducedMotion } from '../hooks/useReducedMotion'

const BRAND_LETTERS = ['M', 'A', 'A', 'B']

const PILLARS = [
  {
    num: '01',
    title: 'Web Software',
    desc: 'High-speed platforms, custom web apps & engineered digital products.',
  },
  {
    num: '02',
    title: 'Interactive 3D',
    desc: 'WebGL worlds, spatial motion & cinema-grade browser experiences.',
  },
  {
    num: '03',
    title: 'Creative Systems',
    desc: 'Editorial direction, brand identity, writing & visual storytelling.',
  },
]

/**
 * 4-Scene (~9.2s) Visual Cinematic Pre-Entry Sequence for Maab Tech Studio.
 *  - Scene 1 (0.0s -> 2.3s): 3D Perspective Architectural Grid + Horizon Flare ("Where Code Meets Craft")
 *  - Scene 2 (2.3s -> 4.6s): 3D Geodesic Core + Gyroscopic Orbits (3 Capability Pillar Cards)
 *  - Scene 3 (4.6s -> 6.8s): Radiant Vortex + Concentric Monogram Forge ("M" + "MAAB Tech Studio")
 *  - Scene 4 (6.8s -> 9.2s): Starlit Ember Atmosphere + Grand Welcome Board -> Split Shutter Reveal
 */
export default function CinematicIntro({ onRevealStart, onComplete }) {
  const prefersReducedMotion = useReducedMotion()
  const rootRef = useRef(null)
  const canvasRef = useRef(null)
  const timelineRef = useRef(null)
  const hasExitedRef = useRef(false)
  const [isExiting, setIsExiting] = useState(false)

  // Shared real-time canvas weights smoothly morphed across the 4 scenes by GSAP
  const sceneStateRef = useRef({
    gridWeight: 0,      // Scene 1: 3D perspective architectural horizon grid
    coreWeight: 0,      // Scene 2: 3D geodesic icosahedron + gyroscopic rings
    vortexWeight: 0,    // Scene 3: Concentric golden wave rings & radiant forge
    welcomeWeight: 0,   // Scene 4: Warm regal starlit ember atmosphere
    flareIntensity: 0,
    shockwave: 0,
    warpSpeed: 1,
    fadeOut: 1,
    pointerX: 0,
    pointerY: 0,
  })

  // Lock page scrolling during cinematic intro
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

  // Instant entry for reduced-motion users
  useEffect(() => {
    if (!prefersReducedMotion) return
    onRevealStart?.()
    onComplete?.()
  }, [prefersReducedMotion, onRevealStart, onComplete])

  // Real-time 4-Scene Canvas Engine (60 FPS, DPR capped at 1.75)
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
      sceneStateRef.current.pointerX = (e.clientX / width - 0.5) * 2
      sceneStateRef.current.pointerY = (e.clientY / height - 0.5) * 2
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    // Geodesic icosahedron vertices + edges (Scene 2)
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

    // Floating depth-sorted embers & starfield (shared across scenes)
    const particleCount = width < 640 ? 75 : 145
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      angle: (i / particleCount) * Math.PI * 2 * 3.9,
      radius: 0.24 + Math.random() * 0.85,
      yOffset: (Math.random() - 0.5) * 0.9,
      speed: (0.14 + Math.random() * 0.34) * (i % 2 === 0 ? 1 : -1),
      driftY: 0.015 + Math.random() * 0.035,
      size: 0.75 + Math.random() * 2.0,
      warmth: Math.random(),
      phase: Math.random() * Math.PI * 2,
    }))

    let smoothPx = 0
    let smoothPy = 0
    let rafId = 0
    const startTime = performance.now()

    const project = (x, y, z, cx, cy, scaleR, fov) => {
      const p = fov / (fov + z * scaleR)
      return { sx: cx + x * scaleR * p, sy: cy + y * scaleR * p, scale: p, z }
    }

    const render = (now) => {
      const t = (now - startTime) * 0.001
      const st = sceneStateRef.current

      smoothPx += (st.pointerX - smoothPx) * 0.06
      smoothPy += (st.pointerY - smoothPy) * 0.06

      ctx.clearRect(0, 0, width, height)

      if (st.fadeOut <= 0.004) {
        rafId = requestAnimationFrame(render)
        return
      }

      const cx = width * 0.5 + smoothPx * 20
      const cy = height * 0.5 + smoothPy * 14
      const minDim = Math.min(width, height)
      const fov = minDim * 1.32

      ctx.save()
      ctx.globalAlpha = st.fadeOut

      // -----------------------------------------------------------------------
      // SCENE 1 VISUALS: 3D Perspective Architectural Grid & Horizon Flare
      // -----------------------------------------------------------------------
      if (st.gridWeight > 0.01) {
        const gw = st.gridWeight
        const horizonY = height * 0.54 + smoothPy * 10

        // Warm horizon glow
        const hGlow = ctx.createRadialGradient(cx, horizonY, 6, cx, horizonY, width * 0.52)
        hGlow.addColorStop(0, `rgba(242, 204, 146, ${0.26 * gw})`)
        hGlow.addColorStop(0.36, `rgba(201, 122, 75, ${0.14 * gw})`)
        hGlow.addColorStop(1, 'rgba(12, 9, 11, 0)')
        ctx.fillStyle = hGlow
        ctx.fillRect(0, 0, width, height)

        // Floor perspective lines radiating from vanishing point
        const vLines = 18
        ctx.lineWidth = 1
        for (let i = -vLines; i <= vLines; i++) {
          const spread = i / vLines
          const bx = cx + spread * width * 1.45
          const edgeFade = 1 - Math.min(1, Math.abs(spread) * 0.92)
          ctx.strokeStyle = `rgba(223, 185, 138, ${0.22 * edgeFade * gw})`
          ctx.beginPath()
          ctx.moveTo(cx + spread * width * 0.06, horizonY)
          ctx.lineTo(bx, height + 20)
          ctx.stroke()

          // Mirrored subtle upper ceiling architecture lines
          ctx.strokeStyle = `rgba(118, 120, 168, ${0.1 * edgeFade * gw})`
          ctx.beginPath()
          ctx.moveTo(cx + spread * width * 0.06, horizonY)
          ctx.lineTo(bx, -20)
          ctx.stroke()
        }

        // Gliding horizontal depth rungs rushing toward viewer
        const rungCount = 13
        const scrollOffset = (t * 0.95) % 1
        for (let r = 0; r < rungCount; r++) {
          const norm = (r + scrollOffset) / rungCount
          const depth = norm * norm // exponential perspective spacing
          const ry = horizonY + depth * (height - horizonY + 30)
          const alpha = Math.sin(norm * Math.PI) * 0.32 * gw
          ctx.strokeStyle = `rgba(232, 192, 140, ${alpha})`
          ctx.beginPath()
          ctx.moveTo(0, ry)
          ctx.lineTo(width, ry)
          ctx.stroke()
        }

        // Sharp horizon optical beam
        const beamW = width * 0.85
        const beamGrad = ctx.createLinearGradient(cx - beamW * 0.5, horizonY, cx + beamW * 0.5, horizonY)
        beamGrad.addColorStop(0, 'rgba(201, 122, 75, 0)')
        beamGrad.addColorStop(0.5, `rgba(255, 236, 200, ${0.72 * gw})`)
        beamGrad.addColorStop(1, 'rgba(201, 122, 75, 0)')
        ctx.fillStyle = beamGrad
        ctx.fillRect(cx - beamW * 0.5, horizonY - 1, beamW, 2)
      }

      // -----------------------------------------------------------------------
      // SCENE 2 VISUALS: 3D Rotating Geodesic Lattice & Dual Gyroscopic Rings
      // -----------------------------------------------------------------------
      if (st.coreWeight > 0.01) {
        const cw = st.coreWeight
        const baseRadius = minDim * 0.36 * (0.78 + cw * 0.25)

        // Indigo-to-Copper atmospheric nebula behind the geodesic core
        const nebula = ctx.createRadialGradient(cx, cy, 8, cx, cy, minDim * 0.65)
        nebula.addColorStop(0, `rgba(232, 186, 134, ${0.2 * cw})`)
        nebula.addColorStop(0.45, `rgba(72, 73, 118, ${0.22 * cw})`)
        nebula.addColorStop(1, 'rgba(10, 8, 12, 0)')
        ctx.fillStyle = nebula
        ctx.fillRect(0, 0, width, height)

        const rotY = t * 0.52 * st.warpSpeed + smoothPx * 0.5
        const rotX = t * 0.28 * st.warpSpeed + smoothPy * 0.35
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

        ctx.lineWidth = 0.9
        for (let i = 0; i < edges.length; i++) {
          const a = projected[edges[i][0]]
          const b = projected[edges[i][1]]
          const depthA = Math.max(0.08, Math.min(0.48, ((a.z + b.z) * 0.5 + 1.35) * 0.24))
          ctx.strokeStyle = `rgba(232, 195, 146, ${depthA * cw})`
          ctx.beginPath()
          ctx.moveTo(a.sx, a.sy)
          ctx.lineTo(b.sx, b.sy)
          ctx.stroke()
        }

        for (let i = 0; i < projected.length; i++) {
          const p = projected[i]
          const na = Math.max(0.18, Math.min(0.9, (p.z + 1.2) * 0.45)) * cw
          ctx.fillStyle = `rgba(255, 238, 206, ${na})`
          ctx.beginPath()
          ctx.arc(p.sx, p.sy, Math.max(1.3, 2.5 * p.scale), 0, Math.PI * 2)
          ctx.fill()
        }

        const drawGyro = (radius, tiltX, tiltZ, spin, rgb, mult) => {
          const segs = 72
          ctx.beginPath()
          for (let s = 0; s <= segs; s++) {
            const a = (s / segs) * Math.PI * 2 + t * spin
            const rx = Math.cos(a) * radius
            const ry = Math.sin(a) * radius
            const y1 = ry * Math.cos(tiltX)
            const z1 = ry * Math.sin(tiltX)
            const x2 = rx * Math.cos(tiltZ) - y1 * Math.sin(tiltZ)
            const y2 = rx * Math.sin(tiltZ) + y1 * Math.cos(tiltZ)
            const pt = project(x2, y2, z1, cx, cy, baseRadius, fov)
            if (s === 0) ctx.moveTo(pt.sx, pt.sy)
            else ctx.lineTo(pt.sx, pt.sy)
          }
          ctx.strokeStyle = `rgba(${rgb}, ${mult * cw})`
          ctx.lineWidth = 1.05
          ctx.stroke()
        }

        drawGyro(1.38, 1.06 + smoothPy * 0.14, 0.38 + t * 0.14, 0.36, '235, 200, 152', 0.28)
        drawGyro(1.66, -0.94 + smoothPx * 0.14, -0.44 - t * 0.1, -0.26, '201, 122, 75', 0.24)
      }

      // -----------------------------------------------------------------------
      // SCENE 3 VISUALS: Molten-Gold Concentric Wave Forge & Solar Corona
      // -----------------------------------------------------------------------
      if (st.vortexWeight > 0.01) {
        const vw = st.vortexWeight
        const corona = ctx.createRadialGradient(cx, cy, 4, cx, cy, minDim * 0.58)
        corona.addColorStop(0, `rgba(255, 232, 184, ${0.34 * vw})`)
        corona.addColorStop(0.28, `rgba(206, 128, 76, ${0.2 * vw})`)
        corona.addColorStop(0.65, `rgba(74, 48, 42, ${0.1 * vw})`)
        corona.addColorStop(1, 'rgba(10, 8, 10, 0)')
        ctx.fillStyle = corona
        ctx.fillRect(0, 0, width, height)

        // Concentric expanding harmonic rings
        const ringTotal = 6
        for (let r = 0; r < ringTotal; r++) {
          const prog = ((t * 0.38) + r / ringTotal) % 1
          const rad = minDim * (0.09 + prog * 0.56)
          const alpha = Math.sin(prog * Math.PI) * 0.3 * vw
          ctx.strokeStyle = `rgba(242, 206, 152, ${alpha})`
          ctx.lineWidth = 1.15
          ctx.beginPath()
          ctx.arc(cx, cy, rad, 0, Math.PI * 2)
          ctx.stroke()
        }

        // Subtle radial light rays rotating slowly behind the M crest
        const rayCount = 12
        ctx.save()
        ctx.translate(cx, cy)
        ctx.rotate(t * 0.12)
        for (let i = 0; i < rayCount; i++) {
          const angle = (i / rayCount) * Math.PI * 2
          const len = minDim * (0.34 + 0.08 * Math.sin(t * 2 + i))
          const grad = ctx.createLinearGradient(0, 0, Math.cos(angle) * len, Math.sin(angle) * len)
          grad.addColorStop(0, `rgba(255, 232, 186, ${0.14 * vw})`)
          grad.addColorStop(1, 'rgba(255, 232, 186, 0)')
          ctx.strokeStyle = grad
          ctx.lineWidth = 1.2
          ctx.beginPath()
          ctx.moveTo(0, 0)
          ctx.lineTo(Math.cos(angle) * len, Math.sin(angle) * len)
          ctx.stroke()
        }
        ctx.restore()
      }

      // -----------------------------------------------------------------------
      // SCENE 4 VISUALS: Regal Warm Starlight & Rising Gold Embers (Welcome Board)
      // -----------------------------------------------------------------------
      if (st.welcomeWeight > 0.01) {
        const ww = st.welcomeWeight
        const ambient = ctx.createRadialGradient(cx, cy, 12, cx, cy, minDim * 0.72)
        ambient.addColorStop(0, `rgba(235, 186, 130, ${0.24 * ww})`)
        ambient.addColorStop(0.42, `rgba(148, 86, 52, ${0.14 * ww})`)
        ambient.addColorStop(1, 'rgba(10, 8, 10, 0)')
        ctx.fillStyle = ambient
        ctx.fillRect(0, 0, width, height)

        // Subtle slow-drifting golden embers rising behind the Welcome Board
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i]
          const py = ((p.y - t * p.driftY) % 1 + 1) % 1
          const px = p.x + Math.sin(t * 0.6 + p.phase) * 0.015 + smoothPx * 0.012
          const twinkle = 0.4 + 0.6 * Math.sin(t * 2.4 + p.phase)
          const alpha = twinkle * 0.65 * ww
          const rgb = p.warmth > 0.45 ? '248, 220, 170' : '212, 134, 82'
          ctx.fillStyle = `rgba(${rgb}, ${alpha})`
          ctx.beginPath()
          ctx.arc(px * width, py * height, p.size * 0.95, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // -----------------------------------------------------------------------
      // SHARED: Anamorphic Flare + Orbital Dust (Scenes 1–3) + Shockwave
      // -----------------------------------------------------------------------
      if (st.flareIntensity > 0.02) {
        const streakW = width * (0.62 + st.flareIntensity * 0.4)
        const streakH = Math.max(2, minDim * 0.0045)
        const streakGrad = ctx.createLinearGradient(cx - streakW * 0.5, cy, cx + streakW * 0.5, cy)
        streakGrad.addColorStop(0, 'rgba(201, 122, 75, 0)')
        streakGrad.addColorStop(0.28, `rgba(201, 122, 75, ${0.16 * st.flareIntensity})`)
        streakGrad.addColorStop(0.5, `rgba(255, 241, 214, ${0.58 * st.flareIntensity})`)
        streakGrad.addColorStop(0.72, `rgba(201, 122, 75, ${0.16 * st.flareIntensity})`)
        streakGrad.addColorStop(1, 'rgba(201, 122, 75, 0)')
        ctx.fillStyle = streakGrad
        ctx.fillRect(cx - streakW * 0.5, cy - streakH * 0.5, streakW, streakH)
      }

      const orbitDustAlpha = Math.max(st.gridWeight * 0.65, st.coreWeight, st.vortexWeight * 0.8)
      if (orbitDustAlpha > 0.02) {
        const fieldScale = Math.max(width, height) * 0.58
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i]
          const curA = p.angle + t * p.speed * st.warpSpeed
          const px = Math.cos(curA) * p.radius
          const pz = Math.sin(curA) * p.radius
          const py = p.yOffset + Math.sin(t * 0.8 + p.phase) * 0.05
          const pt = project(px, py, pz, cx, cy, fieldScale, fov)
          if (pt.sx < -20 || pt.sx > width + 20 || pt.sy < -20 || pt.sy > height + 20) continue
          const twinkle = 0.45 + 0.55 * Math.sin(t * 2.2 + p.phase)
          const alpha = Math.max(0.05, Math.min(0.75, (pt.z + 1.1) * 0.38)) * twinkle * orbitDustAlpha
          const rgb = p.warmth > 0.45 ? '242, 210, 155' : '201, 122, 75'
          ctx.fillStyle = `rgba(${rgb}, ${alpha})`
          ctx.beginPath()
          ctx.arc(pt.sx, pt.sy, Math.max(0.6, p.size * pt.scale), 0, Math.PI * 2)
          ctx.fill()
        }
      }

      if (st.shockwave > 0.005 && st.shockwave < 0.995) {
        const waveR = minDim * (0.08 + st.shockwave * 0.78)
        const waveAlpha = (1 - st.shockwave) * 0.62
        ctx.strokeStyle = `rgba(250, 224, 178, ${waveAlpha})`
        ctx.lineWidth = 1.8 * (1 - st.shockwave * 0.72)
        ctx.beginPath()
        ctx.arc(cx, cy, waveR, 0, Math.PI * 2)
        ctx.stroke()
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

  // Split Cinema-Shutter Exit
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

    const st = sceneStateRef.current
    const topShutter = root.querySelector('.cine-shutter--top')
    const bottomShutter = root.querySelector('.cine-shutter--bottom')
    const topBar = root.querySelector('.cine-bar--top')
    const bottomBar = root.querySelector('.cine-bar--bottom')
    const stage = root.querySelector('.cine-stage')
    const seam = root.querySelector('.cine-seam')
    const controls = root.querySelectorAll('.cine-reel, .cine-skip')

    const exitTl = gsap.timeline({
      onComplete: () => onComplete?.(),
    })

    exitTl
      .to(controls, { opacity: 0, duration: 0.28, ease: 'power2.out' }, 0)
      .to(
        stage,
        {
          scale: 1.07,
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
          warpSpeed: 2.8,
          fadeOut: 0,
          duration: 0.52,
          ease: 'power3.in',
        },
        0
      )
      .fromTo(
        seam,
        { scaleX: 0.12, opacity: 0.96 },
        { scaleX: 1, opacity: 0, duration: 0.56, ease: 'power3.out' },
        0.08
      )
      .add(() => {
        onRevealStart?.()
      }, 0.24)
      .to(topShutter, { yPercent: -102, duration: 0.88, ease: 'power4.inOut' }, 0.18)
      .to(bottomShutter, { yPercent: 102, duration: 0.88, ease: 'power4.inOut' }, 0.18)
      .to(topBar, { yPercent: -105, duration: 0.6, ease: 'power3.inOut' }, 0.12)
      .to(bottomBar, { yPercent: 105, duration: 0.6, ease: 'power3.inOut' }, 0.12)
  }, [onComplete, onRevealStart])

  // Master 4-Scene (~9.2s) GSAP Director's Timeline
  useEffect(() => {
    if (prefersReducedMotion) return
    const root = rootRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      const st = sceneStateRef.current

      const seam = root.querySelector('.cine-seam')
      const reelFills = root.querySelectorAll('.cine-reel__fill')
      const controls = root.querySelectorAll('.cine-reel, .cine-skip')

      // Scene 1 elements
      const s1 = root.querySelector('.cine-scene--1')
      const s1Kicker = s1.querySelector('.cine-kicker')
      const s1Lines = s1.querySelectorAll('.cine-s1__line')
      const s1Sub = s1.querySelector('.cine-s1__sub')

      // Scene 2 elements
      const s2 = root.querySelector('.cine-scene--2')
      const s2Kicker = s2.querySelector('.cine-kicker')
      const s2Cards = s2.querySelectorAll('.cine-s2__card')

      // Scene 3 elements
      const s3 = root.querySelector('.cine-scene--3')
      const crest = s3.querySelector('.cine-crest')
      const ringOuter = s3.querySelector('.cine-crest__ring-outer')
      const ringMid = s3.querySelector('.cine-crest__ring-mid')
      const ringInner = s3.querySelector('.cine-crest__ring-inner')
      const monogram = s3.querySelector('.cine-crest__monogram')
      const chars = s3.querySelectorAll('.cine-char')
      const subtitle = s3.querySelector('.cine-subtitle')

      // Scene 4 (Welcome Board) elements
      const s4 = root.querySelector('.cine-scene--4')
      const board = s4.querySelector('.cine-welcome-board')
      const sheen = s4.querySelector('.cine-welcome-board__sheen')
      const boardRule = s4.querySelector('.cine-welcome-board__rule')
      const boardItems = s4.querySelectorAll(
        '.cine-welcome-board__badge, .cine-welcome-board__eyebrow, .cine-welcome-board__heading, .cine-welcome-board__copy, .cine-welcome-board__footer'
      )

      // Initial hidden states
      gsap.set([s1, s2, s3, s4], { autoAlpha: 0 })
      gsap.set(controls, { opacity: 0, y: 10 })
      gsap.set(s1Lines, { yPercent: 115, opacity: 0, filter: 'blur(10px)' })
      gsap.set([s1Kicker, s1Sub], { y: 16, opacity: 0 })
      gsap.set(s2Kicker, { y: 14, opacity: 0 })
      gsap.set(s2Cards, { y: 34, opacity: 0, scale: 0.94 })
      gsap.set([crest, ringInner], { scale: 0.7, opacity: 0 })
      gsap.set(monogram, { opacity: 0, scale: 0.78, filter: 'blur(12px)' })
      gsap.set(chars, { yPercent: 118, opacity: 0, filter: 'blur(10px)' })
      gsap.set(subtitle, { yPercent: 115, opacity: 0 })
      gsap.set(board, { scale: 0.92, y: 24, opacity: 0 })
      gsap.set(boardRule, { scaleX: 0, opacity: 0 })
      gsap.set(boardItems, { y: 16, opacity: 0 })

      gsap.to(ringOuter, { rotation: 360, duration: 22, repeat: -1, ease: 'none' })

      const tl = gsap.timeline()
      timelineRef.current = tl

      // Controls fade in
      tl.to(controls, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 0.2)

      // =====================================================================
      // SCENE 1 (0.0s -> 2.35s): 3D Perspective Grid — "WHERE CODE MEETS CRAFT"
      // =====================================================================
      tl.set(s1, { autoAlpha: 1 }, 0)
        .to(reelFills[0], { scaleX: 1, duration: 2.3, ease: 'none' }, 0.05)
        .to(seam, { scaleX: 1, opacity: 0.85, duration: 0.65, ease: 'power3.inOut' }, 0.02)
        .to(seam, { opacity: 0, duration: 0.4, ease: 'power2.out' }, 0.65)
        .to(st, { gridWeight: 1, flareIntensity: 0.9, duration: 0.95, ease: 'power3.out' }, 0.05)
        .to(s1Kicker, { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' }, 0.25)
        .to(
          s1Lines,
          {
            yPercent: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.85,
            stagger: 0.14,
            ease: 'power4.out',
          },
          0.35
        )
        .to(s1Sub, { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out' }, 0.82)
        // Scene 1 -> Scene 2 cut
        .to(
          s1,
          {
            y: -28,
            scale: 1.04,
            opacity: 0,
            filter: 'blur(8px)',
            duration: 0.42,
            ease: 'power3.in',
          },
          1.98
        )
        .set(s1, { autoAlpha: 0 }, 2.42)
        .to(st, { gridWeight: 0, flareIntensity: 0.25, duration: 0.55, ease: 'power2.inOut' }, 2.0)

      // =====================================================================
      // SCENE 2 (2.35s -> 4.65s): 3D Geodesic Core — 3 Capability Pillars
      // =====================================================================
      tl.set(s2, { autoAlpha: 1 }, 2.35)
        .to(reelFills[1], { scaleX: 1, duration: 2.3, ease: 'none' }, 2.35)
        .to(st, { coreWeight: 1, flareIntensity: 0.65, duration: 0.75, ease: 'power3.out' }, 2.32)
        .to(s2Kicker, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, 2.45)
        .to(
          s2Cards,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.72,
            stagger: 0.14,
            ease: 'power4.out',
          },
          2.55
        )
        // Scene 2 -> Scene 3 warp cut
        .to(
          s2,
          {
            scale: 1.08,
            opacity: 0,
            filter: 'blur(8px)',
            duration: 0.42,
            ease: 'power3.in',
          },
          4.25
        )
        .set(s2, { autoAlpha: 0 }, 4.7)
        .to(st, { coreWeight: 0, warpSpeed: 1.9, duration: 0.5, ease: 'power2.inOut' }, 4.25)

      // =====================================================================
      // SCENE 3 (4.65s -> 6.9s): Radiant Vortex — Monogram Crest & MAAB Wordmark
      // =====================================================================
      tl.set(s3, { autoAlpha: 1 }, 4.65)
        .to(reelFills[2], { scaleX: 1, duration: 2.25, ease: 'none' }, 4.65)
        .to(
          st,
          { vortexWeight: 1, flareIntensity: 1.1, warpSpeed: 1, duration: 0.75, ease: 'power3.out' },
          4.62
        )
        .to(crest, { scale: 1, opacity: 1, duration: 0.72, ease: 'power3.out' }, 4.72)
        .to(
          ringMid,
          { strokeDashoffset: 0, rotation: 90, duration: 0.9, ease: 'power3.inOut' },
          4.76
        )
        .to(ringInner, { scale: 1, opacity: 1, duration: 0.55, ease: 'back.out(1.4)' }, 4.92)
        .to(
          monogram,
          { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.68, ease: 'power4.out' },
          4.98
        )
        .fromTo(st, { shockwave: 0 }, { shockwave: 1, duration: 1.05, ease: 'power2.out' }, 5.06)
        .to(
          chars,
          {
            yPercent: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.78,
            stagger: 0.065,
            ease: 'power4.out',
          },
          5.22
        )
        .to(subtitle, { yPercent: 0, opacity: 1, duration: 0.62, ease: 'power3.out' }, 5.62)
        // Scene 3 -> Scene 4 transition
        .to(
          s3,
          {
            y: -22,
            scale: 0.95,
            opacity: 0,
            filter: 'blur(8px)',
            duration: 0.44,
            ease: 'power3.in',
          },
          6.48
        )
        .set(s3, { autoAlpha: 0 }, 6.94)
        .to(st, { vortexWeight: 0, flareIntensity: 0.35, duration: 0.55, ease: 'power2.inOut' }, 6.5)

      // =====================================================================
      // SCENE 4 (6.9s -> 9.25s): Grand Welcome Board -> Split Shutter Exit
      // =====================================================================
      tl.set(s4, { autoAlpha: 1 }, 6.9)
        .to(reelFills[3], { scaleX: 1, duration: 2.3, ease: 'none' }, 6.9)
        .to(st, { welcomeWeight: 1, flareIntensity: 0.5, duration: 0.85, ease: 'power3.out' }, 6.88)
        .to(board, { scale: 1, y: 0, opacity: 1, duration: 0.82, ease: 'power4.out' }, 6.96)
        .to(
          boardItems,
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.09, ease: 'power3.out' },
          7.16
        )
        .to(boardRule, { scaleX: 1, opacity: 1, duration: 0.65, ease: 'power3.out' }, 7.42)
        .to(sheen, { x: '130%', duration: 1.25, ease: 'power2.inOut' }, 7.55)
        // Hold gracefully so the Welcome Board lands, then open cinema shutters
        .add(() => {
          triggerExit()
        }, 9.2)
    }, root)

    return () => ctx.revert()
  }, [prefersReducedMotion, triggerExit])

  // Keyboard shortcuts to skip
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
      aria-label="Welcome to Maab Tech Studio"
    >
      {/* Split Shutter Blades */}
      <div className="cine-shutter cine-shutter--top" aria-hidden="true" />
      <div className="cine-shutter cine-shutter--bottom" aria-hidden="true" />

      {/* 4-Scene Real-Time Canvas Engine */}
      <canvas ref={canvasRef} className="cine-canvas" aria-hidden="true" />

      {/* Cinema Vignette & Anamorphic Letterbox Bars */}
      <div className="cine-vignette" aria-hidden="true" />
      <div className="cine-bar cine-bar--top" aria-hidden="true" />
      <div className="cine-bar cine-bar--bottom" aria-hidden="true" />

      {/* Horizon Light Seam */}
      <div className="cine-seam" aria-hidden="true" />

      {/* Stacked 4-Scene Stage */}
      <div className="cine-stage">
        {/* SCENE 1: Engineering Statement */}
        <div className="cine-scene cine-scene--1">
          <span className="cine-kicker">Engineering The Web</span>
          <div className="cine-mask">
            <p className="cine-s1__line">Where Code</p>
          </div>
          <div className="cine-mask">
            <p className="cine-s1__line cine-s1__line--italic">Meets Craft.</p>
          </div>
          <p className="cine-s1__sub">
            Modern web software, interactive 3D architecture, and stories built to stay.
          </p>
        </div>

        {/* SCENE 2: Capability Pillars */}
        <div className="cine-scene cine-scene--2">
          <span className="cine-kicker">What We Build</span>
          <div className="cine-s2__grid">
            {PILLARS.map((pillar) => (
              <div key={pillar.num} className="cine-s2__card">
                <span className="cine-s2__num">{pillar.num}</span>
                <h2 className="cine-s2__title">{pillar.title}</h2>
                <p className="cine-s2__desc">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* SCENE 3: Monogram Forge & Brand Reveal */}
        <div className="cine-scene cine-scene--3">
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

          <div className="cine-mask">
            <h1 className="cine-title" aria-label="Maab Tech Studio">
              {BRAND_LETTERS.map((letter, idx) => (
                <span key={`${letter}-${idx}`} className="cine-char" aria-hidden="true">
                  {letter}
                </span>
              ))}
            </h1>
          </div>
          <div className="cine-mask">
            <p className="cine-subtitle">Tech Studio</p>
          </div>
        </div>

        {/* SCENE 4: Grand Welcome Board */}
        <div className="cine-scene cine-scene--4">
          <div className="cine-welcome-board">
            <div className="cine-welcome-board__sheen" aria-hidden="true" />
            <span className="cine-welcome-board__corner cine-welcome-board__corner--tl" aria-hidden="true" />
            <span className="cine-welcome-board__corner cine-welcome-board__corner--tr" aria-hidden="true" />
            <span className="cine-welcome-board__corner cine-welcome-board__corner--bl" aria-hidden="true" />
            <span className="cine-welcome-board__corner cine-welcome-board__corner--br" aria-hidden="true" />

            <div className="cine-welcome-board__badge">
              <span className="cine-welcome-board__emblem" aria-hidden="true">
                M
              </span>
              <span>Bengaluru · India</span>
            </div>

            <p className="cine-welcome-board__eyebrow">Welcome to</p>
            <h2 className="cine-welcome-board__heading">Maab Tech Studio</h2>

            <div className="cine-welcome-board__rule" aria-hidden="true" />

            <p className="cine-welcome-board__copy">
              Web software, interactive 3D experiences, and thoughtful creative craft —
              step inside and explore what we build.
            </p>

            <div className="cine-welcome-board__footer">
              <span className="cine-welcome-board__dot" aria-hidden="true" />
              <span>Entering Studio</span>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal 4-Scene Cinema Reel Progress */}
      <div className="cine-reel" aria-hidden="true">
        {[0, 1, 2, 3].map((idx) => (
          <span key={idx} className="cine-reel__seg">
            <span className="cine-reel__fill" />
          </span>
        ))}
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
