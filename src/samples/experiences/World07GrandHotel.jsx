import { useEffect, useState } from 'react'
import { KeyRound, RotateCcw } from 'lucide-react'
import ExperienceShell from '../components/ExperienceShell'
import StudioBrandMark from '../components/StudioBrandMark'
import WorldFooterSuite from '../components/WorldFooterSuite'
import { getWorldBySlug } from '../samplesData'

const SUITES = [
  {
    key: 'SUITE 101',
    name: 'The Architecture Suite',
    service: 'Premium Website Development',
    image: '/media/india-udaipur-pichola.webp',
    desc: 'Bespoke websites tailored like fine hospitality—effortless navigation, refined typography, and unforgettable first impressions.',
  },
  {
    key: 'SUITE 202',
    name: 'The Salon of Interaction',
    service: 'Interactive Web Experiences',
    image: '/media/india-taj-mist.webp',
    desc: 'Thoughtfully choreographed hover states, transitions, and tactile UI moments that welcome every visitor warmly.',
  },
  {
    key: 'SUITE 303',
    name: 'The Penthouse Observatory',
    service: '3D Web Experiences',
    image: '/media/india-jaisalmer-cinema.webp',
    desc: 'Immersive Three.js spatial environments and interactive 3D showcases engineered for flagship product launches.',
  },
  {
    key: 'SUITE 404',
    name: 'The Grand Theatre Suite',
    service: 'Motion Design & Storytelling',
    image: '/media/india-varanasi-ghat.webp',
    desc: 'Editorial narrative pacing, GSAP ScrollTrigger sequences, and atmospheric lighting that elevate brand prestige.',
  },
]

export default function World07GrandHotel({ onNavigatePath }) {
  const world = getWorldBySlug('grand-hotel')
  const [curtainOpen, setCurtainOpen] = useState(false)
  const [suite, setSuite] = useState(SUITES[0])

  useEffect(() => {
    const t = window.setTimeout(() => setCurtainOpen(true), 450)
    return () => window.clearTimeout(t)
  }, [])

  const replayCurtain = () => {
    setCurtainOpen(false)
    window.setTimeout(() => setCurtainOpen(true), 420)
  }

  return (
    <ExperienceShell experience={world} onNavigatePath={onNavigatePath}>
      <div className="mxs-w07">
        {/* Luxury Lobby Velvet Curtains */}
        <div className={`mxs-exp01__curtains ${curtainOpen ? 'is-open' : ''}`} aria-hidden="true">
          <div className="mxs-exp01__drape mxs-exp01__drape--left" />
          <div className="mxs-exp01__drape mxs-exp01__drape--right" />
        </div>

        <section className="mxs-w07__hero">
          <img
            src="/media/india-udaipur-pichola.webp"
            alt="Twilight palace silhouette"
            className="mxs-w07__hero-bg"
          />
          <div className="mxs-w07__hero-veil" />
          <div className="mxs-container mxs-w07__hero-inner">
            <StudioBrandMark accent={world.accent} subtitle="Grand Hotel · Digital Concierge" />
            <span className="mxs-w07__kicker">WHITE-GLOVE DIGITAL HOSPITALITY · WORLD 07</span>
            <h1 className="mxs-w07__title">
              An Exceptional Digital
              <br />
              <span className="mxs-serif-italic">Experience Awaits.</span>
            </h1>
            <p className="mxs-w07__lead">
              Step into the gilded lobby of <strong>M Experience Studio</strong>. Select a brass
              suite key below to open each dedicated room of our creative digital craft.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem', marginTop: '1.6rem' }}>
              <a href="#world-services" className="mxs-w07__btn">
                <KeyRound size={15} />
                <span>Select Your Suite Key</span>
              </a>
              <button type="button" className="mxs-chrome-pill" onClick={replayCurtain}>
                <RotateCcw size={14} />
                <span>Replay Curtains</span>
              </button>
            </div>
          </div>
        </section>

        {/* Brass Key Rack & Luxury Service Suite View */}
        <section id="world-services" className="mxs-w07__suites">
          <div className="mxs-container mxs-w07__suite-grid">
            <div className="mxs-w07__keys" role="tablist">
              {SUITES.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  role="tab"
                  aria-selected={suite.key === s.key}
                  className={`mxs-w07__key-btn ${suite.key === s.key ? 'is-active' : ''}`}
                  onClick={() => setSuite(s)}
                >
                  <span>{s.key}</span>
                  <strong>{s.name}</strong>
                  <small>{s.service}</small>
                </button>
              ))}
            </div>

            <div className="mxs-w07__suite-view">
              <div className="mxs-w07__suite-img">
                <img src={suite.image} alt={suite.name} />
              </div>
              <div className="mxs-w07__suite-body">
                <span className="mxs-w07__kicker">
                  {suite.key} · {suite.name}
                </span>
                <h2>{suite.service}</h2>
                <p>{suite.desc}</p>
              </div>
            </div>
          </div>
        </section>

        <WorldFooterSuite
          worldTitle="Grand Hotel"
          accent={world.accent}
          approachKicker="CONCIERGE SERVICE PHILOSOPHY"
          approachTitle="Tailored Craft from First Welcome to Launch"
          approachSteps={[
            {
              title: 'Private Consultation',
              desc: 'White-glove discovery aligning brand ambition, narrative voice, and digital goals.',
            },
            {
              title: 'Bespoke Interior Craft',
              desc: 'Custom typography, visual rhythm, and seamless interactions with zero template compromises.',
            },
            {
              title: 'Grand Opening',
              desc: 'Polished deployment across desktop, tablet, and mobile worthy of your finest guests.',
            },
          ]}
          contactHeading="Reserve Your Project with M Experience Studio"
          onNavigatePath={onNavigatePath}
        />
      </div>
    </ExperienceShell>
  )
}
