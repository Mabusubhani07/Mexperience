import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useReducedMotion } from '../hooks/useReducedMotion'

const BRAND_LETTERS = ['M', 'A', 'A', 'B']

/**
 * Unskippable 4-Act Tactile Editorial Cinema Intro (~13.8s) for Maab Tech Studio.
 * Zero AI sci-fi clichés, zero glassmorphism, zero sample previews, zero skip/progress clutter.
 *
 *  - Act I   (0.0s -> 3.3s): Warm Khadi Paper & Drafting Grid ("NOT A TEMPLATE. NOT A COPY.")
 *  - Act II  (3.3s -> 6.7s): Terracotta Modernist Poster & Giant Kinetic Outlines ("DESIGNED TO BE FELT.")
 *  - Act III (6.7s -> 10.1s): Matte Espresso Darkroom & Monolith Signature ("MAAB Tech Studio")
 *  - Act IV  (10.1s -> 13.8s): Physical Ivory Gallery Welcome Board -> Left & Right Studio Doors Open
 */
export default function CinematicIntro({ onRevealStart, onComplete }) {
  const prefersReducedMotion = useReducedMotion()
  const rootRef = useRef(null)
  const hasExitedRef = useRef(false)
  const [isExiting, setIsExiting] = useState(false)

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

  // Respect prefers-reduced-motion accessibility setting
  useEffect(() => {
    if (!prefersReducedMotion) return
    onRevealStart?.()
    onComplete?.()
  }, [prefersReducedMotion, onRevealStart, onComplete])

  // Finale: Welcome Board glides up and Studio Doors part Left & Right into the live Hero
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

    const board = root.querySelector('.cine-board')
    const leftDoor = root.querySelector('.cine-door--left')
    const rightDoor = root.querySelector('.cine-door--right')
    const regs = root.querySelectorAll('.cine-reg')

    const exitTl = gsap.timeline({
      onComplete: () => onComplete?.(),
    })

    exitTl
      .to(regs, { opacity: 0, duration: 0.3, ease: 'power2.out' }, 0)
      .to(
        board,
        {
          y: -48,
          scale: 0.96,
          opacity: 0,
          duration: 0.55,
          ease: 'power3.in',
        },
        0
      )
      .add(() => {
        onRevealStart?.()
      }, 0.32)
      .to(leftDoor, { xPercent: -102, duration: 1.05, ease: 'power4.inOut' }, 0.25)
      .to(rightDoor, { xPercent: 102, duration: 1.05, ease: 'power4.inOut' }, 0.25)
  }, [onComplete, onRevealStart])

  // Master 4-Act Editorial Director's Timeline (~13.8s total)
  useEffect(() => {
    if (prefersReducedMotion) return
    const root = rootRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      const regs = root.querySelectorAll('.cine-reg')

      // Act I refs
      const act1 = root.querySelector('.cine-act--1')
      const vLines = act1.querySelectorAll('.cine-draft-v')
      const hLines = act1.querySelectorAll('.cine-draft-h')
      const a1Tag = act1.querySelector('.cine-a1__tag')
      const a1Lines = act1.querySelectorAll('.cine-a1__line')
      const a1Note = act1.querySelector('.cine-a1__note')

      // Act II refs
      const act2 = root.querySelector('.cine-act--2')
      const mqRows = act2.querySelectorAll('.cine-marquee__row')
      const a2Kicker = act2.querySelector('.cine-a2__kicker')
      const a2Words = act2.querySelectorAll('.cine-a2__word')
      const a2Underline = act2.querySelector('.cine-a2__underline')

      // Act III refs
      const act3 = root.querySelector('.cine-act--3')
      const monolith = act3.querySelector('.cine-a3__monolith')
      const emblem = act3.querySelector('.cine-a3__emblem')
      const chars = act3.querySelectorAll('.cine-a3__char')
      const sub = act3.querySelector('.cine-a3__sub')
      const a3Line = act3.querySelector('.cine-a3__line')
      const a3Meta = act3.querySelector('.cine-a3__meta')

      // Act IV (Asymmetric Architectural Welcome Board) refs
      const act4 = root.querySelector('.cine-act--4')
      const board = act4.querySelector('.cine-board')
      const stampSvg = act4.querySelector('.cine-board__stamp-svg')
      const welcomeWord = act4.querySelector('.cine-board__welcome')
      const welcomeTo = act4.querySelector('.cine-board__to')
      const ribbon = act4.querySelector('.cine-board__ribbon')
      const boardMeta = act4.querySelectorAll('.cine-board__topmeta, .cine-board__foot')

      // Initial states
      gsap.set(regs, { color: 'rgba(28, 24, 21, 0.32)', opacity: 0 })
      gsap.set(vLines, { scaleY: 0 })
      gsap.set(hLines, { scaleX: 0 })
      gsap.set([a1Tag, a1Note], { y: 18, opacity: 0 })
      gsap.set(a1Lines, { yPercent: 112 })

      gsap.set(act2, { autoAlpha: 1 })
      gsap.set(a2Kicker, { y: 16, opacity: 0 })
      gsap.set(a2Words, { yPercent: 115 })
      gsap.set(a2Underline, { scaleX: 0 })

      gsap.set(act3, { autoAlpha: 1 })
      gsap.set(monolith, { scale: 1.22, opacity: 0 })
      gsap.set(emblem, { scale: 0.72, opacity: 0 })
      gsap.set(chars, { yPercent: 118 })
      gsap.set(sub, { yPercent: 115 })
      gsap.set(a3Line, { scaleX: 0 })
      gsap.set(a3Meta, { y: 14, opacity: 0 })

      gsap.set(act4, { autoAlpha: 0 })
      gsap.set(board, { y: 46, scale: 0.94, opacity: 0 })
      gsap.set([welcomeWord, welcomeTo], { yPercent: 115 })
      gsap.set(ribbon, { clipPath: 'inset(0% 100% 0% 0%)' })
      gsap.set(boardMeta, { y: 14, opacity: 0 })

      gsap.to(stampSvg, { rotation: 360, duration: 16, repeat: -1, ease: 'none' })

      const tl = gsap.timeline()

      // =====================================================================
      // ACT I (0.0s -> 3.35s): Warm Khadi Paper & Drafting Grid
      // =====================================================================
      tl.to(regs, { opacity: 1, duration: 0.5, ease: 'power2.out' }, 0.1)
        .to(vLines, { scaleY: 1, duration: 0.85, stagger: 0.08, ease: 'power3.inOut' }, 0.05)
        .to(hLines, { scaleX: 1, duration: 0.85, stagger: 0.08, ease: 'power3.inOut' }, 0.12)
        .to(a1Tag, { y: 0, opacity: 1, duration: 0.58, ease: 'power3.out' }, 0.35)
        .to(a1Lines, { yPercent: 0, duration: 0.88, stagger: 0.16, ease: 'power4.out' }, 0.48)
        .to(a1Note, { y: 0, opacity: 1, duration: 0.68, ease: 'power3.out' }, 1.05)
        // Hold for comfortable reading, then crisp horizontal wipe revealing Act II underneath
        .to(
          act1,
          {
            clipPath: 'inset(0% 0% 0% 100%)',
            duration: 0.82,
            ease: 'power4.inOut',
          },
          2.95
        )
        .set(act1, { autoAlpha: 0 }, 3.8)
        .to(regs, { color: 'rgba(245, 239, 230, 0.45)', duration: 0.4 }, 3.15)

      // =====================================================================
      // ACT II (3.15s -> 6.8s): Terracotta Modernist Poster + Kinetic Outlines
      // =====================================================================
      tl.fromTo(
        mqRows[0],
        { xPercent: 0 },
        { xPercent: -14, duration: 4.2, ease: 'none' },
        3.0
      )
        .fromTo(
          mqRows[1],
          { xPercent: -14 },
          { xPercent: 0, duration: 4.2, ease: 'none' },
          3.0
        )
        .fromTo(
          mqRows[2],
          { xPercent: -4 },
          { xPercent: -18, duration: 4.2, ease: 'none' },
          3.0
        )
        .to(a2Kicker, { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' }, 3.35)
        .to(a2Words, { yPercent: 0, duration: 0.85, stagger: 0.14, ease: 'power4.out' }, 3.48)
        .to(a2Underline, { scaleX: 1, duration: 0.72, ease: 'power3.out' }, 4.05)
        // Hold comfortably, then dramatic upward curtain wipe revealing Act III Darkroom
        .to(
          act2,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.84,
            ease: 'power4.inOut',
          },
          6.35
        )
        .set(act2, { autoAlpha: 0 }, 7.22)

      // =====================================================================
      // ACT III (6.55s -> 10.15s): Matte Espresso Darkroom — MAAB Tech Studio
      // =====================================================================
      tl.to(monolith, { scale: 1, opacity: 1, duration: 1.35, ease: 'power3.out' }, 6.65)
        .to(emblem, { scale: 1, opacity: 1, duration: 0.72, ease: 'back.out(1.4)' }, 6.8)
        .to(chars, { yPercent: 0, duration: 0.88, stagger: 0.08, ease: 'power4.out' }, 7.0)
        .to(sub, { yPercent: 0, duration: 0.72, ease: 'power3.out' }, 7.45)
        .to(a3Line, { scaleX: 1, duration: 0.68, ease: 'power3.out' }, 7.72)
        .to(a3Meta, { y: 0, opacity: 1, duration: 0.62, ease: 'power3.out' }, 7.9)
        // Hold comfortably, then dissolve smoothly into Act IV Welcome Board
        .to(
          act3,
          {
            opacity: 0,
            y: -26,
            duration: 0.58,
            ease: 'power3.in',
          },
          9.75
        )
        .set(act3, { autoAlpha: 0 }, 10.35)

      // =====================================================================
      // ACT IV (10.15s -> 13.85s): Asymmetric Architectural Welcome Board
      // =====================================================================
      tl.set(act4, { autoAlpha: 1 }, 10.15)
        .to(board, { y: 0, scale: 1, opacity: 1, duration: 0.88, ease: 'power4.out' }, 10.22)
        .to(welcomeWord, { yPercent: 0, duration: 0.82, ease: 'power4.out' }, 10.48)
        .to(welcomeTo, { yPercent: 0, duration: 0.72, ease: 'power4.out' }, 10.62)
        .to(
          ribbon,
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.78, ease: 'power4.inOut' },
          10.82
        )
        .to(boardMeta, { y: 0, opacity: 1, duration: 0.65, stagger: 0.12, ease: 'power3.out' }, 11.1)
        // Generous reading hold on the Welcome Board, then open the studio doors
        .add(() => {
          triggerExit()
        }, 13.9)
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
      {/* Left & Right Studio Doors (part cleanly at the end) */}
      <div className="cine-door cine-door--left" aria-hidden="true" />
      <div className="cine-door cine-door--right" aria-hidden="true" />

      {/* Print Registration Marks (+) */}
      <span className="cine-reg cine-reg--tl" aria-hidden="true">+</span>
      <span className="cine-reg cine-reg--tr" aria-hidden="true">+</span>
      <span className="cine-reg cine-reg--bl" aria-hidden="true">+</span>
      <span className="cine-reg cine-reg--br" aria-hidden="true">+</span>

      {/* ACT IV: Asymmetric Architectural Welcome Board */}
      <section className="cine-act cine-act--4" aria-label="Welcome Board">
        <div className="cine-board">
          <div className="cine-board__spine" aria-hidden="true">
            <span className="cine-board__spine-label">Bengaluru · 2026</span>

            <div className="cine-board__stamp">
              <svg className="cine-board__stamp-svg" viewBox="0 0 120 120">
                <defs>
                  <path
                    id="cineStampCircle"
                    d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <text className="cine-board__stamp-text">
                  <textPath href="#cineStampCircle">
                    MAAB TECH STUDIO · WEB &amp; SOFTWARE ·
                  </textPath>
                </text>
              </svg>
              <span className="cine-board__stamp-m">M</span>
            </div>
          </div>

          <div className="cine-board__main">
            <span className="cine-board__bg-m" aria-hidden="true">M</span>

            <div className="cine-board__topmeta">
              <span>Independent Studio</span>
              <span>Web · Software · Craft</span>
            </div>

            <div className="cine-board__headline-wrap">
              <div className="cine-board__welcome-row">
                <div className="cine-mask">
                  <p className="cine-board__welcome">Welcome</p>
                </div>
                <div className="cine-mask">
                  <span className="cine-board__to">to</span>
                </div>
              </div>

              <div className="cine-board__ribbon">
                <h2 className="cine-board__title">Maab Tech Studio</h2>
              </div>
            </div>

            <div className="cine-board__foot">
              <p className="cine-board__copy">
                Thoughtful software, sharp websites, and digital craft built from scratch —
                step inside and explore our work.
              </p>
              <span className="cine-board__mark" aria-hidden="true">↗</span>
            </div>
          </div>
        </div>
      </section>

      {/* ACT III: Matte Espresso Darkroom + Architectural Monolith Signature */}
      <section className="cine-act cine-act--3" aria-label="Maab Tech Studio Identity">
        <div className="cine-a3__monolith" aria-hidden="true">M</div>
        <div className="cine-a3__content">
          <div className="cine-a3__emblem" aria-hidden="true">
            <span>M</span>
          </div>
          <div className="cine-mask">
            <h1 className="cine-a3__brand" aria-label="Maab Tech Studio">
              {BRAND_LETTERS.map((letter, idx) => (
                <span key={`${letter}-${idx}`} className="cine-a3__char" aria-hidden="true">
                  {letter}
                </span>
              ))}
            </h1>
          </div>
          <div className="cine-mask">
            <p className="cine-a3__sub">Tech Studio</p>
          </div>
          <div className="cine-a3__line" aria-hidden="true" />
          <span className="cine-a3__meta">Software · Interactive Web · Creative Direction</span>
        </div>
      </section>

      {/* ACT II: Terracotta Modernist Poster + Kinetic Outline Marquee */}
      <section
        className="cine-act cine-act--2"
        style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        aria-label="Design Philosophy"
      >
        <div className="cine-marquee-bg" aria-hidden="true">
          <div className="cine-marquee__row">SOFTWARE · ARCHITECTURE · MOTION · SYSTEMS ·</div>
          <div className="cine-marquee__row">INTERACTIVE · ENGINEERING · EDITORIAL · WEB ·</div>
          <div className="cine-marquee__row">CRAFT · PRECISION · EXPERIENCE · DIGITAL ·</div>
        </div>

        <div className="cine-a2__center">
          <span className="cine-a2__kicker">Independent Digital Craft</span>
          <div className="cine-mask">
            <p className="cine-a2__word">Designed</p>
          </div>
          <div className="cine-mask">
            <p className="cine-a2__word cine-a2__word--italic">to be</p>
          </div>
          <div className="cine-mask">
            <p className="cine-a2__word">Felt.</p>
          </div>
          <div className="cine-a2__underline" aria-hidden="true" />
        </div>
      </section>

      {/* ACT I: Warm Khadi Paper & Architectural Drafting Grid */}
      <section
        className="cine-act cine-act--1"
        style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        aria-label="Opening Manifesto"
      >
        <div className="cine-draft-grid" aria-hidden="true">
          <span className="cine-draft-v" style={{ left: '20%' }} />
          <span className="cine-draft-v" style={{ left: '50%' }} />
          <span className="cine-draft-v" style={{ left: '80%' }} />
          <span className="cine-draft-h" style={{ top: '24%' }} />
          <span className="cine-draft-h" style={{ top: '50%' }} />
          <span className="cine-draft-h" style={{ top: '76%' }} />
        </div>

        <div className="cine-a1__wrap">
          <span className="cine-a1__tag">Maab Tech Studio</span>
          <div className="cine-mask">
            <p className="cine-a1__line">Not A Template.</p>
          </div>
          <div className="cine-mask">
            <p className="cine-a1__line cine-a1__line--serif">Not A Copy.</p>
          </div>
          <p className="cine-a1__note">
            Every product, interface, and line of code is crafted from a blank page.
          </p>
        </div>
      </section>

      {/* Subtle Tactile Print Grain */}
      <div className="cine-grain" aria-hidden="true" />
    </div>
  )
}
