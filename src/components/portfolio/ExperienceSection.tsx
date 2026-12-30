import { FileText } from 'lucide-react'
import { PORTFOLIO_DATA } from '../../data/portfolio'
import './ExperienceSection.css'

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="section-shell section-shell--surface"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <div className="reveal">
          <div className="section-eyebrow">
            <span className="section-eyebrow-num">06</span>
            <span className="section-eyebrow-rule" aria-hidden="true" />
            <span>Internships &amp; Exposure</span>
          </div>
          <h2 id="experience-heading" className="section-heading">
            Professional Experience
          </h2>
        </div>

        <div className="exp-timeline reveal">
          {PORTFOLIO_DATA.experience.map((item) => (
            <article key={item.id} className="exp-item">
              <div className="exp-meta">
                <span className="exp-period">{item.period ?? 'Dates editable'}</span>
                {item.location && <span className="exp-location">{item.location}</span>}
              </div>

              <div>
                <h3 className="exp-org">{item.organization}</h3>
                <p className="exp-role">{item.role}</p>
                <p className="exp-desc">{item.description}</p>

                {item.certificateUrl ? (
                  <a
                    href={item.certificateUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="exp-cert-link"
                  >
                    <FileText size={13} strokeWidth={1.6} aria-hidden="true" />
                    <span>View Certificate</span>
                  </a>
                ) : (
                  <div className="exp-cert-slot">
                    <FileText size={12} strokeWidth={1.6} aria-hidden="true" />
                    <span>{item.certificateLabel}</span>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
