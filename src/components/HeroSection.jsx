import { lazy, Suspense, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { useReducedMotion } from '../hooks/useReducedMotion'

const HeroScene3D = lazy(() => import('./HeroScene3D'))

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

export default function HeroSection({ onNavigate, introReady = true }) {
  const sectionRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  // Smooth Apple-style spring reveal synchronized right as intro opens
  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const chars = section.querySelectorAll('.hero__char')
      const revealEls = section.querySelectorAll('.hero-reveal')

      if (!introReady) {
        gsap.set(chars, { yPercent: 112, opacity: 0 })
        gsap.set(revealEls, { y: 24, opacity: 0 })
      } else {
        const introTl = gsap.timeline({ defaults: { ease: 'power4.out' } })
        introTl
          .fromTo(
            chars,
            { yPercent: 112, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.018 }
          )
          .fromTo(
            revealEls,
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.85, stagger: 0.09 },
            '-=0.65'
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
        className="hero-3d"
        aria-label="Maab Tech Studio Introduction"
      >
        {/* Giant Soft Studio Wordmark Behind 3D Sculpture */}
        <div className="hero-3d__backdrop-word" aria-hidden="true">
          MAAB STUDIO
        </div>

        {/* Live Interactive Three.js 3D Sculptural Centerpiece */}
        {!prefersReducedMotion ? (
          <Suspense fallback={null}>
            <HeroScene3D />
          </Suspense>
        ) : null}

        <div className="mx-container hero-3d__inner">
          <div className="hero-3d__grid">
            <div className="hero-3d__content">
              <div className="hero-3d__pill hero-reveal">
                <span className="hero-3d__pill-dot" aria-hidden="true" />
                <span>Maab Tech Studio · Bengaluru</span>
              </div>

              <h1 className="hero-3d__title">
                <span className="hero-3d__line">
                  <AnimatedChars text="Crafting" />
                </span>
                <span className="hero-3d__line">
                  <AnimatedChars text="Unmistakable" className="hero-3d__serif" />
                </span>
                <span className="hero-3d__line">
                  <AnimatedChars text="Web Software." />
                </span>
              </h1>

              <p className="hero-3d__lead hero-reveal">
                We design and engineer custom websites, fluid 3D interactive experiences, web
                software, and sharp creative work — built with tactile precision and zero
                templates.
              </p>

              <div className="hero-3d__actions hero-reveal">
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

              <div className="hero-3d__hint hero-reveal" aria-hidden="true">
                <span>Move or click the 3D sculpture</span>
              </div>
            </div>

            <div aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* Deep Navy Smooth Studio Ticker */}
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
