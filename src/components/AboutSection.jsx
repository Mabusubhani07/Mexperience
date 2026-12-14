export default function AboutSection() {
  return (
    <section id="about" className="about-editorial" aria-labelledby="about-heading">
      <div className="mx-container about-editorial__grid">
        {/* Left Darkroom Editorial Narrative */}
        <div>
          <span className="mx-eyebrow">About — Maab Tech Studio</span>

          <h2 id="about-heading" className="about-editorial__heading">
            Built From Scratch.
            <br />
            <em>Never From A Template.</em>
          </h2>

          <p className="about-editorial__lead">
            Maab Tech Studio is an independent Bengaluru tech and creative studio focused on
            custom websites, modern web software, and tactile interactive motion — paired with
            human content writing, video editing, and short-film scriptwriting under one roof.
          </p>

          <div className="about-editorial__pillars" aria-label="Core studio focus">
            <div className="about-editorial__pillar">
              <div className="about-editorial__pillar-num">01 / TECH</div>
              <div className="about-editorial__pillar-title">Web &amp; Software</div>
              <div className="about-editorial__pillar-sub">
                Fast, custom-coded sites, SaaS products &amp; storefronts.
              </div>
            </div>

            <div className="about-editorial__pillar">
              <div className="about-editorial__pillar-num">02 / MOTION</div>
              <div className="about-editorial__pillar-title">3D &amp; Interactive</div>
              <div className="about-editorial__pillar-sub">
                Three.js worlds, scroll choreography &amp; 60 FPS craft.
              </div>
            </div>

            <div className="about-editorial__pillar">
              <div className="about-editorial__pillar-num">03 / STORY</div>
              <div className="about-editorial__pillar-title">Words &amp; Film</div>
              <div className="about-editorial__pillar-sub">
                Copywriting, scripts, books, editing &amp; direction.
              </div>
            </div>
          </div>
        </div>

        {/* Right Tactile Warm-Ivory Manifesto Sheet with Solid Terracotta Margin */}
        <aside className="about-sheet" aria-label="Studio Manifesto">
          <div className="about-sheet__body">
            <div className="about-sheet__kicker">
              <span>Studio Manifesto</span>
              <span>No. 01</span>
            </div>

            <blockquote className="about-sheet__quote">
              &ldquo;Great software should feel like it was designed by a human who cared about
              every pixel, every millisecond, and every word.&rdquo;
            </blockquote>

            <div className="about-sheet__facts">
              <div>
                <span className="about-sheet__fact-label">Based In</span>
                <span className="about-sheet__fact-val">Bengaluru, India</span>
              </div>
              <div>
                <span className="about-sheet__fact-label">Approach</span>
                <span className="about-sheet__fact-val">Direct Founder-Led Craft</span>
              </div>
              <div>
                <span className="about-sheet__fact-label">Disciplines</span>
                <span className="about-sheet__fact-val">08 Tech &amp; Creative Fields</span>
              </div>
              <div>
                <span className="about-sheet__fact-label">Standard</span>
                <span className="about-sheet__fact-val">100% Custom Engineered</span>
              </div>
            </div>
          </div>

          <div className="about-sheet__margin" aria-hidden="true">
            <span>MAAB TECH STUDIO</span>
          </div>
        </aside>
      </div>
    </section>
  )
}
