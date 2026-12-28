import { useTranslation } from 'react-i18next'
import { useProfile } from '../i18n/useProfile'

function Projects() {
  const { t } = useTranslation()
  const p = useProfile()

  if (!p.projects || p.projects.length === 0) return null

  return (
    <section className="section">
      <h2 className="section-title">{t('projects')}</h2>
      <div className="project-list">
        {p.projects.map((project, i) => (
          <div key={i} className="project-card">
            <div className="project-header">
              <h3>
                <a href={project.url} target="_blank" rel="noopener noreferrer">
                  {project.name}
                </a>
              </h3>
              {project.type && (
                <span className="project-type">{project.type}</span>
              )}
            </div>
            <p>{project.description}</p>
            {project.links && project.links.length > 0 && (
              <div className="project-links">
                {project.links.map((link, j) => (
                  <a
                    key={j}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    {link.label} &rarr;
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
