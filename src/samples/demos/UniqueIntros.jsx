import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

/**
 * 1. Aurel-Style 6-Chapter Scroll-Pinned Gold Casting Sequence (for Zaveri Atelier Jewelry)
 *    01 POUR THE GOLD → 02 HEAT TO THE GLOW → 03 POUR IT IN ONE → 04 LET IT HISS → 05 BRING OUT THE LIGHT → 06 MAKE TIME FEEL GOLDEN
 */
const GOLD_CHAPTERS = [
  {
    num: '01',
    kicker: 'SOLID 18K GOLD · CAST WEEKLY',
    title: 'POUR THE GOLD.',
    copy: 'From raw earth to heirloom. Recycled 18K gold grains weighed and melted by hand in small weekly batches.',
    bg: '#F6EDE2',
    ink: '#1C1612',
    glow: 'radial-gradient(circle at 50% 50%, rgba(212,175,55,0.28), transparent 60%)',
  },
  {
    num: '02',
    kicker: '1,064°C GRAPHITE CRUCIBLE',
    title: 'HEAT TO THE GLOW.',
    copy: 'Blue-white torch flame brings raw gold past its melting point until it shimmers liquid amber.',
    bg: '#1A110C',
    ink: '#FAF0E1',
    glow: 'radial-gradient(circle at 50% 52%, rgba(249,115,22,0.52), rgba(217,119,6,0.18) 45%, transparent 72%)',
  },
  {
    num: '03',
    kicker: 'CAST IN ONE STREAM',
    title: 'POUR IT IN ONE.',
    copy: 'A single steady molten ribbon enters the precision steel mould so every ring is born whole, with no seams.',
    bg: '#23170F',
    ink: '#FEF3C7',
    glow: 'linear-gradient(180deg, rgba(251,191,36,0.45), rgba(245,158,11,0.12) 60%, transparent)',
  },
  {
    num: '04',
    kicker: 'QUENCH & TEMPER',
    title: 'LET IT HISS.',
    copy: 'Into cool water while it still glows amber-red. Seconds of rising steam lock molecular strength for a lifetime.',
    bg: '#EDE8E1',
    ink: '#1C1612',
    glow: 'radial-gradient(circle at 50% 62%, rgba(56,189,248,0.22), transparent 62%)',
  },
  {
    num: '05',
    kicker: 'HAND POLISH · SIX GRITS',
    title: 'BRING OUT THE LIGHT.',
    copy: 'Six hand-polishing grits and a soft wheel transform raw matte cast metal into a flawless mirror you can see yourself in.',
    bg: '#F8F4EE',
    ink: '#1C1612',
    glow: 'radial-gradient(circle at 50% 45%, rgba(234,179,8,0.32), transparent 58%)',
  },
  {
    num: '06',
    kicker: 'MADE TO LAST · BIS HUID 18K',
    title: 'MAKE TIME FEEL GOLDEN.',
    copy: 'Every piece ships with its gram weight, karat hallmark stamp, and complimentary lifetime re-polishing.',
    bg: '#F4EDE4',
    ink: '#1C1612',
    glow: 'radial-gradient(circle at 50% 48%, rgba(212,175,55,0.26), transparent 62%)',
    finalSpecs: true,
  },
]

