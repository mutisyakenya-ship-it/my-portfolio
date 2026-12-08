import './About.css'

function About() {
  return (
    <section className="about section" id="about" aria-labelledby="about-title">
      <div className="about__container container">
        <div className="about__heading">
          <p className="section-label">ABOUT ME</p>

          <h2 className="about__title" id="about-title">
            More than writing code.
            <br />
            <span>I solve problems.</span>
          </h2>
        </div>

        <div className="about__content">
          <div className="about__story">
            <p className="about__intro">
              I'm Ambrose Mutisya, a junior software engineer focused on building practical digital
              solutions that solve real-world problems.
            </p>

            <p>
              My journey in software engineering has taught me to look beyond the code. I enjoy
              understanding how people work, identifying challenges, and turning those challenges
              into useful software.
            </p>

            <p>
              From building web applications and backend APIs to supporting businesses with POS and
              inventory systems, I enjoy working where technology meets everyday needs.
            </p>

            <p>
              I'm continuously learning, improving my engineering practices, and looking forward to
              contributing to a collaborative software development team.
            </p>
          </div>

          <div className="about__details">
            <div className="about__detail">
              <span className="about__detail-label">CURRENT FOCUS</span>
              <h3>Software Engineering</h3>
              <p>Building reliable applications and backend solutions.</p>
            </div>

            <div className="about__detail">
              <span className="about__detail-label">PRACTICAL EXPERIENCE</span>
              <h3>Business Technology</h3>
              <p>POS systems, inventory management and technical support.</p>
            </div>

            <div className="about__detail">
              <span className="about__detail-label">MY APPROACH</span>
              <h3>Learn. Build. Improve.</h3>
              <p>Curiosity, consistency and a focus on delivering useful work.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
