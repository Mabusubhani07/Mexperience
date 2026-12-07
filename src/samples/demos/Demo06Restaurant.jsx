import { useState } from 'react'
import { CheckCircle2, UtensilsCrossed } from 'lucide-react'
import { DemoBackPill, DemoStudioCredit } from './DemoChrome'

const MENU = {
  'Small Plates': [
    { name: 'Charred Jackfruit Galouti', tag: 'Vegan', price: '₹680', desc: 'Smoked clove crust, saffron warqi paratha, pickled green mango.' },
    { name: 'Heirloom Burrata & Fig Chaat', tag: 'Vegetarian', price: '₹760', desc: 'Tamarind glaze, roasted cumin crisp, pomegranate molasses.' },
  ],
  'Hearth Mains': [
    { name: 'Black Garlic Malabar Roast', tag: 'Signature', price: '₹1,240', desc: 'Tellicherry pepper jus, toasted curry leaf butter, flaky appam.' },
    { name: 'Smoked Kashmiri Morel Pulao', tag: 'Vegetarian · GF', price: '₹1,180', desc: 'Aged basmati, saffron steam, caramelized shallots, walnut raita.' },
  ],
  Desserts: [
    { name: 'Burnt Jaggery & Filter Coffee Tart', tag: 'Signature', price: '₹540', desc: 'Dark cocoa pastry, roasted Chikmagalur espresso ganache.' },
    { name: 'Cardamom Milk Cake', tag: 'Vegetarian', price: '₹490', desc: 'Saffron rabri foam, pistachio crumble, rose petals.' },
  ],
}

export default function Demo06Restaurant({ onNavigatePath }) {
  const [course, setCourse] = useState('Small Plates')
  const [date, setDate] = useState('2026-12-18')
  const [slot, setSlot] = useState('20:00')
  const [guests, setGuests] = useState('2 Guests')
  const [reserved, setReserved] = useState(false)

  return (
    <div className="mxdemo mxdemo-06">
      <DemoBackPill onNavigatePath={onNavigatePath} />

      <nav className="mxdemo-nav">
        <div className="mxdemo-logo">
          <UtensilsCrossed size={17} color="#E0A458" />
          <span>SAFFRON &amp; ASH</span>
        </div>
        <div className="mxdemo-nav__links">
          <a href="#d06-menu">Tasting Menu</a>
          <a href="#d06-book">Reserve a Table</a>
        </div>
      </nav>

      <section className="mxdemo-06__hero">
        <img src="/media/india-diya-light.webp" alt="Warm candlelight fine dining ambiance" />
        <div className="mxdemo-06__veil" />
        <div className="mxs-container mxdemo-06__inner">
          <div className="mxdemo-06__floats" aria-hidden="true">
            <span>Kashmiri Saffron</span>
            <span>Smoked Cardamom</span>
            <span>Tellicherry Pepper</span>
            <span>Wood-Fire Hearth</span>
          </div>
          <h1>
            Fire, Spice,
            <br />
            <em>Quiet Craft.</em>
          </h1>
          <p>
            Contemporary wood-fired Indian gastronomy celebrating seasonal ingredients, slow smoke,
            and intimate evening hospitality.
          </p>
          <a href="#d06-book" className="mxdemo-btn" style={{ background: '#E0A458', color: '#18120F' }}>
            Reserve Your Table
          </a>
        </div>
      </section>

      <section id="d06-menu" className="mxdemo-sec">
        <div className="mxs-container">
          <div className="mxdemo-head-row">
            <div>
              <span className="mxdemo-kicker" style={{ color: '#E0A458' }}>SEASONAL HEARTH MENU</span>
              <h2>Tasting Selection</h2>
            </div>
            <div className="mxdemo-pills">
              {Object.keys(MENU).map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`mxdemo-pill ${course === c ? 'is-active' : ''}`}
                  onClick={() => setCourse(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="mxdemo-2col">
            {MENU[course].map((dish) => (
              <article key={dish.name} className="mxdemo-panel">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span style={{ color: '#E0A458', fontSize: '0.72rem', letterSpacing: '0.16em' }}>
                    {dish.tag}
                  </span>
                  <strong>{dish.price}</strong>
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.7rem', marginTop: '0.4rem' }}>
                  {dish.name}
                </h3>
                <p style={{ opacity: 0.78, marginTop: '0.45rem' }}>{dish.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="d06-book" className="mxdemo-sec mxdemo-sec--alt">
        <div className="mxs-container mxdemo-2col">
          <div>
            <span className="mxdemo-kicker" style={{ color: '#E0A458' }}>EVENING SEATING</span>
            <h2>Book Your Table</h2>
            <p style={{ opacity: 0.78, marginTop: '0.7rem', maxWidth: '42ch' }}>
              Open Tuesday through Sunday, 18:30 to 23:30. Choose your preferred evening seating slot
              for the Main Dining Room or Chef&apos;s Hearth Counter.
            </p>
          </div>

          <form
            className="mxdemo-panel"
            onSubmit={(e) => {
              e.preventDefault()
              setReserved(true)
            }}
          >
            <div className="mxdemo-2col-tight">
              <label className="mxdemo-field">
                <span>Date</span>
                <input
                  type="date"
                  className="mxdemo-input"
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value)
                    setReserved(false)
                  }}
                />
              </label>
              <label className="mxdemo-field">
                <span>Party Size</span>
                <select
                  className="mxdemo-input"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                >
                  {['2 Guests', '4 Guests', '6 Guests', 'Chef Counter (2)'].map((g) => (
                    <option key={g}>{g}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mxdemo-field">
              <span>Preferred Seating Slot</span>
              <div className="mxdemo-pills">
                {['19:00', '20:00', '21:15', '22:00'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`mxdemo-pill ${slot === t ? 'is-active' : ''}`}
                    onClick={() => {
                      setSlot(t)
                      setReserved(false)
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" className="mxdemo-btn" style={{ width: '100%', background: '#E0A458', color: '#18120F', justifyContent: 'center' }}>
              Confirm Demo Table
            </button>

            {reserved ? (
              <div className="mxdemo-toast">
                <CheckCircle2 size={15} />
                <span>Table held for {guests} on {date} at {slot}.</span>
              </div>
            ) : null}
          </form>
        </div>
      </section>

      <DemoStudioCredit brandName="Saffron & Ash" onNavigatePath={onNavigatePath} />
    </div>
  )
}
