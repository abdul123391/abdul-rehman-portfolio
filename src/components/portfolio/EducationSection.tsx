import { PORTFOLIO_DATA } from '../../data/portfolio'
import './EducationSection.css'

export function EducationSection() {
  const { education } = PORTFOLIO_DATA

  return (
    <section
      id="education"
      className="section-shell section-shell--surface"
      aria-labelledby="education-heading"
    >
      <div className="container">
        <div className="education-layout">
          <div className="reveal">
            <div className="section-eyebrow">
              <span className="section-eyebrow-num">02</span>
              <span className="section-eyebrow-rule" aria-hidden="true" />
              <span>Academic Foundation</span>
            </div>
            <h2 id="education-heading" className="section-heading">
              Education
            </h2>

            <div className="education-card" style={{ marginTop: '2rem' }}>
              <p className="mono-label">Undergraduate Program</p>
              <h3 className="education-degree">{education.degree}</h3>
              <p className="education-dept">{education.department}</p>

              <div className="education-meta-row">
                <div>
                  <p className="mono-label">Current Status</p>
                  <p className="education-meta-val">{education.currentStatus}</p>
                </div>
                <div>
                  <p className="mono-label">Batch</p>
                  <p className="education-meta-val">{education.batch}</p>
                </div>
                {education.institution && (
                  <div>
                    <p className="mono-label">Institution</p>
                    <p className="education-meta-val">{education.institution}</p>
                  </div>
                )}
                {education.expectedGraduation && (
                  <div>
                    <p className="mono-label">Expected Completion</p>
                    <p className="education-meta-val">{education.expectedGraduation}</p>
                  </div>
                )}
                {education.gpa && (
                  <div>
                    <p className="mono-label">CGPA</p>
                    <p className="education-meta-val">{education.gpa}</p>
                  </div>
                )}
              </div>

              {(!education.institution || !education.expectedGraduation || !education.gpa) && (
                <p className="education-note">
                  Institution name, GPA, and graduation date remain editable in{' '}
                  <code>src/data/portfolio.ts</code>.
                </p>
              )}
            </div>
          </div>

          <div className="reveal" style={{ paddingTop: 'clamp(0rem, 4vw, 3.8rem)' }}>
            <div className="education-areas-header">
              <p className="mono-label">Relevant Areas of Study</p>
              <span className="mono-label" style={{ color: 'var(--color-accent-blue)' }}>
                {String(education.areasOfStudy.length).padStart(2, '0')} Modules
              </span>
            </div>

            <div className="education-areas">
              {education.areasOfStudy.map((area, index) => (
                <div key={area} className="education-area">
                  <span className="education-area-num">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
