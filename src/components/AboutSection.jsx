import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const MANIFESTO_WORDS = [
  { text: 'Most', accent: false },
  { text: 'websites', accent: false },
  { text: 'feel', accent: false },
  { text: 'copied', accent: false },
  { text: 'from', accent: false },
  { text: 'the', accent: false },
  { text: 'same', accent: false },
  { text: 'template.', accent: true },
  { text: 'At', accent: false },
  { text: 'Maab', accent: false },
  { text: 'Tech', accent: false },
  { text: 'Studio,', accent: false },
  { text: 'we', accent: false },
  { text: 'engineer', accent: true },
  { text: 'custom', accent: false },
  { text: 'web', accent: false },
  { text: 'software,', accent: false },
  { text: 'tactile', accent: true },
  { text: '3D', accent: false },
  { text: 'motion,', accent: false },
  { text: 'and', accent: false },
  { text: 'sharp', accent: false },
  { text: 'human', accent: true },
  { text: 'storytelling', accent: false },
  { text: 'from', accent: false },
  { text: 'a', accent: false },
  { text: 'blank', accent: false },
  { text: 'screen.', accent: false },
]

export default function AboutSection() {
  const sectionRef = useRef(null)
  const textRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  // Scroll-scrubbed word-by-word ink illumination
  useEffect(() => {
    const container = textRef.current
    if (!container || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const words = container.querySelectorAll('.about-scroll-word')
      gsap.fromTo(
        words,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top 82%',
            end: 'bottom 45%',
            scrub: 0.6,
          },
        }
      )
    }, container)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <section id="about" ref={sectionRef} className="about-gallery" aria-labelledby="about-heading">
      <div className="mx-container">
        <div className="about-gallery__top">
          <span className="mx-eyebrow">About — The Studio Philosophy</span>
          <span className="about-gallery__coord">13.10° N · 77.59° E · BENGALURU</span>
        </div>

        <h2 id="about-heading" ref={textRef} className="about-scroll-text">
          {MANIFESTO_WORDS.map((word, idx) => (
            <span
              key={`${word.text}-${idx}`}
              className={`about-scroll-word ${word.accent ? 'about-scroll-word--accent' : ''}`}
            >
              {word.text}
            </span>
          ))}
        </h2>

        <div className="about-tiles" aria-label="Core studio pillars">
          <article className="about-tile">
            <div>
              <span className="about-tile__num">01 / ENGINEERING</span>
              <h3 className="about-tile__title">Custom Web Software</h3>
              <p className="about-tile__desc">
                Production web applications, SaaS interfaces, e-commerce platforms, and fast
                full-stack architectures built cleanly from scratch.
              </p>
            </div>
            <div className="about-tile__foot">React · Next.js · Node · Performance</div>
          </article>

          <article className="about-tile">
            <div>
              <span className="about-tile__num">02 / INTERACTION</span>
              <h3 className="about-tile__title">3D &amp; Kinetic Motion</h3>
              <p className="about-tile__desc">
                Real-time Three.js scenes, GPU-efficient scroll choreography, and physics-driven
                micro-interactions that feel unmistakable.
              </p>
            </div>
            <div className="about-tile__foot">Three.js · WebGL · GSAP · 60 FPS</div>
          </article>

          <article className="about-tile">
            <div>
              <span className="about-tile__num">03 / NARRATIVE</span>
              <h3 className="about-tile__title">Writing, Editing &amp; Film</h3>
              <p className="about-tile__desc">
                Human website copy, long-form articles, short-film scripts, crisp video editing,
                and cohesive creative direction under one roof.
              </p>
            </div>
            <div className="about-tile__foot">Copy · Scripts · Post-Production</div>
          </article>
        </div>
      </div>
    </section>
  )
}
