import { useRef, useState } from 'react'
import { ArrowUpRight, CheckCircle2, Mail, MapPin, MessageCircle, Send } from 'lucide-react'
import { BUDGET_RANGES, SERVICES_DATA } from '../data/studioData'
import { studioConfig } from '../config/studioConfig'
import { useAuth } from '../context/useAuth'
import { supabase } from '../lib/supabaseClient'

export default function ContactSection({ selectedService, onServiceChange }) {
  const formRef = useRef(null)
  const { user, logActivity } = useAuth()

  const [formData, setFormData] = useState({
    name: null,
    email: null,
    budget: '',
    description: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState({ type: '', message: '', whatsappBriefUrl: '', mailtoBriefUrl: '' })

  const activeService = selectedService || SERVICES_DATA[0].title
  const nameValue = formData.name ?? (user?.user_metadata?.full_name || user?.user_metadata?.name || '')
  const emailValue = formData.email ?? (user?.email || '')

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

    const trimmedName = nameValue.trim()
    const trimmedEmail = emailValue.trim()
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
      `Hello Maab Tech Studio,`,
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
      const endpoint = studioConfig.contactEndpoint || '/api/contact'
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      })

      const result = await response.json().catch(() => ({}))
      if (!response.ok || result?.ok === false) {
        throw new Error(result?.error || 'Could not send email right now.')
      }

      // Also archive in Supabase so it appears in the private Owner Dashboard
      if (supabase) {
        supabase
          .from('contact_messages')
          .insert({
            user_id: user?.id || null,
            name: payload.name,
            email: payload.email,
            service: payload.service,
            budget: payload.budget,
            description: payload.description,
          })
          .then(() => {})
          .catch(() => {})
      }

      if (user) {
        logActivity({
          eventType: 'contact_submit',
          pagePath: '/#contact',
          detail: `Submitted enquiry for ${payload.service}`,
        })
      }

      setStatus({
        type: 'success',
        message: `Thank you, ${trimmedName}. Your project enquiry has been sent directly to Maab Tech Studio's inbox — we will reply shortly.`,
        whatsappBriefUrl,
        mailtoBriefUrl,
      })
      setFormData({
        name: null,
        email: null,
        budget: '',
        description: '',
      })
      onServiceChange?.(SERVICES_DATA[0].title)
    } catch {
      setStatus({
        type: 'error',
        message:
          'We could not deliver automatically right now — click Email or WhatsApp below to send your brief directly.',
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
                  value={nameValue}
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
                  value={emailValue}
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
