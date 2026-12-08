import { projects } from '../../data/projects'
import './Projects.css'

function Projects() {
  return (
    <section className="projects section" id="projects" aria-labelledby="projects-title">
      <div className="projects__container container">
        <div className="projects__heading">
          <p className="section-label">03 / SELECTED WORK</p>

          <h2 className="projects__title" id="projects-title">
            Things I've
            <br />
            <span>been building.</span>
          </h2>

          <p className="projects__description">
            A selection of projects where I explore ideas, solve problems and put my engineering
            skills into practice.
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((project, index) => (
            <article className="projects__card" key={project.id}>
              <div className="projects__card-header">
                <span className="projects__number">{String(index + 1).padStart(2, '0')}</span>

                {project.featured && <span className="projects__featured">FEATURED</span>}
              </div>

              <h3>{project.title}</h3>

              <p className="projects__card-description">{project.description}</p>

              <ul className="projects__technologies" aria-label="Technologies used">
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>

              <div className="projects__links">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer">
                    Live Demo ↗
                  </a>
                )}

                {project.sourceUrl && (
                  <a href={project.sourceUrl} target="_blank" rel="noreferrer">
                    Source Code ↗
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

export default Projects
