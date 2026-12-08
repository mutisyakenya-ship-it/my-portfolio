import { skills } from '../../data/skills'
import './Skills.css'

function Skills() {
  const skillCategories = [...new Set(skills.map((skill) => skill.category))]

  return (
    <section className="skills section" id="skills" aria-labelledby="skills-title">
      <div className="skills__container container">
        <div className="skills__heading">
          <p className="section-label">02 / TECHNICAL SKILLS</p>

          <h2 className="skills__title" id="skills-title">
            Tools I use to
            <br />
            <span>build solutions.</span>
          </h2>

          <p className="skills__description">
            Technologies and tools I work with to build web applications, backend services and
            practical business solutions.
          </p>
        </div>

        <div className="skills__grid">
          {skillCategories.map((category) => (
            <article className="skills__category" key={category}>
              <h3>{category}</h3>

              <ul>
                {skills
                  .filter((skill) => skill.category === category)
                  .map((skill) => (
                    <li key={skill.name}>{skill.name}</li>
                  ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
