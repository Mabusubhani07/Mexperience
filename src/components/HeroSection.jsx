import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react'
import { HERO_SCENES } from '../data/studioData'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

function AnimatedChars({ text, className = '' }) {
  return (
    <span className={className} aria-label={text}>
      {text.split('').map((char, index) => (
        <span
          key={`${text}-${index}`}
          className="hero__char"
          aria-hidden="true"
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  )
}

export default function HeroSection({ onNavigate, introReady = true }) {
  const sectionRef = useRef(null)
  const backdropRef = useRef(null)
  const innerRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const [activeScene, setActiveScene] = useState(0)

  // Cycle cinematic background montage scenes
  useEffect(() => {
    if (prefersReducedMotion) return
    const timer = window.setInterval(() => {
      setActiveScene((prev) => (prev + 1) % HERO_SCENES.length)
    }, 6200)
    return () => window.clearInterval(timer)
  }, [prefersReducedMotion])

  // GSAP letter-by-letter blur-to-focus reveal & cinematic scroll transition
  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const chars = section.querySelectorAll('.hero__char')
      const revealEls = section.querySelectorAll('.hero-reveal')

      if (!introReady) {
        gsap.set(chars, { yPercent: 115, opacity: 0, filter: 'blur(14px)' })
        gsap.set(revealEls, { y: 26, opacity: 0 })
      } else {
        const introTl = gsap.timeline({ defaults: { ease: 'power4.out' } })
        introTl
          .fromTo(
            chars,
            { yPercent: 115, opacity: 0, filter: 'blur(14px)' },
            {
              yPercent: 0,
              opacity: 1,
              filter: 'blur(0px)',
              duration: 1.15,
              stagger: 0.022,
            }
          )
          .fromTo(
            revealEls,
            { y: 26, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.95, stagger: 0.1 },
            '-=0.72'
          )
      }

      // Parallax depth & cinematic transition into next section
      if (backdropRef.current) {
        gsap.to(backdropRef.current, {
          yPercent: 16,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      if (innerRef.current) {
        gsap.to(innerRef.current, {
          y: -70,
          opacity: 0.18,
          filter: 'blur(4px)',
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'center top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
    }, section)

    return () => ctx.revert()
  }, [prefersReducedMotion, introReady])

  const currentScene = HERO_SCENES[activeScene]

  return (
    <>
      <section id="home" ref={sectionRef} className="hero" aria-label="Maab Tech Studio Introduction">
        {/* Moving Cinematic Montage Backdrop */}
        <div ref={backdropRef} className="hero__backdrop" aria-hidden="true">
          {HERO_SCENES.map((scene, idx) => (
            <div
              key={scene.id}
              className={`hero__scene ${idx === activeScene ? 'is-active' : ''}`}
            >
              <img
                src={scene.src}
                alt=""
                style={{ objectPosition: scene.focal }}
                loading={idx === 0 ? 'eager' : 'lazy'}
                fetchPriority={idx === 0 ? 'high' : 'auto'}
                decoding="async"
              />
            </div>
          ))}
        </div>

        <div className="hero__veil" aria-hidden="true" />
        <div className="hero__ambient-orb hero__ambient-orb--1" aria-hidden="true" />
        <div className="hero__ambient-orb hero__ambient-orb--2" aria-hidden="true" />

        <div ref={innerRef} className="mx-container hero__inner">
          {/* Top Scene Telemetry */}
          <div className="hero__meta-bar hero-reveal">
            <div aria-hidden="true" />

            <div className="hero__scene-telemetry" aria-label="Active background visual scene">
              <span>{currentScene.caption}</span>
              <div className="hero__scene-dots" role="tablist" aria-label="Select hero mood frame">
                {HERO_SCENES.map((scene, idx) => (
                  <button
                    key={scene.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeScene}
                    aria-label={`View scene ${idx + 1}: ${scene.caption}`}
                    className={`hero__scene-dot ${idx === activeScene ? 'is-active' : ''}`}
                    onClick={() => setActiveScene(idx)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Main Sculptural Hero Headline */}
          <h1 className="hero__title">
            <span className="hero__line">
              <AnimatedChars text="WE TURN" />
            </span>
            <span className="hero__line">
              <AnimatedChars text="IMAGINATION" className="hero__line--serif" />
            </span>
            <span className="hero__line">
              <AnimatedChars text="INTO EXPERIENCE." />
            </span>
          </h1>

          {/* Supporting Narrative, CTAs & Cinema Preview Card */}
          <div className="hero__bottom-grid">
            <div className="hero-reveal">
              <p className="hero__support">
                An independent creative studio bringing words, visuals and motion together to tell
                stories that stay.
              </p>
              <p className="hero__alt-statement">
                We create. We write. We capture. We bring imagination to life.
              </p>

              <div className="hero__actions">
                <a
                  href="#work"
                  className="mx-btn mx-btn--primary"
                  data-cursor="VIEW WORK"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate('work')
                  }}
                >
                  <span>Explore Our Work</span>
                  <ArrowDownRight size={17} className="btn-arrow" aria-hidden="true" />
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
                  <ArrowUpRight size={17} className="btn-arrow" aria-hidden="true" />
                </a>
              </div>
            </div>

            <aside className="hero__reel-card glow-border hero-reveal" aria-label="Indian visual mood reference">
              <div className="hero__reel-frame">
                <img
                  src={HERO_SCENES[(activeScene + 1) % HERO_SCENES.length].src}
                  alt={HERO_SCENES[(activeScene + 1) % HERO_SCENES.length].alt}
                  loading="eager"
                  decoding="async"
                />
              </div>
              <div className="hero__reel-caption">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Sparkles size={13} color="var(--accent)" aria-hidden="true" />
                  {HERO_SCENES[(activeScene + 1) % HERO_SCENES.length].location}
                </span>
                <span>0{activeScene + 1} / 0{HERO_SCENES.length}</span>
              </div>
              <div
                style={{
                  fontSize: '0.68rem',
                  color: 'rgba(255,255,255,0.48)',
                  lineHeight: 1.4,
                }}
              >
                Visual mood reference (not shot by Maab Tech Studio) · Photo:{' '}
                {HERO_SCENES[(activeScene + 1) % HERO_SCENES.length].credit}
              </div>
            </aside>
          </div>
        </div>

        <a
          href="#about"
          className="hero__scroll-indicator"
          onClick={(e) => {
            e.preventDefault()
            onNavigate('about')
          }}
          aria-label="Scroll to About Maab Tech Studio"
        >
          <span>Scroll</span>
          <span className="hero__scroll-line" aria-hidden="true" />
        </a>
      </section>

      {/* Atmospheric Discipline Marquee */}
      <div className="cinema-marquee" aria-hidden="true">
        <div className="cinema-marquee__track">
          {[0, 1].map((dup) => (
            <div key={dup} style={{ display: 'flex', gap: '2.75rem' }}>
              {[
                'Content Writing & Copywriting',
                'Books & Literary Craft',
                'Editorial & Journalism',
                'Fine-Art Photography',
                'Cinematic Video Editing',
                'Short Film & Scriptwriting',
                'Cinematography & Filmmaking',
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
