import { WHY_PILLARS } from '../data/studioData'

export default function WhySection() {
  return (
    <section id="why" className="mx-section why" aria-labelledby="why-heading">
      <div
        className="light-leak light-leak--amber"
        style={{ width: 380, height: 380, bottom: '-8%', right: '-6%', opacity: 0.25 }}
        aria-hidden="true"
      />

      <div className="mx-container">
        <div className="why__header">
          <div>
            <span className="mx-eyebrow">Why Mexperience Studio</span>
            <h2 id="why-heading" className="mx-heading" style={{ marginTop: '1rem' }}>
              Different Mediums.
              <br />
              <span className="mx-serif-italic" style={{ color: 'var(--accent)' }}>
                One Creative Vision.
              </span>
            </h2>
          </div>

          <blockquote className="why__manifesto">
            &ldquo;Every great creation begins with an idea. We give that idea a voice, a visual
            identity and a story worth experiencing.&rdquo;
          </blockquote>
        </div>

        <div className="why__pillars" role="list">
          {WHY_PILLARS.map((pillar) => (
            <div key={pillar.index} className="why-pillar" role="listitem">
              <span className="why-pillar__index" aria-hidden="true">
                {pillar.index}
              </span>
              <p className="why-pillar__statement">
                <span className="why-pillar__lead">{pillar.lead}</span>
                <span>{pillar.rest}</span>
              </p>
              <span className="why-pillar__medium">{pillar.medium}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
