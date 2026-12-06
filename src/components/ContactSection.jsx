import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, CheckCircle2, Mail, MapPin, MessageCircle, Send } from 'lucide-react'
import { BUDGET_RANGES, SERVICES_DATA } from '../data/studioData'
import { studioConfig } from '../config/studioConfig'
import { useReducedMotion } from '../hooks/useReducedMotion'

export default function ContactSection({ selectedService, onServiceChange }) {
  const canvasRef = useRef(null)
  const formRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    budget: '',
    description: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState({ type: '', message: '', whatsappBriefUrl: '', mailtoBriefUrl: '' })

  const activeService = selectedService || SERVICES_DATA[0].title

  // Subtle floating film-dust particles background
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || prefersReducedMotion) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = (canvas.width = canvas.offsetWidth)
    let height = (canvas.height = canvas.offsetHeight)
    const particles = Array.from({ length: 34 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.8 + 0.5,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -Math.random() * 0.35 - 0.08,
      alpha: Math.random() * 0.45 + 0.12,
      amber: Math.random() > 0.35,
    }))

    let isVisible = true
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.05 }
    )
    observer.observe(canvas)

    const onResize = () => {
      width = canvas.width = canvas.offsetWidth
      height = canvas.height = canvas.offsetHeight
    }
    window.addEventListener('resize', onResize)

    let rafId = 0
    const render = () => {
      rafId = requestAnimationFrame(render)
      if (!isVisible) return

      ctx.clearRect(0, 0, width, height)
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.y < -10) {
          p.y = height + 10
          p.x = Math.random() * width
        }
        if (p.x < -10) p.x = width + 10
        if (p.x > width + 10) p.x = -10

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.amber
          ? `rgba(166, 88, 48, ${p.alpha * 0.7})`
          : `rgba(72, 73, 108, ${p.alpha * 0.6})`
        ctx.fill()
      }
    }
    render()

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener('resize', onResize)
    }
  }, [prefersReducedMotion])

  const handleChange = (e) => {
    const { name, value } = e.target
    if (name === 'service') {
      onServiceChange?.(value)
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }))
    }
    if (status.type) setStatus({ type: '', message: '', whatsappBriefUrl: '', mailtoBriefUrl: '' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const trimmedName = formData.name.trim()
    const trimmedEmail = formData.email.trim()
    const trimmedDesc = formData.description.trim()

    if (!trimmedName || !trimmedEmail || !trimmedDesc) {
      setStatus({
        type: 'error',
        message: 'Please complete your name, email address, and project description.',
        whatsappBriefUrl: '',
        mailtoBriefUrl: '',
      })
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(trimmedEmail)) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address so we can reply to your brief.',
        whatsappBriefUrl: '',
        mailtoBriefUrl: '',
      })
      return
    }

    setSubmitting(true)
    setStatus({ type: '', message: '', whatsappBriefUrl: '', mailtoBriefUrl: '' })

    const payload = {
      name: trimmedName,
      email: trimmedEmail,
      service: activeService,
      budget: formData.budget || 'Prefer to discuss',
      description: trimmedDesc,
      studio: studioConfig.brandName,
    }

    const formattedBrief = [
      `Hello Mexperience Studio,`,
      ``,
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Service: ${payload.service}`,
      `Budget Range: ${payload.budget}`,
      ``,
      `Project Description:`,
      payload.description,
    ].join('\n')

    const whatsappBriefUrl = studioConfig.whatsappNumber
      ? `https://wa.me/${studioConfig.whatsappNumber}?text=${encodeURIComponent(formattedBrief)}`
      : ''

    const mailtoBriefUrl = studioConfig.email
      ? `mailto:${studioConfig.email}?subject=${encodeURIComponent(
          `Project Enquiry — ${payload.service} (${payload.name})`
        )}&body=${encodeURIComponent(formattedBrief)}`
      : ''

    try {
      if (studioConfig.contactEndpoint) {
        const response = await fetch(studioConfig.contactEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        })

        if (!response.ok) {
          throw new Error('Submission endpoint returned an error.')
        }

        setStatus({
          type: 'success',
          message:
            'Thank you. Your project enquiry has been received by Mexperience Studio — we will respond shortly.',
          whatsappBriefUrl,
          mailtoBriefUrl,
        })
        setFormData({
          name: '',
          email: '',
          budget: '',
          description: '',
        })
        onServiceChange?.(SERVICES_DATA[0].title)
      } else {
        setStatus({
          type: 'success',
          message: `Thank you, ${trimmedName}. Your brief is ready — send it directly via Email or WhatsApp below so it reaches Mexperience Studio immediately.`,
          whatsappBriefUrl,
          mailtoBriefUrl,
        })
        if (mailtoBriefUrl) {
          window.location.href = mailtoBriefUrl
        }
      }
    } catch {
      setStatus({
        type: 'error',
        message:
          'We could not reach the submission service right now. You can send your brief directly via Email or WhatsApp below.',
        whatsappBriefUrl,
        mailtoBriefUrl,
      })
    } finally {
      setSubmitting(false)
    }
  }

  const hasDirectChannels = Boolean(
    studioConfig.email || studioConfig.whatsappUrl || studioConfig.address
  )

  return (
    <section id="contact" className="mx-section contact" aria-labelledby="contact-heading">
      <canvas ref={canvasRef} className="contact__particles" aria-hidden="true" />

      <div className="mx-container contact__grid">
        {/* Left Editorial Prompt */}
        <div className="contact__intro">
          <span className="mx-eyebrow">Contact — Let&apos;s Create Something</span>

          <h2 id="contact-heading" className="mx-heading">
            Have A Story
            <br />
            <span className="mx-serif-italic" style={{ color: 'var(--accent)' }}>
              Worth Telling?
            </span>
          </h2>

          <p className="mx-lead" style={{ maxWidth: '42ch' }}>
            Let&apos;s turn your next idea into something extraordinary.
          </p>

          <div>
            <button
              type="button"
              className="mx-btn mx-btn--primary"
              onClick={() => formRef.current?.querySelector('input[name="name"]')?.focus()}
            >
              <span>Start Your Project</span>
              <ArrowUpRight size={17} className="btn-arrow" aria-hidden="true" />
            </button>
          </div>

          {hasDirectChannels ? (
            <div className="contact__channels" aria-label="Direct studio contact channels">
              {studioConfig.email ? (
                <a href={`mailto:${studioConfig.email}`} className="contact__channel-link">
                  <Mail size={18} color="var(--accent)" aria-hidden="true" />
                  <div>
                    <div style={{ fontSize: '0.7rem', letterSpacing: '0.18em', color: 'var(--muted)', textTransform: 'uppercase' }}>
                      Direct Email
                    </div>
                    <div>{studioConfig.email}</div>
                  </div>
                </a>
              ) : null}

              {studioConfig.whatsappUrl ? (
                <a
                  href={studioConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__channel-link"
                >
                  <MessageCircle size={18} color="var(--accent)" aria-hidden="true" />
                  <div>
                    <div style={{ fontSize: '0.7rem', letterSpacing: '0.18em', color: 'var(--muted)', textTransform: 'uppercase' }}>
                      WhatsApp
                    </div>
                    <div>{studioConfig.whatsappDisplay}</div>
                  </div>
                </a>
              ) : null}

              {studioConfig.address ? (
                <div className="contact__channel-link" style={{ cursor: 'default' }}>
                  <MapPin size={18} color="var(--accent)" aria-hidden="true" />
                  <div>
                    <div style={{ fontSize: '0.7rem', letterSpacing: '0.18em', color: 'var(--muted)', textTransform: 'uppercase' }}>
                      Studio Location
                    </div>
                    <div>{studioConfig.address}</div>
                  </div>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="contact__channels">
              <p style={{ fontSize: '0.86rem', color: 'var(--muted)', maxWidth: '40ch' }}>
                Use the project brief form to share your goals, timeline, and creative discipline.
                Direct email and WhatsApp channels appear automatically once configured in studio
                settings.
              </p>
            </div>
          )}
        </div>

        {/* Right Functional Enquiry Form */}
        <div className="contact__card glow-border">
          <form ref={formRef} className="mx-form" onSubmit={handleSubmit} noValidate>
            <div className="mx-form__row">
              <div className="mx-field">
                <label htmlFor="contact-name">Name *</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your full name"
                  className="mx-input"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="mx-field">
                <label htmlFor="contact-email">Email *</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@domain.com"
                  className="mx-input"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="mx-form__row">
              <div className="mx-field">
                <label htmlFor="contact-service">Service Required *</label>
                <select
                  id="contact-service"
                  name="service"
                  className="mx-select"
                  value={activeService}
                  onChange={handleChange}
                >
                  {SERVICES_DATA.map((service) => (
                    <option key={service.id} value={service.title}>
                      {service.number} — {service.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mx-field">
                <label htmlFor="contact-budget">Budget Range (Optional)</label>
                <select
                  id="contact-budget"
                  name="budget"
                  className="mx-select"
                  value={formData.budget}
                  onChange={handleChange}
                >
                  <option value="">Select range (optional)</option>
                  {BUDGET_RANGES.map((range) => (
                    <option key={range} value={range}>
                      {range}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mx-field">
              <label htmlFor="contact-description">Project Description *</label>
              <textarea
                id="contact-description"
                name="description"
                required
                placeholder="Tell us about your story, medium, goals, and ideal timeline..."
                className="mx-textarea"
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            {status.message ? (
              <div
                role="status"
                aria-live="polite"
                className={`mx-form__status ${
                  status.type === 'success'
                    ? 'mx-form__status--success'
                    : 'mx-form__status--error'
                }`}
              >
                <span style={{ display: 'inline-flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  {status.type === 'success' ? (
                    <CheckCircle2 size={16} color="var(--accent)" style={{ flexShrink: 0, marginTop: 3 }} aria-hidden="true" />
                  ) : null}
                  <span>{status.message}</span>
                </span>
                {status.whatsappBriefUrl || status.mailtoBriefUrl ? (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginTop: '0.85rem' }}>
                    {status.whatsappBriefUrl ? (
                      <a
                        href={status.whatsappBriefUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mx-btn mx-btn--accent-outline"
                        style={{ padding: '0.55rem 1.05rem', fontSize: '0.78rem' }}
                      >
                        <MessageCircle size={14} aria-hidden="true" />
                        <span>Send Brief on WhatsApp</span>
                      </a>
                    ) : null}
                    {status.mailtoBriefUrl ? (
                      <a
                        href={status.mailtoBriefUrl}
                        className="mx-btn mx-btn--ghost"
                        style={{ padding: '0.55rem 1.05rem', fontSize: '0.78rem' }}
                      >
                        <Mail size={14} aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            ) : null}

            <div>
              <button
                type="submit"
                className="mx-btn mx-btn--primary"
                disabled={submitting}
                style={{ width: '100%' }}
              >
                <span>{submitting ? 'Sending Project Brief...' : 'Start Your Project'}</span>
                <Send size={15} className="btn-arrow" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