export function AurelGoldScrollIntro({ onFindRing }) {
  const ref = useRef(null)
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = Math.max(1, el.offsetHeight - window.innerHeight)
      const p = Math.max(0, Math.min(1, -rect.top / total))
      setIdx(Math.min(GOLD_CHAPTERS.length - 1, Math.floor(p * GOLD_CHAPTERS.length)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const ch = GOLD_CHAPTERS[idx]

  return (
    <section
      ref={ref}
      style={{
        position: 'relative',
        height: '390vh',
        background: ch.bg,
        color: ch.ink,
        transition: 'background-color 0.65s ease, color 0.5s ease',
      }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          backgroundImage: ch.glow,
        }}
      >
        <div className="mxd-wrap mxd-2col" style={{ alignItems: 'center' }}>
          <div>
            <span className="mxd-kicker" style={{ color: '#B8860B' }}>
              ACT {ch.num} / 06 · {ch.kicker}
            </span>
            <motion.h2
              key={ch.num}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              style={{ fontFamily: 'var(--f-bodoni)', fontSize: 'clamp(2.8rem, 6.4vw, 5.6rem)', lineHeight: 0.94, fontWeight: 500, marginTop: '0.5rem' }}
            >
              {ch.title}
            </motion.h2>
            <p style={{ marginTop: '1rem', maxWidth: '42ch', opacity: 0.8, lineHeight: 1.7 }}>
              {ch.copy}
            </p>

            {ch.finalSpecs ? (
              <div style={{ marginTop: '1.5rem' }}>
                <div className="mxd-3col" style={{ gap: '0.7rem', marginBottom: '1.25rem' }}>
                  {[
                    ['KARAT', '18K Yellow Gold', 'Pure & durable'],
                    ['WEIGHT', '9.2 Grams', 'Substantial feel'],
                    ['FINISH', 'High Polish', 'Lasting brilliance'],
                  ].map(([k, v, sub]) => (
                    <div key={k} className="mxd-card mxd-card--light" style={{ padding: '0.85rem' }}>
                      <small style={{ color: '#B8860B', fontSize: '0.62rem', fontWeight: 800, letterSpacing: '0.14em' }}>{k}</small>
                      <strong style={{ display: 'block', fontSize: '0.96rem', marginTop: '0.2rem' }}>{v}</strong>
                      <small style={{ opacity: 0.65, fontSize: '0.72rem' }}>{sub}</small>
                    </div>
                  ))}
                </div>
                <button type="button" className="mxd-btn" style={{ background: '#1C1612', color: '#FAF0E1' }} onClick={onFindRing}>
                  Find Your Ring →
                </button>
              </div>
            ) : (
              <div style={{ marginTop: '1.75rem', fontSize: '0.72rem', letterSpacing: '0.22em', opacity: 0.65, fontWeight: 700 }}>
                SCROLL TO CAST ↓ ({ch.num} / 06)
              </div>
            )}
          </div>

          {/* Synchronized Center Casting Visual Stage */}
          <div style={{ position: 'relative', display: 'grid', placeItems: 'center' }}>
            <div
              style={{
                position: 'relative',
                width: 'min(100%, 420px)',
                aspectRatio: '4/3.5',
                borderRadius: '28px',
                overflow: 'hidden',
                boxShadow: '0 36px 80px -28px rgba(28,22,18,0.38)',
                border: '1px solid rgba(184,134,11,0.32)',
                background: '#0F0D0C',
              }}
            >
              <img
                src="/media/demos/diamond-solitaire.jpg"
                alt="18K Gold casting and solitaire polish"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter:
                    idx === 0
                      ? 'sepia(0.6) saturate(1.8) brightness(0.95)'
                      : idx === 1
                        ? 'sepia(0.9) hue-rotate(-25deg) saturate(3.2) brightness(1.05)'
                        : idx === 2
                          ? 'sepia(0.8) hue-rotate(-14deg) saturate(2.8) contrast(1.2)'
                          : idx === 3
                            ? 'saturate(0.7) brightness(1.08) contrast(1.12)'
                            : 'saturate(1.12) brightness(1.05)',
                  transform: `scale(${1 + idx * 0.025})`,
                  transition: 'filter 0.7s ease, transform 0.7s ease',
                }}
              />
              {/* Animated Molten Ribbon on Chapter 03 */}
              {idx === 2 && (
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 16,
                    height: '65%',
                    background: 'linear-gradient(180deg, #FEF08A, #F59E0B, #EA580C)',
                    boxShadow: '0 0 28px #F59E0B',
                  }}
                />
              )}
              <div className="mx-noeme__sheen" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/**
 * Shared Lightweight Self-Dismissing Cinematic Curtain Wrapper (1.45s, click to skip)
 */
