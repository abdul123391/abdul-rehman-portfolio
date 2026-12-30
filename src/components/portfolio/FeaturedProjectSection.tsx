import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { PORTFOLIO_DATA } from '../../data/portfolio'
import './FeaturedProjectSection.css'

export function FeaturedProjectSection() {
  const [expanded, setExpanded] = useState(true)
  const fyp = PORTFOLIO_DATA.featuredProject

  return (
    <section
      id="vitaguard"
      className="section-shell fyp-section"
      aria-labelledby="vitaguard-heading"
    >
      <div className="container">
        <div className="fyp-top reveal">
          <div>
            <div className="section-eyebrow">
              <span className="section-eyebrow-num">03</span>
              <span className="section-eyebrow-rule" aria-hidden="true" />
              <span>Featured Final Year Project</span>
            </div>
            <h2 id="vitaguard-heading" className="section-heading">
              {fyp.name}
            </h2>
            <p className="fyp-subtitle">{fyp.title}</p>
          </div>

          <span className="fyp-status">
            <span className="fyp-status-dot" aria-hidden="true" />
            {fyp.status}
          </span>
        </div>

        <div className="fyp-grid reveal">
          <div className="fyp-visual">
            <div className="fyp-visual-bar">
              <span>{fyp.category}</span>
              <span style={{ color: 'var(--color-accent-blue)' }}>ARCH.CONCEPT</span>
            </div>

            {fyp.imageUrl ? (
              <img
                src={fyp.imageUrl}
                alt={`${fyp.name} prototype`}
                className="fyp-uploaded-img"
                loading="lazy"
              />
            ) : (
              <div className="fyp-visual-body">
                <svg
                  className="fyp-diagram"
                  viewBox="0 0 560 280"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label="Conceptual hardware architecture diagram showing MAX30102 optical heart-rate and SpO2 sensor and BMI270 6-axis motion sensor interfaced to ESP32 microcontroller feeding planned fall detection and alert workflow"
                >
                  {/* Sensor nodes left */}
                  <rect
                    x="18"
                    y="38"
                    width="150"
                    height="78"
                    rx="4"
                    fill="#0d0606"
                    stroke="rgba(106,169,245,0.48)"
                    strokeWidth="1.2"
                  />
                  <text x="32" y="64" fill="#6aa9f5" fontFamily="IBM Plex Mono, monospace" fontSize="9" letterSpacing="1.4">
                    OPTICAL SENSOR
                  </text>
                  <text x="32" y="84" fill="#f5efed" fontFamily="Inter, sans-serif" fontSize="15" fontWeight="500">
                    MAX30102
                  </text>
                  <text x="32" y="102" fill="rgba(245,239,237,0.58)" fontFamily="IBM Plex Mono, monospace" fontSize="9">
                    HR / SpO2 Sensing
                  </text>

                  <rect
                    x="18"
                    y="158"
                    width="150"
                    height="78"
                    rx="4"
                    fill="#0d0606"
                    stroke="rgba(106,169,245,0.48)"
                    strokeWidth="1.2"
                  />
                  <text x="32" y="184" fill="#6aa9f5" fontFamily="IBM Plex Mono, monospace" fontSize="9" letterSpacing="1.4">
                    6-AXIS IMU
                  </text>
                  <text x="32" y="204" fill="#f5efed" fontFamily="Inter, sans-serif" fontSize="15" fontWeight="500">
                    BMI270
                  </text>
                  <text x="32" y="222" fill="rgba(245,239,237,0.58)" fontFamily="IBM Plex Mono, monospace" fontSize="9">
                    Motion &amp; Fall Input
                  </text>

                  {/* Bus lines to ESP32 */}
                  <path d="M168 77H214V126H226" stroke="rgba(106,169,245,0.75)" strokeWidth="1.3" />
                  <path d="M168 197H214V148H226" stroke="rgba(106,169,245,0.75)" strokeWidth="1.3" />
                  <text x="176" y="68" fill="rgba(245,239,237,0.45)" fontFamily="IBM Plex Mono, monospace" fontSize="8">
                    I²C
                  </text>
                  <text x="176" y="213" fill="rgba(245,239,237,0.45)" fontFamily="IBM Plex Mono, monospace" fontSize="8">
                    I²C/SPI
                  </text>

                  {/* Central MCU */}
                  <rect
                    x="226"
                    y="80"
                    width="136"
                    height="114"
                    rx="4"
                    fill="#14090a"
                    stroke="#f5efed"
                    strokeWidth="1.3"
                  />
                  <text x="242" y="106" fill="rgba(245,239,237,0.62)" fontFamily="IBM Plex Mono, monospace" fontSize="9" letterSpacing="1.4">
                    CORE MCU
                  </text>
                  <text x="242" y="132" fill="#f5efed" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="500">
                    ESP32
                  </text>
                  <line x1="242" y1="146" x2="346" y2="146" stroke="rgba(245,239,237,0.14)" />
                  <text x="242" y="164" fill="rgba(245,239,237,0.66)" fontFamily="IBM Plex Mono, monospace" fontSize="8.5">
                    Real-Time Sampling
                  </text>
                  <text x="242" y="179" fill="rgba(245,239,237,0.66)" fontFamily="IBM Plex Mono, monospace" fontSize="8.5">
                    Wireless Telemetry
                  </text>

                  {/* Dashed planned pipeline right */}
                  <path
                    d="M362 120H400"
                    stroke="rgba(201,29,34,0.8)"
                    strokeWidth="1.3"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M362 154H382V208H400"
                    stroke="rgba(201,29,34,0.8)"
                    strokeWidth="1.3"
                    strokeDasharray="4 4"
                  />

                  <rect
                    x="400"
                    y="66"
                    width="142"
                    height="92"
                    rx="4"
                    fill="#0e0506"
                    stroke="rgba(201,29,34,0.58)"
                    strokeWidth="1.2"
                    strokeDasharray="4 3"
                  />
                  <text x="414" y="90" fill="#e56a6e" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" letterSpacing="1.2">
                    PLANNED
                  </text>
                  <text x="414" y="110" fill="#f5efed" fontFamily="Inter, sans-serif" fontSize="13.5" fontWeight="400">
                    AI-Assisted
                  </text>
                  <text x="414" y="127" fill="#f5efed" fontFamily="Inter, sans-serif" fontSize="13.5" fontWeight="400">
                    Monitoring
                  </text>
                  <text x="414" y="145" fill="rgba(245,239,237,0.55)" fontFamily="IBM Plex Mono, monospace" fontSize="8">
                    Fall Logic Concept
                  </text>

                  <rect
                    x="400"
                    y="176"
                    width="142"
                    height="62"
                    rx="4"
                    fill="#0e0506"
                    stroke="rgba(201,29,34,0.58)"
                    strokeWidth="1.2"
                    strokeDasharray="4 3"
                  />
                  <text x="414" y="198" fill="#e56a6e" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" letterSpacing="1.2">
                    PLANNED
                  </text>
                  <text x="414" y="218" fill="#f5efed" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="400">
                    Emergency Alert
                  </text>

                  {/* Tiny subtle pulse trace bottom */}
                  <path
                    d="M22 260 H190 L198 250 L206 270 L214 256 L224 260 H360 L368 252 L374 268 L382 260 H540"
                    stroke="rgba(245,239,237,0.12)"
                    strokeWidth="1"
                  />
                </svg>
              </div>
            )}

            <div className="fyp-visual-caption">
              <span>Conceptual engineering illustration — replaceable with prototype photos</span>
              <span>Solid: Hardware Base · Dashed: Planned</span>
            </div>
          </div>

          <div>
            <p className="fyp-description">{fyp.description}</p>

            <div className="fyp-hardware-list">
              {fyp.hardware.map((item) => (
                <div key={item.name} className="fyp-hardware-card">
                  <p className="fyp-hardware-name">{item.name}</p>
                  <p className="fyp-hardware-role">{item.role}</p>
                </div>
              ))}
            </div>

            <p className="fyp-disclaimer">{fyp.disclaimer}</p>

            <button
              id="vitaguard-details-toggle"
              type="button"
              className="fyp-expand-btn"
              aria-expanded={expanded}
              aria-controls="vitaguard-details-panel"
              onClick={() => setExpanded((prev) => !prev)}
            >
              <span>{expanded ? 'Hide Technical Breakdown' : 'View Technical Breakdown'}</span>
              <ChevronDown
                size={14}
                strokeWidth={1.7}
                className={`fyp-chevron${expanded ? ' is-open' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {expanded && (
          <div id="vitaguard-details-panel" className="fyp-details-panel">
            <div>
              <h3 className="fyp-col-title">Current Progress &amp; Design</h3>
              <ul className="fyp-list fyp-list--active">
                {fyp.completedOrActive.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="fyp-col-title">Planned Features</h3>
              <ul className="fyp-list fyp-list--planned">
                {fyp.plannedFeatures.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="fyp-col-title">My Focus Areas</h3>
              <ul className="fyp-list">
                {fyp.focusAreas.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
