import { PROCESS_STAGES } from '../data/studioData'

export default function ProcessSection() {
  return (
    <section id="process" className="process-blueprint" aria-labelledby="process-heading">
      <div className="mx-container">
        <div className="process-blueprint__head">
          <div>
            <span className="mx-eyebrow">How We Work</span>
            <h2 id="process-heading" className="mx-heading" style={{ marginTop: '0.95rem' }}>
              From Blank Editor
              <br />
              <span className="mx-serif-italic" style={{ color: 'var(--accent)' }}>
                To Live Launch.
              </span>
            </h2>
          </div>

          <p className="mx-lead" style={{ maxWidth: '44ch' }}>
            Four direct, disciplined stages — no bloated agency layers, no endless decks, just
            clear decisions and fast execution.
          </p>
        </div>

        <div className="process-blueprint__grid" role="list">
          {PROCESS_STAGES.map((stage) => (
            <article key={stage.number} className="process-cell" role="listitem">
              <div>
                <div className="process-cell__num">{stage.number}</div>
                <div className="process-cell__sub">{stage.subtitle}</div>
                <h3 className="process-cell__title">{stage.title}</h3>
                <p className="process-cell__desc">{stage.description}</p>
              </div>

              <p className="process-cell__detail">{stage.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
