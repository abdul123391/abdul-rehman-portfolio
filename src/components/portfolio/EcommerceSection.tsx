import { ExternalLink } from 'lucide-react'
import { PORTFOLIO_DATA } from '../../data/portfolio'
import './EcommerceSection.css'

export function EcommerceSection() {
  const { ecommerce, initiatives } = PORTFOLIO_DATA

  return (
    <section
      id="ecommerce"
      className="section-shell"
      aria-labelledby="ecommerce-heading"
    >
      <div className="container">
        <div className="reveal">
          <div className="section-eyebrow">
            <span className="section-eyebrow-num">07</span>
            <span className="section-eyebrow-rule" aria-hidden="true" />
            <span>E-Commerce &amp; Digital Development</span>
          </div>
          <h2 id="ecommerce-heading" className="section-heading">
            Digital Platforms &amp; <span className="serif-italic">Brands</span>
          </h2>
        </div>

        <article className="ecom-feature reveal">
          <div>
            <p className="ecom-brand-kicker">Featured Brand</p>
            <h3 className="ecom-brand-name">{ecommerce.brandName}</h3>
            <p className="ecom-role">{ecommerce.role}</p>
            <p className="ecom-desc">{ecommerce.description}</p>
            <p className="ecom-style-note">
              <strong>Brand Style:</strong> {ecommerce.brandStyle}
            </p>
            <a
              id="alqalb-live-link"
              href={ecommerce.website}
              target="_blank"
              rel="noreferrer"
              className="ecom-cta"
            >
              <span>Visit alqalbpk.com</span>
              <ExternalLink size={13} strokeWidth={1.7} aria-hidden="true" />
            </a>
          </div>

          <div>
            <p className="ecom-work-title">Scope of Development &amp; Operations</p>
            <ul className="ecom-work-grid">
              {ecommerce.workItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </article>

        <div className="initiatives-head reveal">
          <h3 className="initiatives-title">Selected Digital Initiatives</h3>
          <span className="mono-label">Independent &amp; Concept Ventures</span>
        </div>

        <div className="initiatives-grid reveal">
          {initiatives.map((item) => (
            <article key={item.id} className="initiative-card">
              <p className="initiative-cat">{item.category}</p>
              <h4 className="initiative-name">{item.name}</h4>
              <p className="initiative-desc">{item.description}</p>
              <div className="initiative-tags">
                {item.areas.slice(0, 4).map((area) => (
                  <span key={area} className="project-tag">
                    {area}
                  </span>
                ))}
              </div>
              <div className="initiative-footer">
                <span>{item.status ?? 'Active Exploration'}</span>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="initiative-link"
                  >
                    <span>Visit</span>
                    <ExternalLink size={11} strokeWidth={1.6} aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
