import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, ExternalLink, X } from 'lucide-react'
import {
  PORTFOLIO_DATA,
  type PortfolioProject,
  type ProjectFilterCategory,
} from '../../data/portfolio'
import './ProjectsSection.css'

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>('All')
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null)

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PORTFOLIO_DATA.projects
    return PORTFOLIO_DATA.projects.filter((project) =>
      project.filterCategories.includes(activeFilter),
    )
  }, [activeFilter])

  useEffect(() => {
    if (!selectedProject) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedProject])

  return (
    <section
      id="projects"
      className="section-shell section-shell--surface"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <div className="projects-header reveal">
          <div>
            <div className="section-eyebrow">
              <span className="section-eyebrow-num">04</span>
              <span className="section-eyebrow-rule" aria-hidden="true" />
              <span>Selected Work</span>
            </div>
            <h2 id="projects-heading" className="section-heading">
              Engineering Projects
            </h2>
          </div>

          <span className="projects-count">
            Showing {filteredProjects.length} of {PORTFOLIO_DATA.projects.length}
          </span>
        </div>

        <div className="project-filters" role="group" aria-label="Filter projects by category">
          {PORTFOLIO_DATA.projectFilters.map((filter) => (
            <button
              key={filter}
              id={`project-filter-${filter.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
              type="button"
              className={`project-filter-btn${activeFilter === filter ? ' is-active' : ''}`}
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-card-top">
                <span className="project-card-index">{project.index}</span>
                {project.status && (
                  <span className="project-card-status">{project.status}</span>
                )}
              </div>

              <h3 className="project-card-title">{project.title}</h3>
              <p className="project-card-cat">{project.categoryLabel}</p>
              <p className="project-card-desc">{project.shortDescription}</p>

              <div className="project-tags">
                {(project.tools.length > 0 ? project.tools : project.components ?? [])
                  .slice(0, 4)
                  .map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
              </div>

              <div className="project-card-footer">
                <button
                  id={`project-view-${project.id}`}
                  type="button"
                  className="project-details-btn"
                  onClick={() => setSelectedProject(project)}
                >
                  <span>View Details</span>
                  <ArrowRight size={13} strokeWidth={1.6} aria-hidden="true" />
                </button>

                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="project-ext-link"
                    aria-label={`Open ${project.title} live website`}
                  >
                    <span>Live</span>
                    <ExternalLink size={11} strokeWidth={1.6} aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="project-modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null)
          }}
        >
          <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <button
              id="project-modal-close"
              type="button"
              className="project-modal-close"
              aria-label="Close project details"
              onClick={() => setSelectedProject(null)}
            >
              <X size={16} strokeWidth={1.6} />
            </button>

            <p className="mono-label">
              {selectedProject.index} · {selectedProject.categoryLabel}
            </p>
            <h3 id="project-modal-title" className="project-modal-title">
              {selectedProject.title}
            </h3>
            <p className="project-modal-desc">{selectedProject.fullDescription}</p>

            {selectedProject.tools.length > 0 && (
              <div className="project-modal-block">
                <p className="project-modal-block-title">Tools &amp; Technologies</p>
                <div className="project-tags" style={{ marginTop: 0 }}>
                  {selectedProject.tools.map((tool) => (
                    <span key={tool} className="project-tag">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {selectedProject.components && selectedProject.components.length > 0 && (
              <div className="project-modal-block">
                <p className="project-modal-block-title">Key Components</p>
                <div className="project-tags" style={{ marginTop: 0 }}>
                  {selectedProject.components.map((comp) => (
                    <span key={comp} className="project-tag">
                      {comp}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {selectedProject.models && selectedProject.models.length > 0 && (
              <div className="project-modal-block">
                <p className="project-modal-block-title">Models &amp; Ensemble Methods</p>
                <div className="project-tags" style={{ marginTop: 0 }}>
                  {selectedProject.models.map((model) => (
                    <span key={model} className="project-tag">
                      {model}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {selectedProject.areas && selectedProject.areas.length > 0 && (
              <div className="project-modal-block">
                <p className="project-modal-block-title">Project Scope &amp; Areas</p>
                <ul className="project-modal-bullets">
                  {selectedProject.areas.map((area) => (
                    <li key={area}>{area}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="project-modal-actions">
              <span className="mono-label">
                {selectedProject.status ?? 'Academic / Engineering Work'}
              </span>
              {selectedProject.url && (
                <a
                  href={selectedProject.url}
                  target="_blank"
                  rel="noreferrer"
                  className="project-modal-visit"
                >
                  <span>Visit Live Website</span>
                  <ExternalLink size={12} strokeWidth={1.7} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