function IntroOverlay({ bg, color = '#FFFFFF', duration = 1450, children }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const id = window.setTimeout(() => setVisible(false), duration)
    return () => window.clearTimeout(id)
  }, [duration])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          onClick={() => setVisible(false)}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 140,
            background: bg,
            color,
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
            overflow: 'hidden',
          }}
          aria-label="Opening animation"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* 2. Sportswear — Diagonal Sprint-Track Stopwatch Wipe */
export function TrackStopwatchIntro() {
  const [ms, setMs] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => setMs((v) => Math.min(958, v + 39)), 40)
    return () => window.clearInterval(id)
  }, [])
  return (
    <IntroOverlay bg="#0F172A" color="#FFFFFF" duration={1350}>
      <div style={{ textAlign: 'center' }}>
        <small style={{ color: '#60A5FA', letterSpacing: '0.28em', fontWeight: 700 }}>VELOCE TRACK TELEMETRY</small>
        <div style={{ fontFamily: 'var(--f-anton)', fontSize: 'clamp(4rem, 12vw, 9rem)', lineHeight: 0.95, marginTop: '0.35rem' }}>
          0{(ms / 100).toFixed(2)}<span style={{ color: '#2563EB' }}>S</span>
        </div>
        <div style={{ width: 220, height: 4, background: 'rgba(255,255,255,0.16)', margin: '1rem auto 0', borderRadius: 99, overflow: 'hidden' }}>
          <div style={{ width: `${(ms / 958) * 100}%`, height: '100%', background: '#2563EB' }} />
        </div>
      </div>
    </IntroOverlay>
  )
}

/* 3. Perfume — Radial Rose-Water Crystalline Mist Reveal */
export function MistBokehIntro() {
  return (
    <IntroOverlay bg="radial-gradient(circle at 50% 50%, #FFF6F8, #FBCFE8)" color="#6B1839" duration={1400}>
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1.06, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{ textAlign: 'center' }}
      >
        <small style={{ letterSpacing: '0.32em', fontSize: '0.72rem', fontWeight: 700 }}>EAU DE PARFUM · FIRST LIGHT</small>
        <div style={{ fontFamily: 'var(--f-bodoni)', fontSize: 'clamp(3.6rem, 10vw, 7.6rem)', fontStyle: 'italic', marginTop: '0.25rem' }}>
          Noème
        </div>
      </motion.div>
    </IntroOverlay>
  )
}

/* 4. Real Estate — Architectural CAD Blueprint Drafting Crosshairs */
export function CadBlueprintIntro() {
  return (
    <IntroOverlay bg="#13222E" color="#E6F2EC" duration={1350}>
      <svg viewBox="0 0 400 220" style={{ width: 'min(90vw, 480px)' }} fill="none">
        <motion.rect x="40" y="30" width="320" height="160" stroke="#A3E635" strokeWidth="1.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9 }} />
        <motion.line x1="200" y1="10" x2="200" y2="210" stroke="rgba(230,242,236,0.35)" strokeDasharray="4 4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8 }} />
        <text x="200" y="114" textAnchor="middle" fill="#E6F2EC" fontSize="22" fontFamily="Cormorant Garamond, serif" letterSpacing="4">
          VERDANT ESTATES
        </text>
        <text x="200" y="138" textAnchor="middle" fill="#A3E635" fontSize="9" letterSpacing="3">
          ELEVATION 01 · CANTILEVER RESIDENCE
        </text>
      </svg>
    </IntroOverlay>
  )
}

