import { experience } from '../../data/experience'
import './Experience.css'

function Experience() {
  return (
    <section className="experience section" id="experience" aria-labelledby="experience-title">
      <div className="experience__container container">
        <div className="experience__heading">
          <p className="section-label">04 / EXPERIENCE</p>

          <h2 className="experience__title" id="experience-title">
            Beyond the
            <br />
            <span>code editor.</span>
          </h2>

          <p className="experience__description">
            Practical experience working with business technology, supporting operations and helping
            turn technical needs into working solutions.
          </p>
        </div>

        <div className="experience__list">
          {experience.map((item) => (
            <article className="experience__item" key={item.id}>
              <div className="experience__meta">
                <span className="experience__period">{item.period}</span>
                <span className="experience__organization">{item.organization}</span>
              </div>

              <div className="experience__content">
                <h3>{item.role}</h3>
                <p>{item.description}</p>

                <ul className="experience__responsibilities">
                  {item.responsibilities.map((responsibility) => (
                    <li key={responsibility}>{responsibility}</li>
                  ))}
                </ul>

                {item.technologies && (
                  <ul className="experience__technologies" aria-label="Tools and systems">
                    {item.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
