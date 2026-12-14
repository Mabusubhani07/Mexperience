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
              aria-label="Back to top — Maab Tech Studio"
            >
              <span className="mx-wordmark__emblem" aria-hidden="true">
                M
              </span>
              <span className="mx-wordmark__text">
                <span className="mx-wordmark__primary">MAAB</span>
                <span className="mx-wordmark__sub">Tech Studio</span>
              </span>
            </a>

            <p className="mx-footer__tagline" style={{ color: '#F39A80' }}>
              &ldquo;{studioConfig.tagline}&rdquo;
            </p>
            <p style={{ marginTop: '0.85rem', fontSize: '0.88rem', color: 'rgba(255,255,255,0.64)', maxWidth: '38ch' }}>
              Independent Bengaluru tech &amp; creative studio crafting custom websites, web
              software, 3D motion, content writing, video editing, and short-film scripts.
            </p>
            <div style={{ marginTop: '1.1rem', display: 'grid', gap: '0.35rem', fontSize: '0.84rem', color: 'rgba(255,255,255,0.84)' }}>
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
                  href="/samples"
                  className="mx-footer__link"
                  style={{ color: 'var(--accent)', fontWeight: 600 }}
                  onClick={(e) => {
                    e.preventDefault()
                    onOpenShowcase?.()
                  }}
                >
                  <span>Samples</span>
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
                  href="/samples"
                  className="mx-footer__link"
                  style={{ color: 'var(--accent)', fontWeight: 600 }}
                  onClick={(e) => {
                    e.preventDefault()
                    onOpenShowcase?.()
                  }}
                >
                  <span>Samples</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          style={{
            paddingBlock: '1.1rem',
            borderBottom: '1px solid rgba(245,239,230,0.12)',
            fontSize: '0.75rem',
            color: 'rgba(245,239,230,0.52)',
            lineHeight: 1.6,
          }}
        >
          <details>
            <summary style={{ cursor: 'pointer', color: 'rgba(245,239,230,0.72)', fontWeight: 500 }}>
              Open-license Wikimedia Commons photography attributions ({PHOTO_CREDITS.length})
            </summary>
            <div
              style={{
                marginTop: '0.65rem',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.4rem 1.25rem',
                fontSize: '0.72rem',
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

        <div className="mx-footer__bottom" style={{ color: 'rgba(255,255,255,0.58)' }}>
          <span>© 2026 Maab Tech Studio. All Rights Reserved.</span>
          <span>Bengaluru, India · Custom Web Software &amp; Creative Craft</span>
        </div>

        <div className="mx-footer__giant-sign" aria-hidden="true">
          MAAB TECH STUDIO
        </div>
      </div>
    </footer>
  )
}