/* 5. Restaurant — Terracotta Clay Hearth Rim Glow */
export function HearthEmberIntro() {
  return (
    <IntroOverlay bg="#2D0E16" color="#FEF3C7" duration={1350}>
      <motion.div
        initial={{ scale: 0.72, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{
          width: 240,
          height: 240,
          borderRadius: '999px',
          border: '6px solid #D97706',
          boxShadow: '0 0 70px rgba(217,119,6,0.45), inset 0 0 40px rgba(217,119,6,0.28)',
          display: 'grid',
          placeItems: 'center',
          textAlign: 'center',
        }}
      >
        <div>
          <small style={{ letterSpacing: '0.24em', color: '#F59E0B', fontSize: '0.68rem' }}>OPEN HEARTH</small>
          <div style={{ fontFamily: 'var(--f-cormorant)', fontSize: '2.1rem', fontStyle: 'italic' }}>Saffron &amp; Ash</div>
        </div>
      </motion.div>
    </IntroOverlay>
  )
}

/* 6. Fitness — Live Crimson ECG Biometric Heartbeat Waveform Split */
export function EcgPulseIntro() {
  return (
    <IntroOverlay bg="#FFFFFF" color="#0F172A" duration={1350}>
      <div style={{ textAlign: 'center', width: 'min(92vw, 480px)' }}>
        <svg viewBox="0 0 360 90" fill="none" style={{ width: '100%' }}>
          <motion.path
            d="M 0 48 L 90 48 L 112 20 L 132 76 L 154 12 L 176 68 L 194 48 L 360 48"
            stroke="#E11D48"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
          />
        </svg>
        <div style={{ fontFamily: 'var(--f-anton)', fontSize: '2.4rem', letterSpacing: '0.06em', marginTop: '0.4rem' }}>
          KINETIC LAB · <span style={{ color: '#E11D48' }}>168 BPM</span>
        </div>
      </div>
    </IntroOverlay>
  )
}

/* 7. Technology — Apple-Style Sapphire Laser Scanline Monolith */
export function LaserMonolithIntro() {
  return (
    <IntroOverlay bg="#050507" color="#F5F5F7" duration={1400}>
      <div style={{ position: 'relative', width: 260, height: 150, borderRadius: 28, border: '1px solid rgba(96,165,250,0.45)', display: 'grid', placeItems: 'center', overflow: 'hidden' }}>
        <motion.div
          initial={{ y: -90 }}
          animate={{ y: 90 }}
          transition={{ duration: 1.05, ease: 'easeInOut' }}
          style={{ position: 'absolute', left: 0, right: 0, height: 4, background: '#60A5FA', boxShadow: '0 0 28px 6px rgba(96,165,250,0.85)' }}
        />
        <div style={{ textAlign: 'center' }}>
          <small style={{ color: '#60A5FA', letterSpacing: '0.24em', fontSize: '0.65rem' }}>GRADE-5 TITANIUM</small>
          <div style={{ fontFamily: 'var(--f-syne)', fontSize: '1.65rem', fontWeight: 800, marginTop: '0.2rem' }}>AURA ONE PRO</div>
        </div>
      </div>
    </IntroOverlay>
  )
}

/* 8. Fashion — Munforge-Inspired Sunlit Sky & Atelier Editorial Reveal */
export function EditorialNotesIntro() {
  return (
    <IntroOverlay bg="linear-gradient(180deg, #CBE5F6 0%, #FBFBF9 100%)" color="#1F1815" duration={1400}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75 }}
        style={{ textAlign: 'center' }}
      >
        <span style={{ display: 'inline-block', padding: '0.4rem 0.9rem', borderRadius: 10, background: '#FEF08A', color: '#1F1815', fontSize: '0.72rem', fontWeight: 700, transform: 'rotate(-3deg)', marginBottom: '0.9rem' }}>
          AUTUMN / WINTER RUNWAY ARCHIVE
        </span>
        <div style={{ fontFamily: 'var(--f-bodoni)', fontSize: 'clamp(3rem, 8vw, 6.2rem)', lineHeight: 0.95 }}>
          Maison Kala
        </div>
      </motion.div>
    </IntroOverlay>
  )
}
