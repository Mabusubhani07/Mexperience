import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, LogIn, LogOut, Menu, ShieldCheck, X } from 'lucide-react'
import { HERO_SCENES, NAV_LINKS } from '../data/studioData'
import { studioConfig } from '../config/studioConfig'
import { useAuth } from '../context/useAuth'

const overlayVariants = {
  hidden: { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
  visible: {
    opacity: 1,
    clipPath: 'inset(0 0 0% 0)',
    transition: { duration: 0.72, ease: [0.19, 1, 0.22, 1] },
  },
  exit: {
    opacity: 0,
    clipPath: 'inset(0 0 100% 0)',
    transition: { duration: 0.52, ease: [0.19, 1, 0.22, 1] },
  },
}

const listVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.065, delayChildren: 0.16 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.58, ease: [0.19, 1, 0.22, 1] },
  },
}

export default function Navbar({ activeSection, onNavigate, onOpenShowcase, onOpenAdmin }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [hoveredPreview, setHoveredPreview] = useState(0)
  const { user, isOwner, openAuthModal, signOut } = useAuth()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const handleLinkClick = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    onNavigate(id)
  }

  return (
    <>
      <header className={`mx-nav ${scrolled ? 'is-scrolled' : ''}`}>
        <a
          href="#home"
          className="mx-wordmark"
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label="Maab Tech Studio Home"
        >
          <span className="mx-wordmark__emblem" aria-hidden="true">
            M
          </span>
          <span className="mx-wordmark__text">
            <span className="mx-wordmark__primary">MAAB</span>
            <span className="mx-wordmark__sub">Tech Studio</span>
          </span>
        </a>

        <nav aria-label="Primary navigation">
          <ul className="mx-nav__links">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={`mx-nav__link ${activeSection === link.id ? 'is-active' : ''}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/samples"
                className="mx-nav__link"
                style={{ color: 'var(--accent)', opacity: 1, fontWeight: 600 }}
                onClick={(e) => {
                  e.preventDefault()
                  onOpenShowcase?.()
                }}
              >
                Samples
              </a>
            </li>
          </ul>
        </nav>

        <div className="mx-nav__actions">
          {isOwner ? (
            <button
              type="button"
              className="mx-nav__menu-btn"
              onClick={onOpenAdmin}
              style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
              aria-label="Open private owner dashboard"
            >
              <ShieldCheck size={15} aria-hidden="true" />
              <span>Owner</span>
            </button>
          ) : null}

          {user ? (
            <button
              type="button"
              className="mx-nav__menu-btn"
              onClick={signOut}
              title={`Signed in as ${user.email}`}
              aria-label="Sign out"
            >
              <LogOut size={14} aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          ) : (
            <button
              type="button"
              className="mx-nav__menu-btn"
              onClick={openAuthModal}
              aria-label="Sign in"
            >
              <LogIn size={14} aria-hidden="true" />
              <span>Sign In</span>
            </button>
          )}

          <a
            href="#contact"
            className="mx-btn mx-btn--accent-outline mx-nav__cta"
            onClick={(e) => handleLinkClick(e, 'contact')}
          >
            <span>Let&apos;s Create Together</span>
            <ArrowUpRight size={15} className="btn-arrow" aria-hidden="true" />
          </a>

          <button
            type="button"
            className="mx-nav__menu-btn"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="cinematic-nav-overlay"
            aria-label="Open full-screen menu"
          >
            <Menu size={15} aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="cinematic-nav-overlay"
            className="mx-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Studio navigation overlay"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="mx-overlay__top">
              <div className="mx-wordmark">
                <span className="mx-wordmark__emblem" aria-hidden="true">
                  M
                </span>
                <span className="mx-wordmark__text">
                  <span className="mx-wordmark__primary">MAAB</span>
                  <span className="mx-wordmark__sub">Tech Studio</span>
                </span>
              </div>

              <button
                type="button"
                className="mx-nav__menu-btn"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation overlay"
              >
                <X size={16} aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            <div className="mx-overlay__grid">
              <motion.ul
                className="mx-overlay__nav"
                variants={listVariants}
                initial="hidden"
                animate="visible"
              >
                {NAV_LINKS.map((link, idx) => (
                  <motion.li key={link.id} className="mx-overlay__item" variants={itemVariants}>
                    <a
                      href={link.href}
                      className="mx-overlay__link"
                      onMouseEnter={() => setHoveredPreview(idx % HERO_SCENES.length)}
                      onFocus={() => setHoveredPreview(idx % HERO_SCENES.length)}
                      onClick={(e) => handleLinkClick(e, link.id)}
                    >
                      <span className="mx-overlay__link-left">
                        <span className="mx-overlay__num">{link.index}</span>
                        <span className="mx-overlay__label">{link.label}</span>
                      </span>
                      <ArrowUpRight size={24} className="mx-muted" aria-hidden="true" />
                    </a>
                  </motion.li>
                ))}
                <motion.li className="mx-overlay__item" variants={itemVariants}>
                  <a
                    href="/samples"
                    className="mx-overlay__link"
                    onClick={(e) => {
                      e.preventDefault()
                      setMenuOpen(false)
                      onOpenShowcase?.()
                    }}
                  >
                    <span className="mx-overlay__link-left">
                      <span className="mx-overlay__num">07</span>
                      <span className="mx-overlay__label" style={{ color: 'var(--accent)' }}>
                        Samples
                      </span>
                    </span>
                    <ArrowUpRight size={24} color="var(--accent)" aria-hidden="true" />
                  </a>
                </motion.li>
              </motion.ul>

              <motion.aside
                className="mx-overlay__aside"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.28, duration: 0.65 } }}
              >
                <span className="mx-eyebrow">Multidisciplinary Studio</span>
                <div className="mx-overlay__preview">
                  <img
                    src={HERO_SCENES[hoveredPreview].src}
                    alt={HERO_SCENES[hoveredPreview].alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--muted)', marginTop: '-0.85rem' }}>
                  Mood Ref: {HERO_SCENES[hoveredPreview].location} · Photo:{' '}
                  {HERO_SCENES[hoveredPreview].credit}
                </div>
                <p className="mx-editorial-italic" style={{ fontSize: '1.35rem', color: 'var(--text)' }}>
                  &ldquo;{studioConfig.tagline}&rdquo;
                </p>
                <p style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>
                  Writing, Books, Editorial, Photography, Video Editing, Short-Film Scripting,
                  Cinematography &amp; Creative Direction.
                </p>
                <div>
                  <a
                    href="#contact"
                    className="mx-btn mx-btn--primary"
                    onClick={(e) => handleLinkClick(e, 'contact')}
                  >
                    <span>Let&apos;s Create Together</span>
                    <ArrowUpRight size={16} className="btn-arrow" aria-hidden="true" />
                  </a>
                </div>
              </motion.aside>
            </div>

            <div className="mx-overlay__footer">
              <span>{studioConfig.address}</span>
              <span>{studioConfig.email} · {studioConfig.whatsappDisplay}</span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
