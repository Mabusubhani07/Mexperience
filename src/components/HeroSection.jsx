import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { useReducedMotion } from '../hooks/useReducedMotion'

function AnimatedChars({ text, className = '' }) {
  return (
    <span className={className} aria-label={text}>
      {text.split('').map((char, index) => (
        <span key={`${text}-${index}`} className="hero__char" aria-hidden="true">
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  )
}

function getBengaluruTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return 'IST'
  }
}

export default function HeroSection({ onNavigate, introReady = true }) {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const [istTime, setIstTime] = useState(getBengaluruTime)

  // Live Bengaluru IST studio clock
  useEffect(() => {
    const id = window.setInterval(() => setIstTime(getBengaluruTime()), 1000)
    return () => window.clearInterval(id)
  }, [])

  // Interactive cursor-rippling kinetic wave-matrix canvas (60 FPS, zero generic orbs)
  useEffect(() => {
    if (prefersReducedMotion) return
    const canvas = canvasRef.current
    const section = sectionRef.current
    if (!canvas || !section) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = section.clientWidth
    let height = section.clientHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    let isVisible = true

    const resize = () => {
      width = section.clientWidth
      height = section.clientHeight
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.02 }
    )
    observer.observe(section)

    const pointer = { x: width * 0.65, y: height * 0.42, active: false }
    const smooth = { x: width * 0.65, y: height * 0.42 }

    const onMove = (e) => {
      const rect = section.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
      pointer.active = true
    }
    const onLeave = () => {
      pointer.active = false
    }
    section.addEventListener('pointermove', onMove, { passive: true })
    section.addEventListener('pointerleave', onLeave)

    let rafId = 0
    const t0 = performance.now()

    const render = (now) => {
      rafId = requestAnimationFrame(render)
      if (!isVisible) return

      const t = (now - t0) * 0.001
      const targetX = pointer.active ? pointer.x : width * (0.52 + Math.sin(t * 0.45) * 0.22)
      const targetY = pointer.active ? pointer.y : height * (0.45 + Math.cos(t * 0.35) * 0.16)
      smooth.x += (targetX - smooth.x) * 0.08
      smooth.y += (targetY - smooth.y) * 0.08

      ctx.clearRect(0, 0, width, height)

      const gap = width < 700 ? 34 : 44
      const cols = Math.ceil(width / gap) + 1
      const rows = Math.ceil(height / gap) + 1
      const radius = width < 700 ? 150 : 240

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = c * gap
          const by = r * gap
          const dx = bx - smooth.x
          const dy = by - smooth.y
          const dist = Math.hypot(dx, dy)

          let ox = 0
          let oy = Math.sin(c * 0.35 + t * 1.35) * 3.2 + Math.cos(r * 0.35 - t * 1.1) * 2.5
          let heat = 0

          if (dist < radius) {
            const force = (1 - dist / radius) ** 2
            const angle = Math.atan2(dy, dx)
            ox += Math.cos(angle) * force * 24
            oy += Math.sin(angle) * force * 24
            heat = force
          }

          const x = bx + ox
          const y = by + oy

          if (heat > 0.12) {
            ctx.fillStyle = `rgba(255, 59, 29, ${0.28 + heat * 0.72})`
            ctx.fillRect(x - 1.5 - heat * 1.2, y - 1.5 - heat * 1.2, 3 + heat * 2.4, 3 + heat * 2.4)
          } else {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.16)'
            ctx.fillRect(x - 1, y - 1, 2, 2)
          }
        }
      }
    }

    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener('resize', resize)
      section.removeEventListener('pointermove', onMove)
      section.removeEventListener('pointerleave', onLeave)
    }
  }, [prefersReducedMotion])

  // Kinetic headline reveal synchronized with intro doors parting
  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const chars = section.querySelectorAll('.hero__char')
      const revealEls = section.querySelectorAll('.hero-reveal')

      if (!introReady) {
        gsap.set(chars, { yPercent: 115, opacity: 0 })
        gsap.set(revealEls, { y: 24, opacity: 0 })
      } else {
        const introTl = gsap.timeline({ defaults: { ease: 'power4.out' } })
        introTl
          .fromTo(
            chars,
            { yPercent: 115, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.018 }
          )
          .fromTo(
            revealEls,
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.85, stagger: 0.09 },
            '-=0.62'
          )
      }
    }, section)

    return () => ctx.revert()
  }, [prefersReducedMotion, introReady])

  return (
    <>
      <section
        id="home"
        ref={sectionRef}
        className="hero-kinetic"
        aria-label="Maab Tech Studio Introduction"
      >
        <canvas ref={canvasRef} className="hero-kinetic__canvas" aria-hidden="true" />

        <div className="mx-container hero-kinetic__inner">
          {/* Top Studio Telemetry */}
          <div className="hero-kinetic__meta hero-reveal">
            <span>MAAB TECH STUDIO · BENGALURU</span>
            <span className="hero-kinetic__live">
              <span className="hero-kinetic__dot" aria-hidden="true" />
              <span>{istTime} IST · ACCEPTING PROJECTS</span>
            </span>
          </div>

          {/* Center Monumental Typography */}
          <div className="hero-kinetic__stage">
            <h1 className="hero-kinetic__title">
              <span className="hero-kinetic__line">
                <AnimatedChars text="ENGINEERING" />
              </span>
              <span className="hero-kinetic__line">
                <span className="hero-kinetic__line--accent">
                  <AnimatedChars text="THE" />
                  <AnimatedChars text="Unexpected." className="hero-kinetic__serif" />
                </span>
              </span>
            </h1>

            <div className="hero-kinetic__bottom hero-reveal">
              <p className="hero-kinetic__lead">
                An independent Bengaluru tech and creative studio crafting custom websites, modern
                web software, real-time 3D motion, and sharp human storytelling — built from zero
                templates.
              </p>

              <div className="hero-kinetic__actions">
                <a
                  href="#services"
                  className="mx-btn mx-btn--primary"
                  data-cursor="EXPLORE"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate('services')
                  }}
                >
                  <span>Explore Capabilities</span>
                  <ArrowDownRight size={16} className="btn-arrow" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="mx-btn mx-btn--ghost"
                  data-cursor="START"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate('contact')
                  }}
                >
                  <span>Start a Project</span>
                  <ArrowUpRight size={16} className="btn-arrow" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signal Vermilion Kinetic Ticker */}
      <div className="cinema-marquee" aria-hidden="true">
        <div className="cinema-marquee__track">
          {[0, 1].map((dup) => (
            <div key={dup} style={{ display: 'flex', gap: '2.75rem' }}>
              {[
                'Web Design & Software Engineering',
                'Interactive 3D & WebGL',
                'Custom Frontend Architecture',
                'Content Writing & Editorial',
                'Video Editing & Post-Production',
                'Short Film Scriptwriting',
                'Creative Direction',
              ].map((item) => (
                <span key={`${dup}-${item}`} className="cinema-marquee__item">
                  <span>{item}</span>
                  <span className="cinema-marquee__dot" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
