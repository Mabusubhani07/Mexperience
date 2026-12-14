import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export default function AboutSection() {
  const sectionRef = useRef(null)
  const collageRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const collage = collageRef.current
    if (!collage || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Subtle scroll-linked parallax assembly while keeping all pieces 100% visible
      const configs = [
        { selector: '.collage-photo-main', from: { y: 26, rotate: -2 } },
        { selector: '.collage-filmstrip', from: { x: 24, y: -18, rotate: 4 } },
        { selector: '.collage-editorial-page', from: { x: -22, y: 24, rotate: -3 } },
        { selector: '.collage-aperture', from: { x: -18, y: -18, rotate: -22 } },
        { selector: '.collage-prism', from: { x: 20, y: 26, rotate: 4 } },
      ]

      configs.forEach(({ selector, from }) => {
        const el = collage.querySelector(selector)
        if (!el) return
        gsap.fromTo(
          el,
          from,
          {
            x: 0,
            y: 0,
            rotate: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: collage,
              start: 'top 90%',
              end: 'center 55%',
              scrub: 0.9,
            },
          }
        )
      })
    }, collage)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <section id="about" ref={sectionRef} className="mx-section about" aria-labelledby="about-heading">
      <div
        className="light-leak light-leak--amber"
        style={{ width: 420, height: 420, top: '8%', right: '-10%', opacity: 0.22 }}
        aria-hidden="true"
      />

      <div className="mx-container about__grid">
        {/* Editorial Narrative */}
        <div className="about__content">
          <span className="mx-eyebrow about-reveal">About — Our Creative Universe</span>

          <h2 id="about-heading" className="mx-heading about-reveal">
            More Than Creativity.
            <br />
            <span className="mx-serif-italic" style={{ color: 'var(--accent)' }}>
              It&apos;s An Experience.
            </span>
          </h2>

          <p className="mx-lead about-reveal">
            MStudio is a multidisciplinary creative space founded by Mabusubhani where ideas transform into
            meaningful stories. From the written word to the moving image, we combine imagination,
            craft and visual expression to create work that connects with people.
          </p>

          <blockquote className="about__statement about-reveal">
            &ldquo;We don&apos;t just create content. We create experiences worth
            remembering.&rdquo;
          </blockquote>

          <div className="about__metrics about-reveal" aria-label="Studio creative scope">
            <div>
              <div className="about__metric-val">08</div>
              <div className="about__metric-label">Creative Disciplines</div>
            </div>
            <div>
              <div className="about__metric-val">360°</div>
              <div className="about__metric-label">Word to Cinema</div>
            </div>
            <div>
              <div className="about__metric-val">01</div>
              <div className="about__metric-label">Unified Vision</div>
            </div>
          </div>
        </div>

        {/* Scroll-Assembling Creative Collage */}
        <div
          ref={collageRef}
          className="about__collage"
          aria-label="Assembling Indian atmospheric mood collage featuring Agra mist, Jaisalmer heritage, earthen diya light, and studio philosophy"
        >
          <div className="collage-piece collage-type-fragment" aria-hidden="true">
            Katha
            <br />
            Craft
          </div>

          <div className="collage-piece collage-aperture" aria-hidden="true">
            <div className="collage-aperture__inner">LIGHT · INDIA</div>
          </div>

          <figure className="collage-piece collage-photo-main cinema-mask">
            <img
              src="/media/india-taj-mist.webp"
              alt="Taj Mahal emerging through morning mist in Agra — credited Indian mood reference"
              loading="lazy"
              decoding="async"
            />
          </figure>

          <div className="collage-piece collage-filmstrip glow-border">
            <div className="collage-filmstrip__frame">
              <img
                src="/media/india-jaisalmer-cinema.webp"
                alt="Golden sandstone alley in Jaisalmer Fort — credited Indian cinema heritage mood reference"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="collage-filmstrip__code">
              <span>JAISALMER REF</span>
              <span>CC BY-SA</span>
            </div>
          </div>

          <article className="collage-piece collage-editorial-page glow-border">
            <div className="collage-editorial-page__kicker">Studio Philosophy</div>
            <p className="collage-editorial-page__quote">
              &ldquo;Rooted in Indian emotion, quiet light, and stories told with honesty.&rdquo;
            </p>
            <div
              style={{
                marginTop: '0.65rem',
                fontSize: '0.68rem',
                color: 'var(--muted)',
              }}
            >
              Curated Indian visual references · Photo credits in footer
            </div>
          </article>

          <figure className="collage-piece collage-prism cinema-mask">
            <img
              src="/media/india-diya-light.webp"
              alt="Warm earthen diya burning in quiet darkness — credited Indian mood reference"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </div>
    </section>
  )
}
