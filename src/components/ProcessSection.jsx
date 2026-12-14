import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROCESS_STAGES } from '../data/studioData'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export default function ProcessSection() {
  const sectionRef = useRef(null)
  const progressRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section.querySelector('.process__timeline'),
            start: 'top 65%',
            end: 'bottom 70%',
            scrub: 0.7,
          },
        })
      }
    }, section)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <section id="process" ref={sectionRef} className="mx-section process" aria-labelledby="process-heading">
      <div
        className="light-leak light-leak--violet"
        style={{ width: 420, height: 420, top: '12%', left: '-12%', opacity: 0.2 }}
        aria-hidden="true"
      />

      <div className="mx-container">
        <div className="process__header">
          <span className="mx-eyebrow">The Creative Process</span>
          <h2 id="process-heading" className="mx-heading" style={{ marginTop: '1rem' }}>
            From First Thought
            <br />
            <span className="mx-serif-italic" style={{ color: 'var(--accent)' }}>
              To Final Frame.
            </span>
          </h2>
          <p className="mx-lead" style={{ marginTop: '1.25rem' }}>
            Every medium follows an intentional dramatic arc—balancing strategic clarity with
            fearless artistic execution.
          </p>
        </div>

        <div className="process__timeline">
          <div className="process__rail" aria-hidden="true">
            <div ref={progressRef} className="process__rail-progress" />
          </div>

          {PROCESS_STAGES.map((stage) => (
            <article key={stage.number} className="process-step glow-border">
              <div className="process-step__node" aria-hidden="true">
                {stage.number}
              </div>

              <div>
                <div className="process-step__subtitle">
                  Stage {stage.number} — {stage.subtitle}
                </div>
                <h3 className="process-step__title">{stage.title}</h3>
                <p className="process-step__desc">{stage.description}</p>
                <p className="process-step__detail">{stage.detail}</p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <div className="process-step__visual cinema-mask">
                  <img
                    src={stage.image}
                    alt={`${stage.title} creative stage Indian mood reference`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <span style={{ fontSize: '0.68rem', color: 'var(--muted)', textAlign: 'right' }}>
                  {stage.imageCredit}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
