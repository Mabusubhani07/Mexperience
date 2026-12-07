import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { ArrowDown, ArrowUpRight, Check, ChevronDown, Globe, Sparkles } from 'lucide-react'
import ShowcaseHud from '../ShowcaseHud'

const CREATOR_DIRECTORY = [
  { name: 'Aanya Verma', handle: 'aanya', role: 'Filmmakers', city: 'Bengaluru', img: '/media/india-jaisalmer-cinema.webp', stat: '48K monthly views' },
  { name: 'Kabir Mehta', handle: 'kabir', role: 'Designers', city: 'Mumbai', img: '/media/india-taj-mist.webp', stat: '32K monthly views' },
  { name: 'Meera Nair', handle: 'meera', role: 'Photographers', city: 'Kochi', img: '/media/india-alleppey-sunset.webp', stat: '61K monthly views' },
  { name: 'Vikram Rao', handle: 'vikram', role: 'Studios', city: 'New Delhi', img: '/media/india-varanasi-ghat.webp', stat: '94K monthly views' },
]

const SUMMIT_FAQ = [
  { q: 'Can I connect my own custom domain?', a: 'Yes — Creator Pro (₹799/mo) and Studio Atelier (₹2,499/mo) support instant SSL custom domains with zero Summit branding.' },
  { q: 'Are UPI, cards, and Indian GST invoices supported?', a: 'Every subscription and client booking checkout supports UPI, RuPay, Visa/Mastercard, and automatic GST tax invoices in INR (₹).' },
  { q: 'Do the WebGL and 3D themes work smoothly on phones?', a: 'Yes — every motion theme automatically scales particle counts and GPU shaders to stay 60fps on iOS and Android browsers.' },
  { q: 'Can I switch themes without losing my layout?', a: 'Switch anytime between Obsidian Noir, Iridescent Prism, and Warm Khadi — all your cards, links, and galleries adapt instantly.' },
]

const SCATTERED_NODES = [
  { id: 'ig', label: 'IG', name: 'Instagram', x: 14, y: 20, color: '#E1306C' },
  { id: 'yt', label: 'YT', name: 'YouTube', x: 24, y: 31, color: '#FF0000' },
  { id: 'gh', label: 'GH', name: 'GitHub', x: 35, y: 17, color: '#94A3B8' },
  { id: 'be', label: 'Bē', name: 'Behance', x: 46, y: 26, color: '#2563EB' },
  { id: 'wa', label: 'WA', name: 'WhatsApp', x: 56, y: 21, color: '#22C55E' },
  { id: 'in', label: 'in', name: 'LinkedIn', x: 67, y: 18, color: '#0A66C2' },
  { id: 'x', label: '𝕏', name: 'X / Twitter', x: 77, y: 30, color: '#E2E8F0' },
  { id: 'sp', label: '♪', name: 'Spotify', x: 86, y: 22, color: '#1DB954' },
  { id: 'fg', label: 'Fi', name: 'Figma', x: 19, y: 39, color: '#A855F7' },
  { id: 'dr', label: 'Dr', name: 'Dribbble', x: 62, y: 36, color: '#EC4899' },
]

const CONSTELLATION_EDGES = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [1, 8],
  [4, 9],
  [9, 6],
]

const FAN_CARDS = [
  { title: 'Editorial', img: '/media/writing-fountain-pen.webp', rot: -16, y: 24 },
  { title: 'Cinema', img: '/media/india-jaisalmer-cinema.webp', rot: -9, y: -6 },
  { title: 'Heritage', img: '/media/india-varanasi-ghat.webp', rot: -3, y: -18 },
  { title: 'Monsoon', img: '/media/india-kolkata-rain.webp', rot: 3, y: -18 },
  { title: 'Twilight', img: '/media/india-udaipur-pichola.webp', rot: 9, y: -6 },
  { title: 'Mist', img: '/media/india-darjeeling-mist.webp', rot: 16, y: 24 },
]

const CORRIDOR_CARDS = [
  { title: 'Varanasi Dawn', tag: 'CINEMATOGRAPHY', img: '/media/india-varanasi-ghat.webp', side: 'left', offset: 0 },
  { title: 'Udaipur Twilight', tag: 'BRAND STUDIO', img: '/media/india-udaipur-pichola.webp', side: 'right', offset: 0.14 },
  { title: 'Jaisalmer Gold', tag: 'DIRECTION', img: '/media/india-jaisalmer-cinema.webp', side: 'left', offset: 0.28 },
  { title: 'Kolkata Monsoon', tag: 'PHOTOGRAPHY', img: '/media/india-kolkata-rain.webp', side: 'right', offset: 0.42 },
  { title: 'Alleppey Drift', tag: 'HOSPITALITY', img: '/media/india-alleppey-sunset.webp', side: 'left', offset: 0.56 },
  { title: 'Darjeeling Mist', tag: 'ARCHITECTURE', img: '/media/india-darjeeling-mist.webp', side: 'right', offset: 0.7 },
  { title: 'Taj Mist Archive', tag: 'EDITORIAL', img: '/media/india-taj-mist.webp', side: 'left', offset: 0.84 },
  { title: 'Mumbai Evening', tag: 'CAMPAIGNS', img: '/media/india-mumbai-evening.webp', side: 'right', offset: 0.94 },
]

