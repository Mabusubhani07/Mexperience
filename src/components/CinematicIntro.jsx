import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useReducedMotion } from '../hooks/useReducedMotion'

const BRAND_LETTERS = ['M', 'A', 'A', 'B']

const FEATURED_WORLDS = [
  {
    id: 'thalia',
    title: 'THALÏA',
    tag: 'Fine Jewellery Cinema',
    desc: '481-frame scroll-driven camera choreography.',
    image: '/samples/thalia/frames/d/c001.webp',
    accent: '#2BF0EE',
    glow: 'rgba(43, 240, 238, 0.28)',
    tiltY: 11,
  },
  {
    id: 'folio',
    title: 'FOLIO ROOM',
    tag: '3D Book-Orbit Library',
    desc: 'Spring-physics 3D Indian literary archive.',
    image: '/samples/assets/folio-preview.webp',
    accent: '#E5B85C',
    glow: 'rgba(229, 184, 92, 0.28)',
    tiltY: 4,
  },
  {
    id: 'depot',
    title: 'TECH DEPOT',
    tag: 'Three.js Gantry 3D',
    desc: 'Interactive container crane & hoist physics.',
    image: '/samples/assets/depot-preview.webp',
    accent: '#E27657',
    glow: 'rgba(226, 118, 87, 0.3)',
    tiltY: -4,
  },
  {
    id: 'vikram',
    title: 'VIKRAM',
    tag: '5-Act Interactive Film',
    desc: 'Crimson blockbuster portfolio & 3D cinema wall.',
    image: '/samples/assets/vikram/preview.webp',
    accent: '#E31E14',
    glow: 'rgba(227, 30, 20, 0.32)',
    tiltY: -11,
  },
]

/**
 * Unskippable 4-Scene (~14.4s) Bespoke Cinema Pre-Entry Sequence for Maab Tech Studio.
 *  - Pure full-bleed widescreen cinema (zero skip button, zero progress bars)
 *  - Scene 1 (0.0s -> 3.5s): 3D Architectural Grid + Monogram Ignition ("We Engineer Living Websites")
 *  - Scene 2 (3.5s -> 7.4s): Real Maab Tech Studio Project Worlds in 3D Perspective + Prism Field
 *  - Scene 3 (7.4s -> 10.9s): 3D Geodesic Core + Radiant Corona + Monumental "MAAB Tech Studio"
 *  - Scene 4 (10.9s -> 14.4s): Starlit Embers + Grand Welcome Board -> Split Cinema-Shutter Reveal
 */
