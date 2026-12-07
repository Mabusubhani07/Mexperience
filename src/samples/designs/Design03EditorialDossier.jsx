import { useEffect, useState } from 'react'
import { BookOpen, Grid2x2, Home } from 'lucide-react'

const CHAPTERS = [
  {
    id: 'ch-01',
    num: 'CHAPTER I',
    title: 'Context & Creative Constraint',
    pullquote: '“Clarity is not the absence of ambition; it is ambition given disciplined form.”',
    body: 'This editorial case study layout demonstrates how Mexperience Studio structures long-form stories, founder monographs, and brand narratives. Instead of crowding identical cards onto a screen, each chapter opens with measured margins, legible column width, and generous negative space.',
    image: '/media/india-kolkata-library.webp',
    credit: 'Visual Reference · National Library of India, Kolkata — Avrajyoti Mitra (CC BY-SA 2.0)',
  },
  {
    id: 'ch-02',
    num: 'CHAPTER II',
    title: 'Decisions & Editorial Architecture',
    pullquote: '“Typography carries emotion long before a visitor finishes the first paragraph.”',
    body: 'By pairing expressive italic serifs for human pauses with clean geometric grotesks for telemetry and metadata, readers glide through dense research, product explanations, or literary excerpts without eye fatigue across desktop and mobile viewports.',
    image: '/media/writing-fountain-pen.webp',
    credit: 'Visual Reference · Fountain Pen & Notebook — Aaron Burden (CC0)',
  },
  {
    id: 'ch-03',
    num: 'CHAPTER III',
    title: 'Transparent Outcome & Attribution',
    pullquote: '“Trust begins when a creative studio is honest about what is shipped and what is concept.”',
    body: 'This editorial spread is a self-initiated Mexperience Studio format demonstration—no client quotes, third-party awards, or fabricated metrics are invented. Every external photograph remains transparently attributed to its independent photographer.',
    image: '/media/india-taj-mist.webp',
    credit: 'Visual Reference · Agra Winter Mist — Madhuranthakan Jagadeesan (CC BY-SA 4.0)',
  },
]

export default function Design03EditorialDossier({ onNavigatePath }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      setProgress(Math.min(100, Math.round((window.scrollY / max) * 100)))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="mxd-editorial">
      <div className="mxd-editorial__progress" style={{ width: `${progress}%` }} aria-hidden="true" />

      <header className="mxd-deck-bar">
        <div className="mxd-deck-bar__group">
          <button type="button" className="mxd-btn-light" onClick={() => onNavigatePath('/samples')}>
            <Grid2x2 size={14} />
            <span>Samples Gallery</span>
          </button>
          <button type="button" className="mxd-btn-light" onClick={() => onNavigatePath('/')}>
            <Home size={14} />
            <span>Main Site</span>
          </button>
        </div>

        <div className="mxd-deck-bar__counter">
          <BookOpen size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />
          EDITORIAL DOSSIER · READING PROGRESS {progress}%
        </div>

        <nav className="mxd-deck-bar__group" aria-label="Chapter shortcuts">
          {CHAPTERS.map((c, idx) => (
            <a key={c.id} href={`#${c.id}`} className="mxd-btn-light">
              Ch. 0{idx + 1}
            </a>
          ))}
        </nav>
      </header>

      <article className="mxd-editorial__page">
        <header className="mxd-editorial__cover">
          <span className="mxd-editorial__kicker">MEXPERIENCE STUDIO · EDITORIAL MONOGRAPH SAMPLE</span>
          <h1>
            The Architecture of
            <br />
            <em>Long-Form Digital Reading.</em>
          </h1>
          <p className="mxd-editorial__deck">
            A print-inspired Swiss editorial layout demonstrating how essays, case studies, and
            literary features can live natively on the modern web.
          </p>
        </header>

        {CHAPTERS.map((ch) => (
          <section key={ch.id} id={ch.id} className="mxd-editorial__chapter">
            <div className="mxd-editorial__col-meta">
              <span>{ch.num}</span>
              <blockquote>{ch.pullquote}</blockquote>
            </div>
            <div className="mxd-editorial__col-main">
              <h2>{ch.title}</h2>
              <p className="mxd-editorial__dropcap">{ch.body}</p>
              <figure className="mxd-editorial__figure">
                <img src={ch.image} alt={ch.title} loading="lazy" />
                <figcaption>{ch.credit}</figcaption>
              </figure>
            </div>
          </section>
        ))}
      </article>
    </div>
  )
}
