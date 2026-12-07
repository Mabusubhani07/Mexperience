import React from 'react'

/**
 * Genuine live-rendered art-directed miniature hero previews for all 12 independent websites.
 * Mirrors the actual visual composition, typography, palette, and motion signature of each site.
 */
export default function LiveMiniPreview({ id, previewImage }) {
  switch (id) {
    case 'ticket-booking':
      return (
        <div className="mxlp mxlp--01">
          <div className="mxlp__nav">
            <span>SONIC LIVE</span>
            <span>CONCERTS · ARENA · PASSES</span>
          </div>
          <div className="mxlp-01__beams" aria-hidden="true">
            <i />
            <i />
          </div>
          <div className="mxlp-01__type">
            <span className="mxlp-01__outline">LIVE</span>
            <span className="mxlp-01__solid">ARENA</span>
          </div>
          <div className="mxlp-01__ticket">
            <small>VIP FLOOR · ROW A</small>
            <strong>AURORA PULSE TOUR</strong>
            <span>OCT 24 · SEAT A04</span>
          </div>
        </div>
      )

    case 'resort-booking':
      return (
        <div className="mxlp mxlp--02">
          <img src={previewImage} alt="" className="mxlp__bg-img" />
          <div className="mxlp-02__curtain mxlp-02__curtain--l" />
          <div className="mxlp-02__curtain mxlp-02__curtain--r" />
          <div className="mxlp__nav mxlp__nav--light">
            <span>AARANYA PALACE</span>
            <span>SUITES · DINING · BOOK</span>
          </div>
          <div className="mxlp-02__center">
            <em>UDAIPUR · LAKEFRONT SANCTUARY</em>
            <strong>Where Water Meets Silk.</strong>
          </div>
        </div>
      )

    case 'portfolio-builder':
      return (
        <div className="mxlp mxlp--03">
          <div className="mxlp__nav mxlp__nav--dark">
            <span>Lumen &amp; Forge.</span>
            <span>Work · Studio · Customizer</span>
          </div>
          <div className="mxlp-03__headline">
            <span>Craft work into</span>
            <em>living stories.</em>
          </div>
          <div className="mxlp-03__fan">
            <div className="mxlp-03__card mxlp-03__card--1">ON AIR</div>
            <div className="mxlp-03__card mxlp-03__card--2">IDEAS IN PUBLIC</div>
            <div className="mxlp-03__card mxlp-03__card--3">ARCHIVE 09</div>
            <div className="mxlp-03__card mxlp-03__card--4">STUDIO TALKS</div>
          </div>
          <div className="mxlp-03__stamp">✦</div>
        </div>
      )

    case 'ecommerce':
      return (
        <div className="mxlp mxlp--04">
          <div className="mxlp__nav mxlp__nav--dark">
            <span>ATELIER KALA</span>
            <span>TRY THE LOOK · OBJECTS · BAG (2)</span>
          </div>
          <div className="mxlp-04__stage">
            <div className="mxlp-04__look mxlp-04__look--blur">
              <img src="/media/india-alleppey-sunset.webp" alt="" />
            </div>
            <div className="mxlp-04__look mxlp-04__look--focus">
              <img src={previewImage} alt="" />
              <span className="mxlp-04__pin" style={{ left: '34%', top: '34%' }}>1</span>
              <span className="mxlp-04__pin" style={{ left: '62%', top: '62%' }}>2</span>
            </div>
            <div className="mxlp-04__rail">
              <small>IN THIS LOOK</small>
              <div>Brass Lamp · $280</div>
              <div>Khadi Throw · $160</div>
              <span className="mxlp-04__pill">Add full look</span>
            </div>
          </div>
        </div>
      )

    case 'real-estate':
      return (
        <div className="mxlp mxlp--05">
          <img src={previewImage} alt="" className="mxlp__bg-img mxlp__bg-img--soft" />
          <div className="mxlp__nav mxlp__nav--dark">
            <span>VERDANT ESTATES</span>
            <span>RESIDENCES · FLOOR PLANS</span>
          </div>
          <div className="mxlp-05__wireframe" aria-hidden="true">
            <div className="mxlp-05__slab" />
            <div className="mxlp-05__slab" />
            <div className="mxlp-05__slab" />
          </div>
          <div className="mxlp-05__copy">
            <span>GLASS &amp; HORIZON</span>
            <strong>Cantilever Residence IV</strong>
          </div>
        </div>
      )

    case 'restaurant':
      return (
        <div className="mxlp mxlp--06">
          <div className="mxlp__nav">
            <span>SAFFRON &amp; ASH</span>
            <span>TASTING · CELLAR · RESERVE</span>
          </div>
          <div className="mxlp-06__big">
            <span>SLOW</span>
            <em>HEAT</em>
          </div>
          <div className="mxlp-06__bottle" aria-hidden="true">
            <span className="mxlp-06__label">SAFFRON</span>
          </div>
          <div className="mxlp-06__plate">
            <img src={previewImage} alt="" />
          </div>
        </div>
      )

    case 'travel':
      return (
        <div className="mxlp mxlp--07">
          <div className="mxlp__nav">
            <span>MERIDIAN</span>
            <span>GLOBE · ROUTES · ITINERARY</span>
          </div>
          <div className="mxlp-07__globe" aria-hidden="true">
            <div className="mxlp-07__ring mxlp-07__ring--1" />
            <div className="mxlp-07__ring mxlp-07__ring--2" />
            <span className="mxlp-07__dot mxlp-07__dot--1" />
            <span className="mxlp-07__dot mxlp-07__dot--2" />
            <span className="mxlp-07__dot mxlp-07__dot--3" />
          </div>
          <div className="mxlp-07__copy">
            <small>ORBIT YOU CAN REACH</small>
            <strong>BLR → KYOTO · ZURICH</strong>
          </div>
        </div>
      )

    case 'education':
      return (
        <div className="mxlp mxlp--08">
          <div className="mxlp__nav">
            <span>NEXUS ACADEMY</span>
            <span>CAMPUS 3D · COURSES · DASHBOARD</span>
          </div>
          <div className="mxlp-08__prism">
            <div className="mxlp-08__face">
              <small>COMPLETION</small>
              <strong>94%</strong>
            </div>
            <div className="mxlp-08__face mxlp-08__face--side">
              <small>MENTORS</small>
              <strong>120+</strong>
            </div>
          </div>
          <div className="mxlp-08__marquee">DESIGN · AI SYSTEMS · ARCHITECTURE</div>
        </div>
      )

    case 'automotive':
      return (
        <div className="mxlp mxlp--09">
          <div className="mxlp__nav">
            <span>VALKYRIE MOTOR</span>
            <span>GT-09 · CONFIGURE · TEST DRIVE</span>
          </div>
          <div className="mxlp-09__lights" aria-hidden="true">
            <span />
            <span />
          </div>
          <div className="mxlp-09__silhouette">
            <strong>GT-09</strong>
            <small>0–100 KM/H · 2.1S · CARBON MONOCOQUE</small>
          </div>
        </div>
      )

    case 'events':
      return (
        <div className="mxlp mxlp--10">
          <div className="mxlp__nav">
            <span>LUMINA GALA</span>
            <span>INVITATION · SCHEDULE · RSVP</span>
          </div>
          <div className="mxlp-10__envelope">
            <div className="mxlp-10__flap" />
            <span className="mxlp-10__seal">L</span>
          </div>
          <div className="mxlp-10__copy">
            <em>BLACK TIE · DECEMBER 18</em>
            <strong>An Evening in Candlelight</strong>
          </div>
        </div>
      )

    case 'jewelry':
      return (
        <div className="mxlp mxlp--11">
          <div className="mxlp__nav">
            <span>ZAVERI ATELIER</span>
            <span>HIGH JEWELRY · BESPOKE</span>
          </div>
          <div className="mxlp-11__gem" aria-hidden="true">
            <div className="mxlp-11__facet" />
            <div className="mxlp-11__glint" />
          </div>
          <div className="mxlp-11__copy">
            <em>18K CHAMPAGNE GOLD</em>
            <strong>Solitaire Lumière</strong>
          </div>
        </div>
      )

    case 'fitness':
    default:
      return (
        <div className="mxlp mxlp--12">
          <div className="mxlp__nav">
            <span>KINETIC LAB</span>
            <span>WORKOUTS · COACHES · JOIN</span>
          </div>
          <div className="mxlp-12__type">
            <span>PUSH</span>
            <em>BEYOND</em>
          </div>
          <div className="mxlp-12__timer">
            <span>HIIT INTERVAL</span>
            <strong>00:45</strong>
          </div>
        </div>
      )
  }
}
