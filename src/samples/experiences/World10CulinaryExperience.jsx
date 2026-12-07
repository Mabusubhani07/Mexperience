import { useState } from 'react'
import { ChefHat, Flame, Utensils } from 'lucide-react'
import ExperienceShell from '../components/ExperienceShell'
import StudioBrandMark from '../components/StudioBrandMark'
import WorldFooterSuite from '../components/WorldFooterSuite'
import { getWorldBySlug } from '../samplesData'

const INGREDIENTS = [
  { id: 'type', name: 'Editorial Typography', role: 'Visual Balance & Voice' },
  { id: 'motion', name: 'GSAP & Motion Spice', role: 'Fluid Choreography' },
  { id: 'webgl', name: 'Three.js 3D Reduction', role: 'Spatial Immersion' },
  { id: 'code', name: 'Clean React Base', role: '60 FPS Performance' },
]

const TASTING_MENU = [
  {
    course: 'COURSE I · AMUSE-BOUCHE',
    dish: 'Interactive Brand Landing Pages',
    notes: 'Immediate visual intrigue, crisp typography, and effortless conversion.',
  },
  {
    course: 'COURSE II · SIGNATURE ENTRÉE',
    dish: 'Full Custom Web Development',
    notes: 'Modular React & TypeScript websites cooked cleanly from scratch—never reheated templates.',
  },
  {
    course: 'COURSE III · CHEF’S SPECIAL',
    dish: '3D & Motion Flagship Experiences',
    notes: 'Three.js sculptures, custom WebGL shaders, and scroll-triggered storytelling.',
  },
  {
    course: 'COURSE IV · FINISHING GLAZE',
    dish: 'Performance & Responsive Polish',
    notes: 'Optimized WebP assets, mobile finesse, and smooth scrolling across every device.',
  },
]

export default function World10CulinaryExperience({ onNavigatePath }) {
  const world = getWorldBySlug('culinary-experience')
  const [clocheOpen, setClocheOpen] = useState(false)
  const [selected, setSelected] = useState(['type', 'motion', 'code'])

  const toggleIngredient = (id) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const readiness = Math.round((selected.length / INGREDIENTS.length) * 100)

  return (
    <ExperienceShell experience={world} onNavigatePath={onNavigatePath} light>
      <div className="mxs-w10">
        <section className="mxs-w10__hero">
          <div className="mxs-container mxs-w10__hero-grid">
            <div>
              <StudioBrandMark accent={world.accent} subtitle="Culinary Digital Kitchen" />
              <span className="mxs-w10__kicker">
                <ChefHat size={14} /> M EXPERIENCE STUDIO · CHEF&apos;S TABLE · WORLD 10
              </span>
              <h1 className="mxs-w10__title">
                A Perfect Recipe For
                <br />
                <span className="mxs-serif-italic">Digital Creativity.</span>
              </h1>
              <p className="mxs-w10__lead">
                Great digital products share the discipline of fine gastronomy: fresh ingredients,
                patient timing, and unforgettable plating. Lift the cloche and blend our core studio
                ingredients below.
              </p>
              <button
                type="button"
                className="mxs-w10__btn"
                onClick={() => setClocheOpen((v) => !v)}
              >
                <Utensils size={15} />
                <span>{clocheOpen ? 'Reset Presentation Cloche' : 'Lift Cloche to Reveal Dish'}</span>
              </button>
            </div>

            {/* Interactive Ingredient Mixer & Plated Dish */}
            <div className="mxs-w10__kitchen">
              <div className={`mxs-w10__cloche ${clocheOpen ? 'is-lifted' : ''}`}>
                <div className="mxs-w10__dome">
                  <span>M EXPERIENCE STUDIO</span>
                </div>
                <div className="mxs-w10__plate">
                  <Flame size={20} color="#A84228" />
                  <strong>
                    {readiness === 100
                      ? 'Signature Flagship Experience Plated!'
                      : `Simmering Digital Experience · ${readiness}%`}
                  </strong>
                  <small>{selected.length} of 4 studio ingredients blended</small>
                </div>
              </div>

              <div className="mxs-w10__ingredients">
                {INGREDIENTS.map((ing) => {
                  const active = selected.includes(ing.id)
                  return (
                    <button
                      key={ing.id}
                      type="button"
                      className={`mxs-w10__ing-btn ${active ? 'is-active' : ''}`}
                      onClick={() => toggleIngredient(ing.id)}
                    >
                      <strong>{ing.name}</strong>
                      <span>{ing.role}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Tasting Menu of M Experience Studio Services */}
        <section id="world-services" className="mxs-w10__menu">
          <div className="mxs-container">
            <span className="mxs-w10__kicker">STUDIO TASTING MENU</span>
            <h2 className="mxs-w10__section-title">Four Courses of Digital Craft</h2>
            <div className="mxs-w10__menu-grid">
              {TASTING_MENU.map((item) => (
                <article key={item.course} className="mxs-w10__course">
                  <span>{item.course}</span>
                  <h3>{item.dish}</h3>
                  <p>{item.notes}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <WorldFooterSuite
          worldTitle="Culinary Experience"
          accent={world.accent}
          light
          approachKicker="IN THE STUDIO KITCHEN"
          approachTitle="How M Experience Studio Prepares Every Commission"
          approachSteps={[
            {
              title: 'Sourcing & Prep',
              desc: 'Gathering authentic brand stories, audience tastes, and honest visual references.',
            },
            {
              title: 'Precision Cooking',
              desc: 'Balancing frontend performance, GSAP motion, and 3D spice without overwhelming the palate.',
            },
            {
              title: 'Signature Plating',
              desc: 'Delivering a crisp, responsive digital experience ready to impress on first bite.',
            },
          ]}
          contactHeading="Book a Table with M Experience Studio"
          onNavigatePath={onNavigatePath}
        />
      </div>
    </ExperienceShell>
  )
}
