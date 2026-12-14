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
  { text: 'fluid', accent: true },
  { text: '3D', accent: false },
  { text: 'motion,', accent: false },
  { text: 'and', accent: false },
  { text: 'honest', accent: true },
  { text: 'creative', accent: false },
  { text: 'work', accent: false },
  { text: 'from', accent: false },
  { text: 'scratch.', accent: false },
]

export default function AboutSection() {
  const textRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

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
    <section id="about" className="about-luxury" aria-labelledby="about-heading">
      <div className="mx-container">
        <div className="about-luxury__top">
          <span className="mx-eyebrow">About — Our Studio</span>
          <span className="about-luxury__loc">Independent · Bengaluru, India</span>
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

        <div className="about-cards" aria-label="Core studio pillars">
          <article className="about-card about-card--navy">
            <div>
              <span className="about-card__badge">01 · Engineering</span>
              <h3 className="about-card__title">Custom Web Software</h3>
              <p className="about-card__desc">
                Fast, custom-engineered websites, SaaS platforms, and e-commerce builds crafted
                around real product goals and clean architecture.
              </p>
            </div>
            <div className="about-card__foot">React · Next.js · Full-Stack</div>
          </article>

          <article className="about-card about-card--terracotta">
            <div>
              <span className="about-card__badge">02 · 3D &amp; Motion</span>
              <h3 className="about-card__title">Interactive WebGL Worlds</h3>
              <p className="about-card__desc">
                Sculpted Three.js scenes, tactile spring physics, and buttery 60 FPS scroll
                choreography that make launches feel unforgettable.
              </p>
            </div>
            <div className="about-card__foot">Three.js · GSAP · Physics</div>
          </article>

          <article className="about-card about-card--ice">
            <div>
              <span className="about-card__badge">03 · Story &amp; Media</span>
              <h3 className="about-card__title">Writing, Editing &amp; Film</h3>
              <p className="about-card__desc">
                Human website copy, articles, books, short-film scripts, and sharp video editing —
                bringing tech and storytelling together seamlessly.
              </p>
            </div>
            <div className="about-card__foot">Copy · Scripts · Post-Production</div>
          </article>
        </div>
      </div>
    </section>
  )
}
