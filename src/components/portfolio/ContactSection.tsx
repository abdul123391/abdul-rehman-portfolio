import { ArrowUpRight, Briefcase, Code2, FileDown, Globe, Mail, MapPin } from 'lucide-react'
import { getActiveContactLinks, PORTFOLIO_DATA } from '../../data/portfolio'
import './ContactSection.css'

const ICON_MAP = {
  email: Mail,
  linkedin: Briefcase,
  github: Code2,
  portfolio: Globe,
  cv: FileDown,
} as const

export function ContactSection() {
  const { contact, personal } = PORTFOLIO_DATA
  const activeLinks = getActiveContactLinks().filter((item) => Boolean(item.href))

  return (
    <section
      id="contact"
      className="section-shell contact-section"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact-grid reveal">
          <div>
            <div className="section-eyebrow">
              <span className="section-eyebrow-num">09</span>
              <span className="section-eyebrow-rule" aria-hidden="true" />
              <span>Contact</span>
            </div>
            <h2 id="contact-heading" className="contact-heading">
              {contact.heading}{' '}
              <span className="serif-italic">{contact.headingAccent}</span>
            </h2>
            <p className="contact-copy">{contact.supportingText}</p>
            <p className="contact-location">
              <MapPin size={13} strokeWidth={1.6} aria-hidden="true" />
              <span>{personal.location}</span>
            </p>
          </div>

          <div className="contact-panel">
            {activeLinks.map((item) => {
              const Icon = ICON_MAP[item.id as keyof typeof ICON_MAP] ?? Globe
              const actionLabel =
                item.id === 'cv'
                  ? 'Download PDF'
                  : item.id === 'email'
                    ? 'Send Email'
                    : 'Open'
              return (
                <div key={item.id} className="contact-row contact-row--active">
                  <div className="contact-row-label">
                    <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
                    <div className="contact-row-text">
                      <span className="contact-row-title">{item.label}</span>
                      {item.value && (
                        <span className="contact-row-value">{item.value}</span>
                      )}
                    </div>
                  </div>
                  <a
                    id={`contact-link-${item.id}`}
                    href={item.href!}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer' : undefined}
                    className="contact-row-action"
                  >
                    <span>{actionLabel}</span>
                    <ArrowUpRight size={12} strokeWidth={1.7} aria-hidden="true" />
                  </a>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