const WORLD_BEACONS = [
  { name: 'Bengaluru', region: 'India · HQ Hub', visits: '14,820', share: '34.2%', x: 67.5, y: 54 },
  { name: 'Mumbai', region: 'India · West', visits: '9,410', share: '21.8%', x: 65.2, y: 49.5 },
  { name: 'London', region: 'United Kingdom', visits: '6,190', share: '14.3%', x: 47.5, y: 31 },
  { name: 'New York', region: 'United States', visits: '5,340', share: '12.4%', x: 28, y: 37 },
  { name: 'Dubai', region: 'UAE', visits: '3,120', share: '7.2%', x: 60.5, y: 46 },
  { name: 'Tokyo', region: 'Japan', visits: '2,480', share: '5.7%', x: 83, y: 39 },
  { name: 'Sydney', region: 'Australia', visits: '1,910', share: '4.4%', x: 86, y: 74 },
]

const PLANS = [
  {
    name: 'Starter',
    price: '₹0',
    cadence: 'forever',
    desc: 'Your clean unified identity page with custom domain-ready layout.',
    features: ['Up to 12 curated bento blocks', 'Obsidian & Khadi visual themes', 'Mobile-first responsive page'],
  },
  {
    name: 'Creator Pro',
    price: '₹799',
    cadence: '/ month',
    highlight: true,
    desc: 'Full visual customization, global visitor analytics, and custom handle.',
    features: ['Unlimited bento cards & galleries', 'All 3D motion themes & glass effects', 'Live city-level visitor radar map', 'Custom domain & zero branding'],
  },
  {
    name: 'Studio Atelier',
    price: '₹2,499',
    cadence: '/ month',
    desc: 'Built for creative studios, agencies, and multidisciplinary teams.',
    features: ['Up to 10 team pages under one hub', 'Priority WebGL showcase templates', 'Dedicated enquiry & booking router', 'Bespoke onboarding support'],
  },
]

