import { ArrowUpRight } from 'lucide-react'
import { studioConfig } from '../config/studioConfig'
import { PHOTO_CREDITS } from '../data/studioData'

const FOOTER_NAV = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export default function Footer({ onNavigate, onOpenShowcase }) {
  return (
    <footer className="mx-footer" role="contentinfo">
      <div className="mx-container">
        <div className="mx-footer__top">
          <div>
            <a
              href="#home"
              className="mx-wordmark"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('home')
              }}
              aria-label="Back to top — Mexperience Studio"
            >
              <span className="mx-wordmark__emblem" aria-hidden="true">
                M
              </span>
              <span className="mx-wordmark__text">
                <span className="mx-wordmark__primary">Mexperience</span>
                <span className="mx-wordmark__sub">Studio</span>
              </span>
            </a>

            <p className="mx-footer__tagline">&ldquo;{studioConfig.tagline}&rdquo;</p>
            <p style={{ marginTop: '0.85rem', fontSize: '0.88rem', color: 'var(--muted)', maxWidth: '38ch' }}>
              Multidisciplinary creative freelancing &amp; multimedia production across writing,
              books, photography, cinematography, editing, and visual direction.
            </p>
            <div style={{ marginTop: '1.1rem', display: 'grid', gap: '0.35rem', fontSize: '0.84rem', color: 'var(--text)' }}>
              <span>{studioConfig.address}</span>
              <a href={`mailto:${studioConfig.email}`} className="mx-footer__link">
                {studioConfig.email}
              </a>
              <a
                href={studioConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mx-footer__link"
              >
                WhatsApp: {studioConfig.whatsappDisplay}
              </a>
            </div>
          </div>

          <div>
            <div className="mx-footer__col-title">Navigation</div>
            <ul className="mx-footer__list">
              {FOOTER_NAV.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="mx-footer__link"
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate(item.id)
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/showcase"
                  className="mx-footer__link"
                  style={{ color: 'var(--accent)', fontWeight: 600 }}
                  onClick={(e) => {
                    e.preventDefault()
                    onOpenShowcase?.()
                  }}
                >
                  <span>VFX Showcase (6 Sites)</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="mx-footer__col-title">Connect</div>
            <ul className="mx-footer__list">
              {studioConfig.socials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mx-footer__link"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/showcase"
                  className="mx-footer__link"
                  style={{ color: 'var(--accent)', fontWeight: 600 }}
                  onClick={(e) => {
                    e.preventDefault()
                    onOpenShowcase?.()
                  }}
                >
                  <span>VFX Showcase (6 Sites)</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          style={{
            paddingBlock: '1.5rem',
            borderBottom: '1px solid var(--border)',
            fontSize: '0.78rem',
            color: 'var(--muted)',
            lineHeight: 1.65,
          }}
        >
          <strong style={{ color: 'var(--accent)', fontWeight: 500 }}>
            Visual Honesty &amp; Photography Attribution:
          </strong>{' '}
          All photographs featured across this website are authentic Indian atmospheric references
          sourced under open Creative Commons licenses via Wikimedia Commons—they were{' '}
          <em>not</em> photographed by Mexperience Studio, and no sample writings or fictional
          commissions are presented as past work. Original commissioned portfolio works will be
          published as projects release.
          <details style={{ marginTop: '0.6rem' }}>
            <summary style={{ cursor: 'pointer', color: 'var(--text)', fontWeight: 500 }}>
              View all Wikimedia Commons photographer credits ({PHOTO_CREDITS.length} Indian locations)
            </summary>
            <div
              style={{
                marginTop: '0.65rem',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.4rem 1.25rem',
                fontSize: '0.74rem',
              }}
            >
              {PHOTO_CREDITS.map((credit) => (
                <span key={`${credit.place}-${credit.author}`}>
                  {credit.place} — {credit.author} ({credit.license})
                </span>
              ))}
            </div>
          </details>
        </div>

        <div className="mx-footer__bottom">
          <span>© 2026 Mexperience Studio. All Rights Reserved.</span>
          <span>We create. We write. We capture. We bring imagination to life.</span>
        </div>
      </div>
    </footer>
  )
}
