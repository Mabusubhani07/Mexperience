import { useCallback, useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Edit3, FileText, Grid2x2, Home, Printer } from 'lucide-react'
import { INITIAL_PORTFOLIO_SLIDES } from './designsData'

function SlideCanvas({ slide, index, total, editable, onEditField }) {
  return (
    <article
      className="mxd-slide"
      aria-label={`Slide ${index + 1} of ${total}: ${slide.title}`}
    >
      <div className="mxd-slide__top">
        <span className="mxd-slide__kicker">{slide.kicker}</span>
        <span className="mxd-slide__status-pill">{slide.status}</span>
      </div>

      <div className="mxd-slide__grid">
        <div className="mxd-slide__copy">
          {editable ? (
            <textarea
              className="mxd-slide__edit-title"
              value={slide.title}
              onChange={(e) => onEditField(slide.id, 'title', e.target.value)}
              aria-label="Edit slide title"
            />
          ) : (
            <h1 className="mxd-slide__title">{slide.title}</h1>
          )}

          {editable ? (
            <input
              className="mxd-slide__edit-sub"
              value={slide.subtitle}
              onChange={(e) => onEditField(slide.id, 'subtitle', e.target.value)}
              aria-label="Edit slide subtitle"
            />
          ) : (
            <p className="mxd-slide__subtitle">{slide.subtitle}</p>
          )}

          {editable ? (
            <textarea
              className="mxd-slide__edit-body"
              value={slide.body}
              onChange={(e) => onEditField(slide.id, 'body', e.target.value)}
              aria-label="Edit slide narrative"
            />
          ) : (
            <p className="mxd-slide__body">{slide.body}</p>
          )}

          <div className="mxd-slide__metrics">
            {slide.metrics.map((m) => (
              <div key={m.label} className="mxd-slide__metric">
                <span>{m.label}</span>
                <strong>{m.value}</strong>
              </div>
            ))}
          </div>
        </div>

        <figure className="mxd-slide__visual">
          <div className="mxd-slide__img-frame">
            <img src={slide.image} alt={slide.title} />
          </div>
          <figcaption>{slide.imageCredit}</figcaption>
        </figure>
      </div>

      <div className="mxd-slide__footer">
        <span>MEXPERIENCE STUDIO · PORTFOLIO DECK</span>
        <span>
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>
    </article>
  )
}

export default function Design01PortfolioDeck({ onNavigatePath }) {
  const [slides, setSlides] = useState(INITIAL_PORTFOLIO_SLIDES)
  const [currentIdx, setCurrentIdx] = useState(0)
  const [editable, setEditable] = useState(false)
  const [showNotes, setShowNotes] = useState(false)

  const goPrev = useCallback(() => {
    setCurrentIdx((i) => Math.max(0, i - 1))
  }, [])

  const goNext = useCallback(() => {
    setCurrentIdx((i) => Math.min(slides.length - 1, i + 1))
  }, [slides.length])

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault()
        goNext()
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault()
        goPrev()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [goNext, goPrev])

  const handleEditField = (id, field, value) => {
    setSlides((prev) => prev.map((s) => (s.id === id ? { ...s, [field]: value } : s)))
  }

  const activeSlide = slides[currentIdx]

  return (
    <div className="mxd-deck-app">
      {/* Screen-Only Navigation Bar (Hidden during Print Export) */}
      <header className="mxd-deck-bar mxd-no-print">
        <div className="mxd-deck-bar__group">
          <button
            type="button"
            className="mxd-btn-light"
            onClick={() => onNavigatePath('/samples')}
          >
            <Grid2x2 size={14} />
            <span>Samples Gallery</span>
          </button>
          <button
            type="button"
            className="mxd-btn-light"
            onClick={() => onNavigatePath('/')}
          >
            <Home size={14} />
            <span>Main Site</span>
          </button>
        </div>

        <div className="mxd-deck-bar__counter" aria-live="polite">
          SLIDE <strong>{String(currentIdx + 1).padStart(2, '0')}</strong> /{' '}
          {String(slides.length).padStart(2, '0')}
        </div>

        <div className="mxd-deck-bar__group">
          <button
            type="button"
            className={`mxd-btn-light ${editable ? 'is-lime' : ''}`}
            onClick={() => setEditable((v) => !v)}
          >
            <Edit3 size={14} />
            <span>{editable ? 'Done Editing' : 'Edit Slide Text'}</span>
          </button>
          <button
            type="button"
            className={`mxd-btn-light ${showNotes ? 'is-lime' : ''}`}
            onClick={() => setShowNotes((v) => !v)}
          >
            <FileText size={14} />
            <span>Speaker Notes</span>
          </button>
          <button
            type="button"
            className="mxd-btn-dark"
            onClick={() => window.print()}
            title="Print or Save as PDF — 1 slide per page"
          >
            <Printer size={14} />
            <span>Print 1/Page</span>
          </button>
        </div>
      </header>

      {/* Interactive 16:9 Stage (Screen View) */}
      <main className="mxd-deck-stage mxd-no-print">
        <div className="mxd-slide-frame">
          <SlideCanvas
            slide={activeSlide}
            index={currentIdx}
            total={slides.length}
            editable={editable}
            onEditField={handleEditField}
          />
        </div>

        {/* Bottom Prev / Next Controls + Slide Dots */}
        <div className="mxd-deck-controls">
          <button
            type="button"
            className="mxd-btn-light"
            onClick={goPrev}
            disabled={currentIdx === 0}
          >
            <ArrowLeft size={15} />
            <span>Previous</span>
          </button>

          <div className="mxd-deck-dots" role="tablist" aria-label="Jump to slide">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === currentIdx}
                aria-label={`Slide ${idx + 1}: ${s.title}`}
                className={`mxd-deck-dot ${idx === currentIdx ? 'is-active' : ''}`}
                onClick={() => setCurrentIdx(idx)}
              >
                0{idx + 1}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="mxd-btn-dark"
            onClick={goNext}
            disabled={currentIdx === slides.length - 1}
          >
            <span>Next</span>
            <ArrowRight size={15} />
          </button>
        </div>

        {/* Separate Speaker Notes Drawer */}
        {showNotes ? (
          <aside className="mxd-notes-panel" aria-label="Speaker notes">
            <div className="mxd-notes-panel__head">
              <strong>SPEAKER NOTES · SLIDE 0{currentIdx + 1}</strong>
              <span>Separate from visible slide &amp; excluded from print</span>
            </div>
            <p>{activeSlide.speakerNotes}</p>
          </aside>
        ) : null}
      </main>

      {/* Dedicated Print-Only Stack: One Full 16:9 Slide Per Page */}
      <div className="mxd-print-deck" aria-hidden="true">
        {slides.map((s, idx) => (
          <div key={`print-${s.id}`} className="mxd-print-page">
            <SlideCanvas
              slide={s}
              index={idx}
              total={slides.length}
              editable={false}
              onEditField={handleEditField}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