function AmbientEmberWebGL() {
  const mountRef = useRef(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, container.clientWidth / container.clientHeight, 0.1, 1000)
    camera.position.z = 52

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(container.clientWidth, container.clientHeight)
    container.appendChild(renderer.domElement)

    const count = 680
    const positions = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    const colors = new Float32Array(count * 3)

    const cGold = new THREE.Color('#ffd479')
    const cEmber = new THREE.Color('#ff7a24')
    const cStar = new THREE.Color('#e2e8f0')

    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 140
      positions[i * 3 + 1] = (Math.random() - 0.5) * 90
      positions[i * 3 + 2] = (Math.random() - 0.5) * 80
      speeds[i] = 0.25 + Math.random() * 0.9
      const pick = i % 3 === 0 ? cEmber : i % 3 === 1 ? cGold : cStar
      colors[i * 3] = pick.r
      colors[i * 3 + 1] = pick.g
      colors[i * 3 + 2] = pick.b
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const mat = new THREE.PointsMaterial({
      size: 0.65,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const points = new THREE.Points(geo, mat)
    scene.add(points)

    const onResize = () => {
      if (!container) return
      camera.aspect = container.clientWidth / container.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(container.clientWidth, container.clientHeight)
    }
    window.addEventListener('resize', onResize)

    let rafId = 0
    const startMs = performance.now()
    const animate = (now) => {
      const t = (now - startMs) / 1000
      const attr = geo.attributes.position
      for (let i = 0; i < count; i += 1) {
        let y = attr.getY(i) + speeds[i] * 0.08
        const x = attr.getX(i) + Math.sin(t * 0.9 + i) * 0.015
        if (y > 46) y = -46
        attr.setXY(i, x, y)
      }
      attr.needsUpdate = true
      points.rotation.y = t * 0.025
      renderer.render(scene, camera)
      rafId = requestAnimationFrame(animate)
    }
    rafId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      geo.dispose()
      mat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={mountRef}
      style={{ position: 'fixed', inset: 0, zIndex: 2, pointerEvents: 'none' }}
      aria-hidden="true"
    />
  )
}

function GoldBrandMark({ size = 84 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="mxv-site01-gold" x1="12" y1="8" x2="108" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF7DB" />
          <stop offset="38%" stopColor="#F5C869" />
          <stop offset="72%" stopColor="#C98D32" />
          <stop offset="100%" stopColor="#7C4E12" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="24" r="15" fill="url(#mxv-site01-gold)" />
      <path
        d="M28 96V64C28 46.3269 42.3269 32 60 32C77.6731 32 92 46.3269 92 64C92 81.6731 77.6731 96 60 96H50V76H60C66.6274 76 72 70.6274 72 64C72 57.3726 66.6274 52 60 52C53.3726 52 48 57.3726 48 64V96H28Z"
        fill="url(#mxv-site01-gold)"
      />
    </svg>
  )
}

export default function Site01MountainForge({ onNavigatePath }) {
  const [bentoTheme, setBentoTheme] = useState('dark')
  const [creatorName, setCreatorName] = useState('Aanya Verma · Visual Director')
  const [handle, setHandle] = useState('yourbrand')
  const [claimed, setClaimed] = useState(false)
  const [activeBeacon, setActiveBeacon] = useState(WORLD_BEACONS[0])
  const [corridorTick, setCorridorTick] = useState(0)
  const [introDone, setIntroDone] = useState(false)
  const [dirFilter, setDirFilter] = useState('All')
  const [openFaq, setOpenFaq] = useState(0)

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroDone(true), 1250)
    return () => window.clearTimeout(timer)
  }, [])

  // Smooth continuous 3D corridor glide inside the Showcase section
  useEffect(() => {
    let rafId = 0
    const startMs = performance.now()
    const step = (now) => {
      setCorridorTick(((now - startMs) / 1000) * 0.14)
      rafId = requestAnimationFrame(step)
    }
    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="mxv-root">
      {/* Signature Golden Forge Ignition Intro */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 90,
          background: 'radial-gradient(circle at 50% 48%, rgba(245,185,66,0.22) 0%, #050609 62%)',
          display: 'grid',
          placeItems: 'center',
          textAlign: 'center',
          opacity: introDone ? 0 : 1,
          visibility: introDone ? 'hidden' : 'visible',
          pointerEvents: introDone ? 'none' : 'auto',
          transition: 'opacity 0.75s cubic-bezier(0.19, 1, 0.22, 1), visibility 0.75s',
        }}
      >
        <div>
          <div style={{ display: 'inline-flex', filter: 'drop-shadow(0 0 42px rgba(245,185,66,0.75))', marginBottom: '1rem' }}>
            <GoldBrandMark size={86} />
          </div>
          <div className="mxv-serif-gold" style={{ fontSize: 'clamp(2rem, 4.8vw, 3.6rem)' }}>
            SUMMIT
          </div>
          <div style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '0.78rem', letterSpacing: '0.26em', color: 'rgba(253,230,138,0.75)', marginTop: '0.45rem' }}>
            ONE LIVING HOME FOR YOUR WORK
          </div>
        </div>
      </div>

      <AmbientEmberWebGL />

      <ShowcaseHud
        activeSlug="summit"
        onNavigatePath={onNavigatePath}
        extraRight={
          <button
            type="button"
            className="mxv-pill mxv-pill--gold"
            onClick={() => scrollTo('summit-claim')}
          >
            <Sparkles size={13} aria-hidden="true" />
            <span>Claim Handle</span>
          </button>
        }
      />

      {/* =================================================================== */}
      {/* SECTION 01: STARLIT MOUNTAIN RIDGE & CONSTELLATION HERO             */}
      {/* =================================================================== */}
      <section
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          overflow: 'hidden',
          zIndex: 5,
        }}
      >
        <img
          src="/media/india-kerala-mist.webp"
          alt="Moonlit mountain peaks"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 62%',
            filter: 'brightness(0.42) contrast(1.38) saturate(0.35) hue-rotate(192deg)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(3,5,10,0.92) 0%, rgba(5,9,18,0.58) 52%, #050609 100%)',
          }}
        />

        {/* Constellation Network behind Hero */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.7 }}
        >
          {CONSTELLATION_EDGES.map(([a, b], idx) => (
            <line
              key={idx}
              x1={SCATTERED_NODES[a].x}
              y1={SCATTERED_NODES[a].y}
              x2={SCATTERED_NODES[b].x}
              y2={SCATTERED_NODES[b].y}
              stroke="rgba(245, 200, 105, 0.36)"
              strokeWidth="0.16"
            />
          ))}
        </svg>

        {SCATTERED_NODES.map((node) => (
          <div
            key={node.id}
            title={node.name}
            style={{
              position: 'absolute',
              left: `${node.x}%`,
              top: `${node.y}%`,
              transform: 'translate(-50%, -50%)',
              width: 44,
              height: 44,
              borderRadius: 12,
              background: 'rgba(12, 16, 26, 0.85)',
              border: `1px solid ${node.color}88`,
              boxShadow: `0 0 26px ${node.color}55`,
              display: 'grid',
              placeItems: 'center',
              fontFamily: '"Space Grotesk", sans-serif',
              fontWeight: 700,
              fontSize: '0.86rem',
              color: '#fff',
            }}
          >
            {node.label}
          </div>
        ))}

        {/* Hero Copy & CTA */}
        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '7rem 1.5rem 4rem', maxWidth: 960 }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.4rem 0.95rem',
              borderRadius: 999,
              border: '1px solid rgba(245,200,105,0.35)',
              background: 'rgba(8,10,16,0.72)',
              fontFamily: '"Space Grotesk", sans-serif',
              fontSize: '0.72rem',
              letterSpacing: '0.18em',
              color: '#fde68a',
              marginBottom: '1.4rem',
            }}
          >
            SUMMIT · ONE LIVING HOME FOR YOUR WORK
          </span>
          <h1
            className="mxv-serif-gold"
            style={{ margin: 0, fontSize: 'clamp(2.2rem, 5.4vw, 4.8rem)', lineHeight: 1.08 }}
          >
            IN AN AGE OF SCATTERED LINKS
          </h1>
          <p
            style={{
              margin: '1.25rem auto 2.2rem',
              maxWidth: '58ch',
              color: 'rgba(226, 232, 240, 0.86)',
              fontSize: '1.08rem',
              lineHeight: 1.65,
            }}
          >
            Unite your films, portfolios, social channels, and client bookings into one atmospheric, museum-grade digital flagship.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
            <button type="button" className="mxv-pill mxv-pill--gold" onClick={() => scrollTo('summit-themes')}>
              <span>Try Live Page Builder</span>
              <ArrowUpRight size={14} />
            </button>
            <button type="button" className="mxv-pill" onClick={() => scrollTo('summit-forge')}>
              <span>Explore Platform</span>
              <ArrowDown size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 02: THE GOLDEN FORGE & 3D FANNED WORK SHOWCASE              */}
      {/* =================================================================== */}
      <section
        id="summit-forge"
        style={{
          position: 'relative',
          zIndex: 5,
          padding: '6.5rem 1.75rem',
          background: 'radial-gradient(circle at 50% 35%, rgba(217, 119, 6, 0.2) 0%, #050609 62%)',
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: 1220, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', filter: 'drop-shadow(0 0 38px rgba(245,185,66,0.65))', marginBottom: '1.4rem' }}>
            <GoldBrandMark size={96} />
          </div>
          <h2 className="mxv-serif-gold" style={{ margin: 0, fontSize: 'clamp(1.8rem, 3.8vw, 3.3rem)' }}>
            UNTIL ONE PLACE WAS FORGED
          </h2>
          <p style={{ margin: '1rem auto 3.5rem', maxWidth: '56ch', color: 'rgba(203,213,225,0.8)', lineHeight: 1.65 }}>
            Every discipline, gallery, reel, and story arranged in balanced depth—never buried inside a generic list of buttons.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
              gap: '1.15rem',
              perspective: '1000px',
            }}
          >
            {FAN_CARDS.map((card) => (
              <div
                key={card.title}
                style={{
                  borderRadius: 18,
                  overflow: 'hidden',
                  aspectRatio: '4 / 5',
                  position: 'relative',
                  border: '1px solid rgba(245, 200, 105, 0.34)',
                  boxShadow: '0 24px 60px rgba(0,0,0,0.65)',
                  transform: `translateY(${card.y}px) rotateY(${card.rot}deg)`,
                  transition: 'transform 0.45s cubic-bezier(0.19,1,0.22,1), border-color 0.3s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-12px) rotateY(0deg) scale(1.04)'
                  e.currentTarget.style.borderColor = '#fde68a'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = `translateY(${card.y}px) rotateY(${card.rot}deg)`
                  e.currentTarget.style.borderColor = 'rgba(245, 200, 105, 0.34)'
                }}
              >
                <img src={card.img} alt={card.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, transparent 48%, rgba(5,6,9,0.9) 100%)',
                    display: 'flex',
                    alignItems: 'flex-end',
                    padding: '1rem',
                    fontFamily: '"Space Grotesk", sans-serif',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    letterSpacing: '0.14em',
                    color: '#fde68a',
                  }}
                >
                  {card.title.toUpperCase()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 03: INTERACTIVE LIVE BENTO THEME BUILDER                    */}
      {/* =================================================================== */}
      <section id="summit-themes" style={{ position: 'relative', zIndex: 5, padding: '6rem 1.75rem', background: '#07090f' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.25rem', marginBottom: '2.25rem' }}>
            <div>
              <span style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '0.74rem', letterSpacing: '0.18em', color: '#f5c869' }}>
                INTERACTIVE LIVE PREVIEW
              </span>
              <h2 className="mxv-serif-gold" style={{ margin: '0.35rem 0 0', fontSize: 'clamp(1.75rem, 3.6vw, 3rem)' }}>
                YOUR PAGE. YOUR RULES.
              </h2>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {[
                { id: 'dark', label: 'Obsidian Noir' },
                { id: 'aurora', label: 'Iridescent Prism' },
                { id: 'cream', label: 'Warm Khadi' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`mxv-pill ${bentoTheme === t.id ? 'mxv-pill--gold' : ''}`}
                  onClick={() => setBentoTheme(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              borderRadius: 28,
              padding: '1.75rem',
              border: '1px solid rgba(245, 200, 105, 0.42)',
              boxShadow: '0 36px 100px rgba(0,0,0,0.75)',
              background:
                bentoTheme === 'dark'
                  ? 'linear-gradient(145deg, #12151e 0%, #0a0c11 100%)'
                  : bentoTheme === 'aurora'
                    ? 'linear-gradient(135deg, #e0f2fe 0%, #ede9fe 52%, #fce7f3 100%)'
                    : 'linear-gradient(145deg, #fbf7f0 0%, #f1e6d6 100%)',
              color: bentoTheme === 'dark' ? '#f8fafc' : '#181411',
              transition: 'background 0.6s ease, color 0.4s ease',
            }}
          >
            <div style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.8rem', fontWeight: 600 }}>
                <span>Live Title:</span>
                <input
                  value={creatorName}
                  onChange={(e) => setCreatorName(e.target.value)}
                  style={{
                    padding: '0.45rem 0.85rem',
                    borderRadius: 10,
                    border: '1px solid rgba(128,128,128,0.3)',
                    background: bentoTheme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.8)',
                    color: 'inherit',
                    fontFamily: '"Space Grotesk", sans-serif',
                    minWidth: 240,
                  }}
                />
              </label>
              <span style={{ fontSize: '0.74rem', opacity: 0.72, fontFamily: '"Space Grotesk", sans-serif' }}>
                summit.studio/{handle}
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.1rem' }}>
              <div style={{ borderRadius: 20, overflow: 'hidden', position: 'relative', minHeight: 260 }}>
                <img src="/media/india-udaipur-pichola.webp" alt="Featured portfolio" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, transparent 42%, rgba(5,6,9,0.88) 100%)',
                    padding: '1.2rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    color: '#fff',
                  }}
                >
                  <span style={{ fontSize: '0.68rem', letterSpacing: '0.14em', color: '#f5c869' }}>FEATURED PROFILE</span>
                  <strong style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.35rem' }}>{creatorName}</strong>
                </div>
              </div>

              <div
                style={{
                  borderRadius: 20,
                  padding: '1.35rem',
                  background: bentoTheme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.76)',
                  border: '1px solid rgba(128,128,128,0.18)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <span style={{ fontSize: '0.7rem', letterSpacing: '0.14em', opacity: 0.72 }}>CAPABILITIES</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', fontWeight: 600, fontSize: '0.94rem' }}>
                  <span>● Editorial &amp; Brand Narratives</span>
                  <span>● 3D WebGL &amp; Interactive Sites</span>
                  <span>● Commercial Cinematography</span>
                  <span>● Instant Client Booking (₹)</span>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: '0.9rem' }}>
                <div style={{ borderRadius: 16, overflow: 'hidden' }}>
                  <img src="/media/india-jaisalmer-cinema.webp" alt="Cinema archive" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div
                  style={{
                    borderRadius: 16,
                    padding: '1rem 1.15rem',
                    background: 'linear-gradient(135deg, #f5c663 0%, #c88a2e 100%)',
                    color: '#0b0907',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                  }}
                >
                  <span style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.12em' }}>ACTIVE THEME</span>
                  <strong style={{ fontSize: '1.2rem', fontFamily: '"Space Grotesk", sans-serif' }}>
                    {bentoTheme === 'dark' ? 'Obsidian Noir' : bentoTheme === 'aurora' ? 'Iridescent Prism' : 'Warm Khadi'}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 04: 3D INFINITE DUAL-WALL CORRIDOR                          */}
      {/* =================================================================== */}
      <section
        style={{
          position: 'relative',
          zIndex: 5,
          height: '78vh',
          minHeight: 540,
          overflow: 'hidden',
          background: 'radial-gradient(circle at 50% 50%, rgba(245, 185, 66, 0.3) 0%, rgba(26, 17, 7, 0.85) 36%, #050609 75%)',
          perspective: '980px',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 300,
            height: 300,
            transform: 'translate(-50%, -50%)',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,244,210,0.82) 0%, rgba(245,185,66,0.25) 45%, transparent 72%)',
            filter: 'blur(18px)',
          }}
        />

        {CORRIDOR_CARDS.map((card, idx) => {
          const p = (corridorTick + card.offset) % 1
          const z = -2000 + p * 2600
          const xBase = card.side === 'left' ? -410 : 410
          const rotY = card.side === 'left' ? 52 : -52
          const op = p < 0.14 ? p / 0.14 : p > 0.84 ? (1 - p) / 0.16 : 1

          return (
            <div
              key={`${card.title}-${idx}`}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: 360,
                height: 225,
                marginLeft: -180,
                marginTop: -112,
                borderRadius: 18,
                overflow: 'hidden',
                border: '1px solid rgba(255, 224, 150, 0.45)',
                boxShadow: '0 22px 60px rgba(0,0,0,0.75)',
                opacity: Math.max(0, Math.min(1, op)),
                transform: `translate3d(${xBase}px, 0, ${z}px) rotateY(${rotY}deg)`,
              }}
            >
              <img src={card.img} alt={card.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, transparent 45%, rgba(5,6,9,0.88) 100%)',
                  padding: '0.9rem 1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                }}
              >
                <span style={{ fontSize: '0.66rem', letterSpacing: '0.14em', color: '#f5c869' }}>{card.tag}</span>
                <strong style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.15rem', color: '#fff' }}>{card.title}</strong>
              </div>
            </div>
          )
        })}

        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', paddingBottom: '2.5rem', pointerEvents: 'none' }}>
          <h2 className="mxv-serif-gold" style={{ margin: 0, fontSize: 'clamp(1.5rem, 3.2vw, 2.7rem)', textAlign: 'center' }}>
            FOR EVERY CRAFT &amp; EVERY CALLING
          </h2>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 05: INTERACTIVE GOLDEN WORLD ANALYTICS MAP                  */}
      {/* =================================================================== */}
      <section style={{ position: 'relative', zIndex: 5, padding: '6rem 1.75rem', background: '#050609' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontFamily: '"Space Grotesk", sans-serif', fontSize: '0.74rem', letterSpacing: '0.18em', color: '#f5c869' }}>
              <Globe size={14} />
              <span>CLICK ANY CITY BEACON TO INSPECT LIVE REACH (DEMO DATA)</span>
            </span>
            <h2 className="mxv-serif-gold" style={{ margin: '0.45rem 0 0', fontSize: 'clamp(1.7rem, 3.4vw, 2.9rem)' }}>
              KNOW WHO ANSWERS YOUR CALL
            </h2>
          </div>

          <div
            style={{
              borderRadius: 26,
              background: 'rgba(11, 13, 20, 0.92)',
              border: '1px solid rgba(245, 200, 105, 0.3)',
              padding: '1.5rem',
            }}
          >
            <div style={{ position: 'relative', aspectRatio: '16 / 8', overflow: 'hidden', borderRadius: 18 }}>
              <svg viewBox="0 0 1000 560" style={{ width: '100%', height: '100%' }}>
                <defs>
                  <radialGradient id="mxv-site01-map" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#fde68a" stopOpacity="0.88" />
                    <stop offset="100%" stopColor="#b45309" stopOpacity="0.16" />
                  </radialGradient>
                </defs>
                <path
                  d="M110,130 L260,115 L315,215 L255,270 L180,255 Z M245,290 L330,310 L315,470 L265,490 L235,380 Z M440,120 L565,115 L595,210 L460,225 Z M455,245 L580,255 L560,440 L485,435 Z M610,125 L865,140 L840,295 L695,335 L625,240 Z M780,375 L905,390 L885,475 L790,460 Z"
                  fill="url(#mxv-site01-map)"
                  stroke="rgba(255, 232, 168, 0.45)"
                  strokeWidth="2"
                />
              </svg>

              {WORLD_BEACONS.map((b) => {
                const isAct = activeBeacon.name === b.name
                return (
                  <button
                    key={b.name}
                    type="button"
                    onClick={() => setActiveBeacon(b)}
                    style={{
                      position: 'absolute',
                      left: `${b.x}%`,
                      top: `${b.y}%`,
                      transform: 'translate(-50%, -50%)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 12,
                    }}
                    aria-label={`Inspect ${b.name} visits`}
                  >
                    <span
                      style={{
                        display: 'block',
                        width: isAct ? 16 : 11,
                        height: isAct ? 16 : 11,
                        borderRadius: '50%',
                        background: isAct ? '#fff' : '#f5c869',
                        boxShadow: '0 0 24px 6px rgba(245, 185, 66, 0.9)',
                      }}
                    />
                  </button>
                )
              })}
            </div>

            <div
              style={{
                marginTop: '1.25rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem',
                padding: '1rem 1.25rem',
                borderRadius: 16,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div>
                <span style={{ fontSize: '0.72rem', letterSpacing: '0.14em', color: '#f5c869', fontFamily: '"Space Grotesk", sans-serif' }}>
                  {activeBeacon.region.toUpperCase()}
                </span>
                <h3 style={{ margin: '0.2rem 0 0', fontFamily: '"Playfair Display", serif', fontSize: '1.5rem' }}>
                  {activeBeacon.name}
                </h3>
              </div>
              <div style={{ display: 'flex', gap: '2rem' }}>
                <div>
                  <span style={{ display: 'block', fontSize: '0.7rem', opacity: 0.65 }}>MONTHLY SESSIONS</span>
                  <strong style={{ fontSize: '1.35rem', fontFamily: '"Space Grotesk", sans-serif', color: '#fde68a' }}>
                    {activeBeacon.visits}
                  </strong>
                </div>
                <div>
                  <span style={{ display: 'block', fontSize: '0.7rem', opacity: 0.65 }}>SHARE</span>
                  <strong style={{ fontSize: '1.35rem', fontFamily: '"Space Grotesk", sans-serif' }}>
                    {activeBeacon.share}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 05B: LIVE CREATOR DIRECTORY & INTERACTIVE FAQ               */}
      {/* =================================================================== */}
      <section style={{ position: 'relative', zIndex: 5, padding: '5.5rem 1.75rem', background: '#050609', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
            <div>
              <span style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '0.74rem', letterSpacing: '0.18em', color: '#f5c869' }}>
                FEATURED COMMUNITY · LIVE DIRECTORY
              </span>
              <h2 className="mxv-serif-gold" style={{ margin: '0.35rem 0 0', fontSize: 'clamp(1.7rem, 3.2vw, 2.7rem)' }}>
                BUILT ON SUMMIT
              </h2>
            </div>
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              {['All', 'Filmmakers', 'Designers', 'Photographers', 'Studios'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`mxv-pill ${dirFilter === cat ? 'mxv-pill--gold' : ''}`}
                  onClick={() => setDirFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
            {CREATOR_DIRECTORY.filter((c) => dirFilter === 'All' || c.role === dirFilter).map((c) => (
              <article
                key={c.handle}
                onClick={() => {
                  setCreatorName(`${c.name} · ${c.role.slice(0, -1)}`)
                  setHandle(c.handle)
                  scrollTo('summit-themes')
                }}
                style={{
                  borderRadius: 20,
                  overflow: 'hidden',
                  background: '#0d1018',
                  border: '1px solid rgba(245,200,105,0.22)',
                  cursor: 'pointer',
                }}
              >
                <div style={{ aspectRatio: '16 / 10', overflow: 'hidden' }}>
                  <img src={c.img} alt={c.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '1.1rem 1.25rem' }}>
                  <span style={{ fontSize: '0.68rem', letterSpacing: '0.14em', color: '#f5c869', fontFamily: '"Space Grotesk", sans-serif' }}>
                    {c.city.toUpperCase()} · {c.stat.toUpperCase()}
                  </span>
                  <h3 style={{ margin: '0.25rem 0 0.2rem', fontFamily: '"Playfair Display", serif', fontSize: '1.25rem' }}>
                    {c.name}
                  </h3>
                  <span style={{ fontSize: '0.82rem', color: 'rgba(203,213,225,0.72)' }}>
                    summit.studio/{c.handle} → Preview in Builder
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* Interactive FAQ Accordion */}
          <div style={{ marginTop: '4.5rem', maxWidth: 820, marginInline: 'auto' }}>
            <h3 className="mxv-serif-gold" style={{ textAlign: 'center', fontSize: 'clamp(1.4rem, 2.6vw, 2.1rem)', marginBottom: '1.8rem' }}>
              FREQUENTLY ASKED QUESTIONS
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {SUMMIT_FAQ.map((item, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div
                    key={item.q}
                    style={{
                      borderRadius: 16,
                      background: '#0d1018',
                      border: isOpen ? '1px solid rgba(245,200,105,0.45)' : '1px solid rgba(255,255,255,0.09)',
                      overflow: 'hidden',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      style={{
                        width: '100%',
                        padding: '1.1rem 1.35rem',
                        background: 'none',
                        border: 'none',
                        color: '#f8fafc',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontFamily: '"Space Grotesk", sans-serif',
                        fontWeight: 600,
                        fontSize: '0.96rem',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        size={18}
                        style={{
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.25s ease',
                          color: '#f5c869',
                        }}
                      />
                    </button>
                    {isOpen ? (
                      <div style={{ padding: '0 1.35rem 1.2rem', color: 'rgba(203,213,225,0.8)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                        {item.a}
                      </div>
                    ) : null}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 06: INDIAN RUPEE PRICING & GOLDEN DAWN CLAIM SECTION        */}
      {/* =================================================================== */}
      <section style={{ position: 'relative', zIndex: 5, padding: '5rem 1.75rem', background: '#07090f' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '0.74rem', letterSpacing: '0.18em', color: '#f5c869' }}>
              TRANSPARENT PLANS IN INDIAN RUPEES (₹)
            </span>
            <h2 className="mxv-serif-gold" style={{ margin: '0.4rem 0 0', fontSize: 'clamp(1.8rem, 3.4vw, 2.9rem)' }}>
              CHOOSE YOUR STUDIO TIER
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.4rem' }}>
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                style={{
                  borderRadius: 24,
                  padding: '2rem 1.75rem',
                  background: plan.highlight ? 'linear-gradient(155deg, rgba(245,185,66,0.16) 0%, #10131c 65%)' : '#0d1018',
                  border: plan.highlight ? '1px solid rgba(245, 200, 105, 0.58)' : '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                }}
              >
                <span style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '0.76rem', letterSpacing: '0.14em', color: '#f5c869' }}>
                  {plan.name.toUpperCase()}
                </span>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.4rem' }}>
                  <strong style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: '2.4rem' }}>{plan.price}</strong>
                  <span style={{ opacity: 0.65, fontSize: '0.88rem' }}>{plan.cadence}</span>
                </div>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(203,213,225,0.78)', lineHeight: 1.55 }}>
                  {plan.desc}
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0.5rem 0 auto', display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.86rem' }}>
                  {plan.features.map((f) => (
                    <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Check size={15} color="#f5c869" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={`mxv-pill ${plan.highlight ? 'mxv-pill--gold' : ''}`}
                  style={{ justifyContent: 'center', marginTop: '1rem' }}
                  onClick={() => scrollTo('summit-claim')}
                >
                  <span>Select {plan.name}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GOLDEN SUNRISE MOUNTAIN FINALE + HANDLE CLAIM */}
      <section
        id="summit-claim"
        style={{
          position: 'relative',
          zIndex: 5,
          minHeight: '86vh',
          display: 'grid',
          placeItems: 'center',
          overflow: 'hidden',
          textAlign: 'center',
          padding: '6rem 1.5rem',
        }}
      >
        <img
          src="/media/india-kerala-mist.webp"
          alt="Golden sunrise mountain ridge"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 60%',
            filter: 'brightness(1.04) contrast(1.16) saturate(1.26) sepia(0.18)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(7,9,15,0.88) 0%, rgba(180,92,24,0.22) 48%, rgba(5,6,9,0.92) 100%)',
          }}
        />
        <div className="mxv-godrays" />
        <div className="mxv-anamorphic-flare" style={{ top: '42%' }} />

        <div style={{ position: 'relative', zIndex: 10, maxWidth: 780 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <GoldBrandMark size={68} />
            <h2
              style={{
                margin: 0,
                fontFamily: '"Space Grotesk", sans-serif',
                fontSize: 'clamp(2.1rem, 5vw, 4.2rem)',
                fontWeight: 700,
                background: 'linear-gradient(180deg, #fff9e6 0%, #f5c869 55%, #b57b28 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              summit.studio
            </h2>
          </div>

          <p className="mxv-serif-gold" style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.2rem)', marginTop: '0.9rem' }}>
            CLAIM YOUR PAGE ABOVE THE NOISE
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              setClaimed(true)
            }}
            style={{
              marginTop: '2rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.45rem 0.5rem 0.45rem 1.25rem',
              borderRadius: 999,
              background: 'rgba(10, 12, 18, 0.84)',
              backdropFilter: 'blur(18px)',
              border: '1px solid rgba(245, 200, 105, 0.5)',
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            <span style={{ fontFamily: '"Space Grotesk", sans-serif', color: 'rgba(248,250,252,0.7)', fontSize: '0.95rem' }}>
              summit.studio/
            </span>
            <input
              value={handle}
              onChange={(e) => {
                setClaimed(false)
                setHandle(e.target.value.replace(/[^a-zA-Z0-9._-]/g, ''))
              }}
              aria-label="Choose your page handle"
              style={{
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: '#fff',
                fontFamily: '"Space Grotesk", sans-serif',
                fontWeight: 700,
                fontSize: '0.95rem',
                width: 140,
              }}
            />
            <button type="submit" className="mxv-pill mxv-pill--gold">
              <span>{claimed ? 'Reserved (Demo) ✓' : 'Claim It'}</span>
            </button>
          </form>
        </div>
      </section>

      <footer
        style={{
          position: 'relative',
          zIndex: 5,
          padding: '2rem 1.75rem',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          background: '#050609',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.8rem',
          color: 'rgba(203,213,225,0.68)',
        }}
      >
        <span>SUMMIT PLATFORM · Interactive Website Sample 01 by M Experience Studio</span>
        <button type="button" className="mxv-pill" onClick={() => onNavigatePath('/samples')}>
          <span>Browse All 6 Samples</span>
        </button>
      </footer>
    </div>
  )
}
