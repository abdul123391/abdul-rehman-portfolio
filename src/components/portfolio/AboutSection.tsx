import { PORTFOLIO_DATA } from '../../data/portfolio'
import './AboutSection.css'

export function AboutSection() {
  const { about } = PORTFOLIO_DATA

  return (
    <section
      id="about"
      className="section-shell section-shell--grid"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="about-grid">
          <div className="reveal">
            <div className="section-eyebrow">
              <span className="section-eyebrow-num">01</span>
              <span className="section-eyebrow-rule" aria-hidden="true" />
              <span>Profile</span>
            </div>
            <h2 id="about-heading" className="section-heading">
              {about.heading}
            </h2>
            <p className="about-lead">{about.lead}</p>
            <div className="about-paragraphs">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="about-side reveal">
            <div className="about-schematic" aria-hidden="true">
              <div className="about-schematic-header">
                <span>SYS.MAP // DISCIPLINES</span>
                <span style={{ color: 'var(--color-accent-blue)' }}>REV 233</span>
              </div>
              <svg
                className="about-schematic-svg"
                viewBox="0 0 420 220"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Reference technical axes */}
                <path
                  d="M24 190H396M24 30V190"
                  stroke="rgba(245,239,237,0.14)"
                  strokeWidth="1"
                />
                <path
                  d="M24 150H396M24 110H396M24 70H396"
                  stroke="rgba(245,239,237,0.06)"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
                {/* Clean damped engineering waveform */}
                <path
                  d="M24 110 C 60 110, 74 44, 108 44 C 142 44, 154 166, 188 166 C 222 166, 236 68, 270 68 C 304 68, 318 134, 352 134 C 372 134, 382 110, 396 110"
                  stroke="rgba(106,169,245,0.72)"
                  strokeWidth="1.5"
                />
                <path
                  d="M24 110 C 68 110, 96 76, 140 76 C 184 76, 204 146, 250 146 C 296 146, 326 96, 396 96"
                  stroke="rgba(201,29,34,0.68)"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
                {/* Key nodes */}
                <circle cx="108" cy="44" r="4" fill="#070101" stroke="#f5efed" strokeWidth="1.4" />
                <circle cx="188" cy="166" r="4" fill="#070101" stroke="#c91d22" strokeWidth="1.4" />
                <circle cx="270" cy="68" r="4" fill="#070101" stroke="#6aa9f5" strokeWidth="1.4" />
                <circle cx="352" cy="134" r="4" fill="#070101" stroke="#f5efed" strokeWidth="1.4" />
                {/* Technical labels */}
                <text x="86" y="32" fill="rgba(245,239,237,0.68)" fontFamily="IBM Plex Mono, monospace" fontSize="9">
                  POWER
                </text>
                <text x="158" y="183" fill="rgba(245,239,237,0.68)" fontFamily="IBM Plex Mono, monospace" fontSize="9">
                  EMBEDDED
                </text>
                <text x="242" y="56" fill="rgba(106,169,245,0.9)" fontFamily="IBM Plex Mono, monospace" fontSize="9">
                  AI / ML
                </text>
                <text x="326" y="152" fill="rgba(245,239,237,0.68)" fontFamily="IBM Plex Mono, monospace" fontSize="9">
                  DIGITAL
                </text>
              </svg>
            </div>

            <div className="about-facts">
              {about.highlights.map((item) => (
                <div key={item.label} className="about-fact">
                  <p className="mono-label">{item.label}</p>
                  <p className="about-fact-value">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
