import { PORTFOLIO_DATA } from '../../data/portfolio'
import './CareerDirectionSection.css'

export function CareerDirectionSection() {
  const { careerDirection } = PORTFOLIO_DATA

  return (
    <section
      id="career"
      className="section-shell career-shell"
      aria-labelledby="career-heading"
    >
      <div className="container">
        <div className="career-inner reveal">
          <div>
            <div className="section-eyebrow">
              <span className="section-eyebrow-num">08</span>
              <span className="section-eyebrow-rule" aria-hidden="true" />
              <span>{careerDirection.heading}</span>
            </div>
            <h2 id="career-heading" className="career-headline">
              {careerDirection.mainTitle}{' '}
              <span className="serif-italic">{careerDirection.mainAccent}</span>
            </h2>
            <p className="career-desc">{careerDirection.description}</p>
          </div>

          <div className="career-interests" aria-label="Areas of career interest">
            {careerDirection.interests.map((interest) => (
              <span key={interest} className="career-interest-chip">
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
