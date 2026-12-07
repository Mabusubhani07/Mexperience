import { useState } from 'react'
import { ArrowUpRight, CheckCircle2, Info, Mail, MapPin, MessageCircle, Send } from 'lucide-react'
import { CONCEPT_DEMOS, STUDIO_CORE_SERVICES } from '../samplesData'
import { studioConfig } from '../../config/studioConfig'
import StudioBrandMark from './StudioBrandMark'

/**
 * Shared themed sections guaranteeing EVERY one of the 12 M Experience Studio worlds includes:
 * - Studio Approach tailored to that theme's metaphor
 * - Interactive Concept Demonstration Showcase (honestly labeled, zero fabricated clients/awards)
 * - Functional M Experience Studio Contact Section using real studio contact details
 */
export default function WorldFooterSuite({
  worldTitle,
  accent,
  light = false,
  approachKicker,
  approachTitle,
  approachSteps,
  showcaseTitle = 'Interactive Concept Demonstrations',
  contactKicker = 'START YOUR PROJECT WITH M EXPERIENCE STUDIO',
  contactHeading,
  contactSub = 'Tell us what you are building — we craft custom websites, 3D web experiences, and motion-rich digital stories.',
  closingQuote,
  onNavigatePath,
}) {
  const [activeConcept, setActiveConcept] = useState(CONCEPT_DEMOS[0])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [service, setService] = useState(STUDIO_CORE_SERVICES[0].title)
  const [message, setMessage] = useState('')
  const [feedback, setFeedback] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFeedback({ type: 'error', text: 'Please enter your name, email, and project idea.' })
      return
    }
    const brief = [
      `Hello M Experience Studio (via ${worldTitle} experience),`,
      '',
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Interested In: ${service}`,
      '',
      `Project Brief:`,
      message.trim(),
    ].join('\n')

    const waUrl = `https://wa.me/${studioConfig.whatsappNumber}?text=${encodeURIComponent(brief)}`
    const mailUrl = `mailto:${studioConfig.email}?subject=${encodeURIComponent(
      `M Experience Studio Enquiry — ${service}`
    )}&body=${encodeURIComponent(brief)}`

    setFeedback({
      type: 'success',
      text: `Thank you, ${name.trim()}. Your M Experience Studio brief is ready to send via WhatsApp or Email.`,
      waUrl,
      mailUrl,
    })
  }

  return (
    <div
      className={`mxs-suite ${light ? 'is-light' : ''}`}
      style={{ '--suite-accent': accent }}
    >
      {/* 1. Studio Approach */}
      <section id="world-approach" className="mxs-suite__section">
        <div className="mxs-container">
          <span className="mxs-suite__kicker">{approachKicker}</span>
          <h2 className="mxs-suite__heading">{approachTitle}</h2>
          <div className="mxs-suite__approach-grid">
            {approachSteps.map((step, idx) => (
              <article key={step.title} className="mxs-suite__card">
                <span className="mxs-suite__step-num">0{idx + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Interactive Concept Demonstrations (100% Honest, No Fake Clients/Awards) */}
      <section id="world-concepts" className="mxs-suite__section mxs-suite__section--alt">
        <div className="mxs-container">
          <div className="mxs-suite__showcase-head">
            <div>
              <span className="mxs-suite__kicker">M EXPERIENCE STUDIO · CAPABILITY DEMOS</span>
              <h2 className="mxs-suite__heading">{showcaseTitle}</h2>
            </div>
            <div className="mxs-suite__honest-pill" role="note">
              <Info size={14} aria-hidden="true" />
              <span>Clearly identified concept demonstrations — no fabricated clients or awards.</span>
            </div>
          </div>

          <div className="mxs-suite__concept-layout">
            <div className="mxs-suite__concept-tabs" role="tablist">
              {CONCEPT_DEMOS.map((demo, idx) => (
                <button
                  key={demo.id}
                  type="button"
                  role="tab"
                  aria-selected={activeConcept.id === demo.id}
                  className={`mxs-suite__concept-tab ${activeConcept.id === demo.id ? 'is-active' : ''}`}
                  onClick={() => setActiveConcept(demo)}
                >
                  <span>0{idx + 1}</span>
                  <div>
                    <strong>{demo.title}</strong>
                    <small>{demo.tag}</small>
                  </div>
                </button>
              ))}
            </div>

            <div className="mxs-suite__concept-panel">
              <span className="mxs-suite__kicker">{activeConcept.tag}</span>
              <h3>{activeConcept.title}</h3>
              <p>{activeConcept.summary}</p>
              <div className="mxs-suite__chips">
                {activeConcept.stack.map((tech) => (
                  <span key={tech} className="mxs-suite__chip">
                    {tech}
                  </span>
                ))}
              </div>
              <a href="#world-contact" className="mxs-suite__cta-link">
                <span>Build a bespoke experience like this</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Compelling M Experience Studio Contact Section */}
      <section id="world-contact" className="mxs-suite__section">
        <div className="mxs-container mxs-suite__contact-grid">
          <div>
            <StudioBrandMark accent={accent} subtitle={worldTitle} />
            <span className="mxs-suite__kicker" style={{ marginTop: '1.5rem' }}>
              {contactKicker}
            </span>
            <h2 className="mxs-suite__heading">{contactHeading}</h2>
            <p className="mxs-suite__sub">{contactSub}</p>

            {closingQuote ? <blockquote className="mxs-suite__quote">{closingQuote}</blockquote> : null}

            <div className="mxs-suite__channels">
              <a href={`mailto:${studioConfig.email}`} className="mxs-suite__channel">
                <Mail size={16} />
                <span>{studioConfig.email}</span>
              </a>
              <a
                href={studioConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mxs-suite__channel"
              >
                <MessageCircle size={16} />
                <span>WhatsApp: {studioConfig.whatsappDisplay}</span>
              </a>
              <div className="mxs-suite__channel">
                <MapPin size={16} />
                <span>{studioConfig.address}</span>
              </div>
            </div>
          </div>

          <form className="mxs-suite__form" onSubmit={handleSubmit} noValidate>
            <div className="mxs-suite__field-row">
              <label>
                <span>Your Name *</span>
                <input
                  type="text"
                  placeholder="Full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </label>
              <label>
                <span>Email *</span>
                <input
                  type="email"
                  placeholder="you@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </label>
            </div>

            <label>
              <span>M Experience Studio Capability</span>
              <select value={service} onChange={(e) => setService(e.target.value)}>
                {STUDIO_CORE_SERVICES.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span>Tell Us About Your Idea *</span>
              <textarea
                placeholder="Describe your website, 3D concept, or interactive brand vision..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </label>

            {feedback ? (
              <div className={`mxs-suite__feedback ${feedback.type === 'error' ? 'is-err' : ''}`}>
                <p style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  {feedback.type === 'success' ? <CheckCircle2 size={15} /> : null}
                  <span>{feedback.text}</span>
                </p>
                {feedback.waUrl ? (
                  <div className="mxs-suite__feedback-actions">
                    <a href={feedback.waUrl} target="_blank" rel="noopener noreferrer">
                      Send on WhatsApp ↗
                    </a>
                    <a href={feedback.mailUrl}>Open in Email App ↗</a>
                  </div>
                ) : null}
              </div>
            ) : null}

            <button type="submit" className="mxs-suite__submit">
              <span>Start Your Project with M Experience Studio</span>
              <Send size={15} />
            </button>
          </form>
        </div>

        <div className="mxs-container mxs-suite__bottom-bar">
          <span>© 2026 M Experience Studio · Interactive Brand World: {worldTitle}</span>
          <button
            type="button"
            className="mxs-suite__back-link"
            onClick={() => onNavigatePath('/samples')}
          >
            Explore All 12 Worlds →
          </button>
        </div>
      </section>
    </div>
  )
}
