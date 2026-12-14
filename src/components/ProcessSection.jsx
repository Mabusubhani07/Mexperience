import { PROCESS_STAGES } from '../data/studioData'

export default function ProcessSection() {
  return (
    <section id="process" className="process-terracotta" aria-labelledby="process-heading">
      <div className="mx-container">
        <div className="process-terracotta__head">
          <div>
            <span className="mx-eyebrow">How We Work</span>
            <h2 id="process-heading" className="process-terracotta__title">
              From First Spark
              <br />
              <em>To Live Launch.</em>
            </h2>
          </div>

          <p style={{ maxWidth: '44ch', fontSize: '1rem', lineHeight: 1.65, color: 'rgba(255,255,255,0.92)' }}>
            Four clear, focused stages — direct collaboration, zero agency friction, and high-craft
            engineering from start to ship.
          </p>
        </div>

        <div className="process-terracotta__grid" role="list">
          {PROCESS_STAGES.map((stage) => (
            <article key={stage.number} className="process-pill-card" role="listitem">
              <div>
                <div className="process-pill-card__num">{stage.number}</div>
                <div className="process-pill-card__sub">{stage.subtitle}</div>
                <h3 className="process-pill-card__title">{stage.title}</h3>
                <p className="process-pill-card__desc">{stage.description}</p>
              </div>

              <p className="process-pill-card__detail">{stage.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
