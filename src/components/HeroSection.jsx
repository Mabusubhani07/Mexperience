import { useEffect, useRef } from 'react'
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

export default function HeroSection({ onNavigate, onOpenShowcase, introReady = true }) {
  const sectionRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  // Crisp editorial mask-slide reveal synchronized right as intro doors part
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
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.95,
              stagger: 0.018,
            }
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
        className="hero-editorial"
        aria-label="Maab Tech Studio Introduction"
      >
        {/* Crisp Architectural Drafting Grid & Subtle Giant Monogram */}
        <div className="hero-editorial__grid-bg" aria-hidden="true" />
        <div className="hero-editorial__watermark" aria-hidden="true">
          M
        </div>

        <div className="mx-container hero-editorial__inner">
          {/* Editorial Top Margin Strip */}
          <div className="hero-editorial__topbar hero-reveal">
            <span>Bengaluru · Independent Tech &amp; Design Studio</span>
            <span className="hero-editorial__status">
              <span className="hero-editorial__status-dot" aria-hidden="true" />
              <span>Available For New Builds</span>
            </span>
          </div>

          <div className="hero-editorial__layout">
            {/* Left Monumental Editorial Statement */}
            <div>
              <h1 className="hero-editorial__title">
                <span className="hero-editorial__line">
                  <AnimatedChars text="WE BUILD" />
                </span>
                <span className="hero-editorial__line">
                  <AnimatedChars text="Unmistakable" className="hero-editorial__line--serif" />
                </span>
                <span className="hero-editorial__line">
                  <span className="hero-editorial__ribbon-line">
                    <AnimatedChars text="WEB SOFTWARE." />
                  </span>
                </span>
              </h1>

              <p className="hero-editorial__lead hero-reveal">
                Maab Tech Studio designs and engineers custom websites, interactive 3D browser
                experiences, web software, and sharp creative work — coded from scratch with zero
                templates.
              </p>

              <div className="hero-editorial__actions hero-reveal">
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

            {/* Right Asymmetric Architectural Studio Dossier */}
            <aside className="hero-dossier hero-reveal" aria-label="Maab Tech Studio Dossier">
              <div className="hero-dossier__head">
                <span>STUDIO DOSSIER</span>
                <span>EST. 2026</span>
              </div>

              <div className="hero-dossier__body">
                <div className="hero-dossier__stamp-row">
                  <p className="hero-dossier__stamp-copy">
                    &ldquo;Every interface, line of code, and frame built from a blank page.&rdquo;
                  </p>
                  <div className="hero-dossier__stamp" aria-hidden="true">
                    <svg viewBox="0 0 120 120">
                      <defs>
                        <path
                          id="heroStampCircle"
                          d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                        />
                      </defs>
                      <text>
                        <textPath href="#heroStampCircle">
                          MAAB TECH STUDIO · BENGALURU ·
                        </textPath>
                      </text>
                    </svg>
                    <span>M</span>
                  </div>
                </div>

                <ul className="hero-dossier__list">
                  <li>
                    <span>01</span>
                    <span>Web Design &amp; Software</span>
                  </li>
                  <li>
                    <span>02</span>
                    <span>Interactive 3D &amp; WebGL</span>
                  </li>
                  <li>
                    <span>03</span>
                    <span>Content Writing &amp; Scripts</span>
                  </li>
                  <li>
                    <span>04</span>
                    <span>Video Editing &amp; Creative</span>
                  </li>
                </ul>
              </div>

              <div className="hero-dossier__foot">
                <button
                  type="button"
                  className="hero-dossier__sample-link"
                  onClick={onOpenShowcase}
                  data-cursor="OPEN"
                >
                  <span>Launch Interactive Samples</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Bold Espresso Discipline Ticker */}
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
                'Brand & Creative Direction',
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
