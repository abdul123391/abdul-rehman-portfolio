import { PORTFOLIO_DATA } from '../../data/portfolio'
import './SkillsSection.css'

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="section-shell section-shell--grid"
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <div className="skills-header reveal">
          <div>
            <div className="section-eyebrow">
              <span className="section-eyebrow-num">05</span>
              <span className="section-eyebrow-rule" aria-hidden="true" />
              <span>Capabilities</span>
            </div>
            <h2 id="skills-heading" className="section-heading">
              Technical Skills
            </h2>
          </div>

          <div className="skills-legend" aria-label="Skill exposure legend">
            <span className="skills-legend-item">
              <span className="skills-dot skills-dot--hands-on" aria-hidden="true" />
              Hands-On
            </span>
            <span className="skills-legend-item">
              <span className="skills-dot skills-dot--academic" aria-hidden="true" />
              Academic
            </span>
          </div>
        </div>

        <div className="skills-grid reveal">
          {PORTFOLIO_DATA.skillGroups.map((group) => (
            <article key={group.id} className="skill-group">
              <div>
                <div className="skill-group-head">
                  <span className="skill-group-index">{group.index}</span>
                  <span className="skill-group-note">{group.exposureNote}</span>
                </div>
                <h3 className="skill-group-title" style={{ marginTop: '0.65rem' }}>
                  {group.title}
                </h3>
              </div>

              <div className="skill-items">
                {group.items.map((item) => {
                  const isHandsOn = item.level === 'Hands-On'
                  return (
                    <span
                      key={item.name}
                      className={`skill-chip${isHandsOn ? ' skill-chip--hands-on' : ''}`}
                      title={`${item.name} — ${item.level}`}
                    >
                      <span
                        className={`skills-dot ${
                          isHandsOn ? 'skills-dot--hands-on' : 'skills-dot--academic'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item.name}</span>
                    </span>
                  )
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