export default function CinematicIntro({ onRevealStart, onComplete }) {
  const prefersReducedMotion = useReducedMotion()
  const rootRef = useRef(null)
  const canvasRef = useRef(null)
  const timelineRef = useRef(null)
  const hasExitedRef = useRef(false)
  const [isExiting, setIsExiting] = useState(false)
  const [scene2Live, setScene2Live] = useState(false)

  // Shared real-time canvas state morphed across all 4 visual worlds
  const sceneStateRef = useRef({
    gridWeight: 0,     // Scene 1: 3D perspective copper architectural grid
    prismWeight: 0,    // Scene 2: Multi-project cyan/gold/terracotta/crimson prism nebula
    coreWeight: 0,     // Scene 3: 3D geodesic icosahedron + radiant corona & harmonic waves
    welcomeWeight: 0,  // Scene 4: Warm regal starlight & rising gold embers
    flareIntensity: 0,
    shockwave: 0,
    warpSpeed: 1,
    fadeOut: 1,
    pointerX: 0,
    pointerY: 0,
  })

  // Lock page scrolling during the unskippable intro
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

  // Respect prefers-reduced-motion accessibility preference
  useEffect(() => {
    if (!prefersReducedMotion) return
    onRevealStart?.()
    onComplete?.()
  }, [prefersReducedMotion, onRevealStart, onComplete])

  // Real-Time 4-Scene Canvas Engine (60 FPS, DPR capped at 1.75)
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

    // 3D Geodesic icosahedron vertices & edges (Scene 3)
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

    // Floating depth-sorted embers & spatial dust
    const particleCount = width < 640 ? 75 : 150
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      angle: (i / particleCount) * Math.PI * 2 * 3.9,
      radius: 0.24 + Math.random() * 0.85,
      yOffset: (Math.random() - 0.5) * 0.9,
      speed: (0.14 + Math.random() * 0.34) * (i % 2 === 0 ? 1 : -1),
      driftY: 0.015 + Math.random() * 0.036,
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
      // SCENE 1: 3D Perspective Architectural Runway & Horizon Beam
      // -----------------------------------------------------------------------
      if (st.gridWeight > 0.01) {
        const gw = st.gridWeight
        const horizonY = height * 0.56 + smoothPy * 10

        const hGlow = ctx.createRadialGradient(cx, horizonY, 6, cx, horizonY, width * 0.54)
        hGlow.addColorStop(0, `rgba(244, 206, 148, ${0.28 * gw})`)
        hGlow.addColorStop(0.36, `rgba(201, 122, 75, ${0.15 * gw})`)
        hGlow.addColorStop(1, 'rgba(12, 9, 11, 0)')
        ctx.fillStyle = hGlow
        ctx.fillRect(0, 0, width, height)

        const vLines = 18
        ctx.lineWidth = 1
        for (let i = -vLines; i <= vLines; i++) {
          const spread = i / vLines
          const bx = cx + spread * width * 1.45
          const edgeFade = 1 - Math.min(1, Math.abs(spread) * 0.92)
          ctx.strokeStyle = `rgba(226, 188, 140, ${0.24 * edgeFade * gw})`
          ctx.beginPath()
          ctx.moveTo(cx + spread * width * 0.06, horizonY)
          ctx.lineTo(bx, height + 20)
          ctx.stroke()

          ctx.strokeStyle = `rgba(116, 120, 168, ${0.1 * edgeFade * gw})`
          ctx.beginPath()
          ctx.moveTo(cx + spread * width * 0.06, horizonY)
          ctx.lineTo(bx, -20)
          ctx.stroke()
        }

        const rungCount = 13
        const scrollOffset = (t * 0.85) % 1
        for (let r = 0; r < rungCount; r++) {
          const norm = (r + scrollOffset) / rungCount
          const depth = norm * norm
          const ry = horizonY + depth * (height - horizonY + 30)
          const alpha = Math.sin(norm * Math.PI) * 0.34 * gw
          ctx.strokeStyle = `rgba(235, 195, 142, ${alpha})`
          ctx.beginPath()
          ctx.moveTo(0, ry)
          ctx.lineTo(width, ry)
          ctx.stroke()
        }

        const beamW = width * 0.88
        const beamGrad = ctx.createLinearGradient(cx - beamW * 0.5, horizonY, cx + beamW * 0.5, horizonY)
        beamGrad.addColorStop(0, 'rgba(201, 122, 75, 0)')
        beamGrad.addColorStop(0.5, `rgba(255, 238, 204, ${0.76 * gw})`)
        beamGrad.addColorStop(1, 'rgba(201, 122, 75, 0)')
        ctx.fillStyle = beamGrad
        ctx.fillRect(cx - beamW * 0.5, horizonY - 1, beamW, 2)
      }

      // -----------------------------------------------------------------------
      // SCENE 2: Multi-Project Prism Atmosphere (THALÏA Cyan / Folio Gold / Depot Terracotta / Vikram Crimson)
      // -----------------------------------------------------------------------
      if (st.prismWeight > 0.01) {
        const pw = st.prismWeight
        const orbs = [
          { x: width * 0.18, y: height * 0.52, r: minDim * 0.44, rgb: '43, 240, 238', a: 0.14 },
          { x: width * 0.42, y: height * 0.48, r: minDim * 0.42, rgb: '229, 184, 92', a: 0.14 },
          { x: width * 0.64, y: height * 0.52, r: minDim * 0.42, rgb: '226, 118, 87', a: 0.16 },
          { x: width * 0.84, y: height * 0.48, r: minDim * 0.44, rgb: '227, 30, 20', a: 0.15 },
        ]
        for (let i = 0; i < orbs.length; i++) {
          const o = orbs[i]
          const driftX = Math.sin(t * 0.6 + i * 1.4) * 28
          const driftY = Math.cos(t * 0.5 + i * 1.2) * 18
          const g = ctx.createRadialGradient(o.x + driftX, o.y + driftY, 4, o.x + driftX, o.y + driftY, o.r)
          g.addColorStop(0, `rgba(${o.rgb}, ${o.a * pw})`)
          g.addColorStop(1, 'rgba(10, 8, 12, 0)')
          ctx.fillStyle = g
          ctx.fillRect(0, 0, width, height)
        }

        // Subtle sweeping cinema arc behind project cards
        ctx.strokeStyle = `rgba(235, 198, 146, ${0.14 * pw})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.ellipse(cx, cy, width * 0.46, minDim * 0.34, Math.sin(t * 0.25) * 0.08, 0, Math.PI * 2)
        ctx.stroke()
      }

      // -----------------------------------------------------------------------
      // SCENE 3: 3D Geodesic Core + Gyroscopic Rings + Molten-Gold Corona
      // -----------------------------------------------------------------------
      if (st.coreWeight > 0.01) {
        const cw = st.coreWeight
        const baseRadius = minDim * 0.37 * (0.82 + cw * 0.2)

        const corona = ctx.createRadialGradient(cx, cy, 4, cx, cy, minDim * 0.62)
        corona.addColorStop(0, `rgba(255, 232, 184, ${0.32 * cw})`)
        corona.addColorStop(0.28, `rgba(206, 128, 76, ${0.19 * cw})`)
        corona.addColorStop(0.62, `rgba(72, 73, 118, ${0.14 * cw})`)
        corona.addColorStop(1, 'rgba(10, 8, 10, 0)')
        ctx.fillStyle = corona
        ctx.fillRect(0, 0, width, height)

        const rotY = t * 0.48 * st.warpSpeed + smoothPx * 0.48
        const rotX = t * 0.25 * st.warpSpeed + smoothPy * 0.32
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
          const depthA = Math.max(0.08, Math.min(0.46, ((a.z + b.z) * 0.5 + 1.35) * 0.23))
          ctx.strokeStyle = `rgba(235, 198, 150, ${depthA * cw})`
          ctx.beginPath()
          ctx.moveTo(a.sx, a.sy)
          ctx.lineTo(b.sx, b.sy)
          ctx.stroke()
        }

        for (let i = 0; i < projected.length; i++) {
          const p = projected[i]
          const na = Math.max(0.18, Math.min(0.88, (p.z + 1.2) * 0.44)) * cw
          ctx.fillStyle = `rgba(255, 238, 206, ${na})`
          ctx.beginPath()
          ctx.arc(p.sx, p.sy, Math.max(1.3, 2.4 * p.scale), 0, Math.PI * 2)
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

        drawGyro(1.38, 1.06 + smoothPy * 0.14, 0.36 + t * 0.12, 0.34, '235, 200, 152', 0.28)
        drawGyro(1.66, -0.92 + smoothPx * 0.14, -0.42 - t * 0.09, -0.24, '201, 122, 75', 0.24)

        // Concentric harmonic wave rings
        for (let r = 0; r < 5; r++) {
          const prog = (t * 0.32 + r / 5) % 1
          const rad = minDim * (0.1 + prog * 0.56)
          const alpha = Math.sin(prog * Math.PI) * 0.26 * cw
          ctx.strokeStyle = `rgba(242, 206, 152, ${alpha})`
          ctx.lineWidth = 1.1
          ctx.beginPath()
          ctx.arc(cx, cy, rad, 0, Math.PI * 2)
          ctx.stroke()
        }
      }

      // -----------------------------------------------------------------------
      // SCENE 4: Regal Warm Starlight & Rising Gold Embers (Welcome Board)
      // -----------------------------------------------------------------------
      if (st.welcomeWeight > 0.01) {
        const ww = st.welcomeWeight
        const ambient = ctx.createRadialGradient(cx, cy, 12, cx, cy, minDim * 0.74)
        ambient.addColorStop(0, `rgba(235, 186, 130, ${0.26 * ww})`)
        ambient.addColorStop(0.42, `rgba(148, 86, 52, ${0.15 * ww})`)
        ambient.addColorStop(1, 'rgba(10, 8, 10, 0)')
        ctx.fillStyle = ambient
        ctx.fillRect(0, 0, width, height)

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i]
          const py = (((p.y - t * p.driftY) % 1) + 1) % 1
          const px = p.x + Math.sin(t * 0.6 + p.phase) * 0.015 + smoothPx * 0.012
          const twinkle = 0.4 + 0.6 * Math.sin(t * 2.4 + p.phase)
          const alpha = twinkle * 0.68 * ww
          const rgb = p.warmth > 0.45 ? '248, 220, 170' : '212, 134, 82'
          ctx.fillStyle = `rgba(${rgb}, ${alpha})`
          ctx.beginPath()
          ctx.arc(px * width, py * height, p.size * 0.95, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // -----------------------------------------------------------------------
      // SHARED: Anamorphic Lens Flare + Orbital Sparks + Shockwave
      // -----------------------------------------------------------------------
      if (st.flareIntensity > 0.02) {
        const streakW = width * (0.64 + st.flareIntensity * 0.4)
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

      const orbitDustAlpha = Math.max(st.gridWeight * 0.65, st.prismWeight * 0.72, st.coreWeight)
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
          const alpha =
            Math.max(0.05, Math.min(0.75, (pt.z + 1.1) * 0.38)) * twinkle * orbitDustAlpha
          const rgb = p.warmth > 0.45 ? '242, 210, 155' : '201, 122, 75'
          ctx.fillStyle = `rgba(${rgb}, ${alpha})`
          ctx.beginPath()
          ctx.arc(pt.sx, pt.sy, Math.max(0.6, p.size * pt.scale), 0, Math.PI * 2)
          ctx.fill()
        }
      }

      if (st.shockwave > 0.005 && st.shockwave < 0.995) {
        const waveR = minDim * (0.08 + st.shockwave * 0.78)
        const waveAlpha = (1 - st.shockwave) * 0.65
        ctx.strokeStyle = `rgba(250, 224, 178, ${waveAlpha})`
        ctx.lineWidth = 1.9 * (1 - st.shockwave * 0.72)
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

  // Final Split Cinema-Shutter Reveal
  const triggerExit = useCallback(() => {
    if (hasExitedRef.current) return
    hasExitedRef.current = true
    setIsExiting(true)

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

    const exitTl = gsap.timeline({
      onComplete: () => onComplete?.(),
    })

    exitTl
      .to(
        stage,
        {
          scale: 1.07,
          opacity: 0,
          filter: 'blur(8px)',
          duration: 0.52,
          ease: 'power3.in',
        },
        0
      )
      .to(
        st,
        {
          warpSpeed: 2.8,
          fadeOut: 0,
          duration: 0.55,
          ease: 'power3.in',
        },
        0
      )
      .fromTo(
        seam,
        { scaleX: 0.1, opacity: 0.98 },
        { scaleX: 1, opacity: 0, duration: 0.6, ease: 'power3.out' },
        0.1
      )
      .add(() => {
        onRevealStart?.()
      }, 0.28)
      .to(topShutter, { yPercent: -102, duration: 0.95, ease: 'power4.inOut' }, 0.22)
      .to(bottomShutter, { yPercent: 102, duration: 0.95, ease: 'power4.inOut' }, 0.22)
      .to(topBar, { yPercent: -105, duration: 0.65, ease: 'power3.inOut' }, 0.16)
      .to(bottomBar, { yPercent: 105, duration: 0.65, ease: 'power3.inOut' }, 0.16)
  }, [onComplete, onRevealStart])

  // Master 4-Scene (~14.4s) Comfortably Readable Director's Timeline
  useEffect(() => {
    if (prefersReducedMotion) return
    const root = rootRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      const st = sceneStateRef.current

      const seam = root.querySelector('.cine-seam')

      // Scene 1
      const s1 = root.querySelector('.cine-scene--1')
      const s1Crest = s1.querySelector('.cine-s1__crest')
      const s1Kicker = s1.querySelector('.cine-kicker')
      const s1Lines = s1.querySelectorAll('.cine-s1__line')
      const s1Sub = s1.querySelector('.cine-s1__sub')

      // Scene 2 (Real Project Showcase)
      const s2 = root.querySelector('.cine-scene--2')
      const s2Header = s2.querySelector('.cine-s2__header')
      const s2Cards = s2.querySelectorAll('.cine-proj')

      // Scene 3 (Geodesic Core & Brand Reveal)
      const s3 = root.querySelector('.cine-scene--3')
      const crest = s3.querySelector('.cine-crest')
      const ringOuter = s3.querySelector('.cine-crest__ring-outer')
      const ringMid = s3.querySelector('.cine-crest__ring-mid')
      const ringInner = s3.querySelector('.cine-crest__ring-inner')
      const monogram = s3.querySelector('.cine-crest__monogram')
      const chars = s3.querySelectorAll('.cine-char')
      const subtitle = s3.querySelector('.cine-subtitle')
      const s3Tags = s3.querySelector('.cine-s3__tags')

      // Scene 4 (Grand Welcome Board)
      const s4 = root.querySelector('.cine-scene--4')
      const board = s4.querySelector('.cine-welcome-board')
      const sheen = s4.querySelector('.cine-welcome-board__sheen')
      const boardRule = s4.querySelector('.cine-welcome-board__rule')
      const boardItems = s4.querySelectorAll(
        '.cine-welcome-board__badge, .cine-welcome-board__eyebrow, .cine-welcome-board__heading, .cine-welcome-board__copy, .cine-welcome-board__footer'
      )

      // Initial hidden states
      gsap.set([s1, s2, s3, s4], { autoAlpha: 0 })
      gsap.set(s1Crest, { scale: 0.65, opacity: 0 })
      gsap.set(s1Lines, { yPercent: 118, opacity: 0, filter: 'blur(10px)' })
      gsap.set([s1Kicker, s1Sub], { y: 18, opacity: 0 })

      gsap.set(s2Header, { y: 20, opacity: 0 })
      s2Cards.forEach((card, idx) => {
        const tiltY = FEATURED_WORLDS[idx]?.tiltY || 0
        gsap.set(card, { y: 54, opacity: 0, scale: 0.9, rotateY: tiltY })
      })

      gsap.set([crest, ringInner], { scale: 0.7, opacity: 0 })
      gsap.set(monogram, { opacity: 0, scale: 0.78, filter: 'blur(12px)' })
      gsap.set(chars, { yPercent: 118, opacity: 0, filter: 'blur(10px)' })
      gsap.set(subtitle, { yPercent: 115, opacity: 0 })
      gsap.set(s3Tags, { y: 16, opacity: 0 })

      gsap.set(board, { scale: 0.92, y: 26, opacity: 0 })
      gsap.set(boardRule, { scaleX: 0, opacity: 0 })
      gsap.set(boardItems, { y: 18, opacity: 0 })

      gsap.to(ringOuter, { rotation: 360, duration: 22, repeat: -1, ease: 'none' })

      const tl = gsap.timeline()
      timelineRef.current = tl

      // =====================================================================
      // SCENE 1 (0.0s -> 3.55s): Opening Signal — "WE ENGINEER LIVING WEBSITES"
      // =====================================================================
      tl.set(s1, { autoAlpha: 1 }, 0)
        .to(seam, { scaleX: 1, opacity: 0.88, duration: 0.75, ease: 'power3.inOut' }, 0.02)
        .to(seam, { opacity: 0, duration: 0.45, ease: 'power2.out' }, 0.75)
        .to(st, { gridWeight: 1, flareIntensity: 0.95, duration: 1.05, ease: 'power3.out' }, 0.05)
        .to(s1Crest, { scale: 1, opacity: 1, duration: 0.78, ease: 'back.out(1.5)' }, 0.2)
        .to(s1Kicker, { y: 0, opacity: 1, duration: 0.62, ease: 'power3.out' }, 0.4)
        .to(
          s1Lines,
          {
            yPercent: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.95,
            stagger: 0.16,
            ease: 'power4.out',
          },
          0.52
        )
        .to(s1Sub, { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out' }, 1.1)
        // Generous readable hold (1.85s -> 3.1s), then clean exit
        .to(
          s1,
          {
            y: -28,
            scale: 1.04,
            opacity: 0,
            filter: 'blur(8px)',
            duration: 0.48,
            ease: 'power3.in',
          },
          3.1
        )
        .set(s1, { autoAlpha: 0 }, 3.6)
        .to(st, { gridWeight: 0, flareIntensity: 0.25, duration: 0.6, ease: 'power2.inOut' }, 3.12)

      // =====================================================================
      // SCENE 2 (3.55s -> 7.5s): Real Maab Tech Studio Project Worlds in 3D
      // =====================================================================
      tl.set(s2, { autoAlpha: 1 }, 3.55)
        .add(() => setScene2Live(true), 3.6)
        .to(st, { prismWeight: 1, flareIntensity: 0.55, duration: 0.85, ease: 'power3.out' }, 3.5)
        .to(s2Header, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, 3.62)
        .to(
          s2Cards,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotateY: 0,
            duration: 0.92,
            stagger: 0.13,
            ease: 'power4.out',
          },
          3.8
        )
        // Generous readable hold (4.8s -> 7.0s), then warp zoom transition
        .to(
          s2,
          {
            scale: 1.08,
            opacity: 0,
            filter: 'blur(9px)',
            duration: 0.5,
            ease: 'power3.in',
          },
          7.0
        )
        .set(s2, { autoAlpha: 0 }, 7.52)
        .to(st, { prismWeight: 0, warpSpeed: 2.0, duration: 0.55, ease: 'power2.inOut' }, 7.0)

      // =====================================================================
      // SCENE 3 (7.5s -> 11.05s): 3D Geodesic Core + Monogram Crest & MAAB Title
      // =====================================================================
      tl.set(s3, { autoAlpha: 1 }, 7.5)
        .to(
          st,
          { coreWeight: 1, flareIntensity: 1.05, warpSpeed: 1, duration: 0.85, ease: 'power3.out' },
          7.48
        )
        .to(crest, { scale: 1, opacity: 1, duration: 0.78, ease: 'power3.out' }, 7.58)
        .to(ringMid, { strokeDashoffset: 0, rotation: 90, duration: 1.0, ease: 'power3.inOut' }, 7.64)
        .to(ringInner, { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.4)' }, 7.82)
        .to(
          monogram,
          { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.75, ease: 'power4.out' },
          7.9
        )
        .fromTo(st, { shockwave: 0 }, { shockwave: 1, duration: 1.15, ease: 'power2.out' }, 8.0)
        .to(
          chars,
          {
            yPercent: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.88,
            stagger: 0.075,
            ease: 'power4.out',
          },
          8.18
        )
        .to(subtitle, { yPercent: 0, opacity: 1, duration: 0.68, ease: 'power3.out' }, 8.65)
        .to(s3Tags, { y: 0, opacity: 1, duration: 0.68, ease: 'power3.out' }, 8.95)
        // Generous readable hold (9.5s -> 10.55s), then dissolve into Welcome Board
        .to(
          s3,
          {
            y: -24,
            scale: 0.95,
            opacity: 0,
            filter: 'blur(8px)',
            duration: 0.48,
            ease: 'power3.in',
          },
          10.58
        )
        .set(s3, { autoAlpha: 0 }, 11.08)
        .to(st, { coreWeight: 0, flareIntensity: 0.35, duration: 0.58, ease: 'power2.inOut' }, 10.6)

      // =====================================================================
      // SCENE 4 (11.05s -> 14.4s): Grand Welcome Board -> Split Shutter Reveal
      // =====================================================================
      tl.set(s4, { autoAlpha: 1 }, 11.05)
        .to(st, { welcomeWeight: 1, flareIntensity: 0.5, duration: 0.9, ease: 'power3.out' }, 11.02)
        .to(board, { scale: 1, y: 0, opacity: 1, duration: 0.9, ease: 'power4.out' }, 11.12)
        .to(
          boardItems,
          { y: 0, opacity: 1, duration: 0.72, stagger: 0.1, ease: 'power3.out' },
          11.35
        )
        .to(boardRule, { scaleX: 1, opacity: 1, duration: 0.7, ease: 'power3.out' }, 11.68)
        .to(sheen, { x: '135%', duration: 1.45, ease: 'power2.inOut' }, 11.85)
        // Comfortable full-read hold (~2.5s after board lands), then open studio doors
        .add(() => {
          triggerExit()
        }, 14.35)
    }, root)

    return () => ctx.revert()
  }, [prefersReducedMotion, triggerExit])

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

      {/* Pure Full-Bleed 4-Scene Cinema Stage */}
      <div className="cine-stage">
        {/* SCENE 1: Opening Signal */}
        <div className="cine-scene cine-scene--1">
          <div className="cine-s1__crest" aria-hidden="true">
            <span>M</span>
          </div>
          <span className="cine-kicker">Maab Tech Studio Presents</span>
          <div className="cine-mask">
            <p className="cine-s1__line">We Engineer</p>
          </div>
          <div className="cine-mask">
            <p className="cine-s1__line cine-s1__line--italic">Living Websites.</p>
          </div>
          <p className="cine-s1__sub">
            Interactive web software, real-time 3D architecture, and cinema-grade digital worlds.
          </p>
        </div>

        {/* SCENE 2: Real Maab Tech Studio Project Worlds */}
        <div className={`cine-scene cine-scene--2 ${scene2Live ? 'is-live' : ''}`}>
          <div className="cine-s2__header">
            <span className="cine-kicker">Signature Interactive Worlds</span>
            <h2 className="cine-s2__headline">
              Crafted in <em>3D, Motion &amp; Code</em>
            </h2>
          </div>

          <div className="cine-s2__gallery">
            {FEATURED_WORLDS.map((proj) => (
              <div
                key={proj.id}
                className="cine-proj"
                style={{
                  '--proj-accent': proj.accent,
                  '--proj-glow': proj.glow,
                }}
              >
                <div className="cine-proj__media">
                  <img
                    src={proj.image}
                    alt={`${proj.title} — ${proj.tag}`}
                    className="cine-proj__img"
                    loading="eager"
                    decoding="async"
                  />
                  <div className="cine-proj__shade" aria-hidden="true" />
                  <div className="cine-proj__accent-bar" aria-hidden="true" />
                  <div className="cine-proj__meta">
                    <span className="cine-proj__tag">{proj.tag}</span>
                    <h3 className="cine-proj__title">{proj.title}</h3>
                    <p className="cine-proj__desc">{proj.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SCENE 3: Geodesic Core & Brand Reveal */}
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

          <div className="cine-s3__tags">
            <span>Web Software</span>
            <span className="cine-s3__dot" aria-hidden="true" />
            <span>3D WebGL</span>
            <span className="cine-s3__dot" aria-hidden="true" />
            <span>Creative Systems</span>
            <span className="cine-s3__dot" aria-hidden="true" />
            <span>Visual Stories</span>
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
              Step inside our world of high-craft web software, interactive 3D architecture,
              and stories built to stay.
            </p>

            <div className="cine-welcome-board__footer">
              <span className="cine-welcome-board__dot" aria-hidden="true" />
              <span>Opening Studio Doors</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
