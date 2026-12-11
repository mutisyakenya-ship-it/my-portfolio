import './Hero.css'

function Hero() {
  return (
    <section className="hero section" aria-labelledby="hero-title">
      <div className="hero__container container">
        <div className="hero__content">
          <p className="hero__eyebrow">Software Engineer</p>

          <h1 className="hero__title" id="hero-title">
            I BUILD.
            <br />
            I SOLVE.
            <br />
            <span>I SHIP.</span>
          </h1>

          <p className="hero__description">
            I build practical digital solutions, from responsive web applications to backend APIs
            and business systems.
          </p>

          <div className="hero__actions">
            <a className="hero__button hero__button--primary" href="#projects">
              Explore My Work
            </a>

            <a className="hero__button hero__button--secondary" href="#contact">
              Get In Touch
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__portrait-frame">
            <img
              className="hero__portrait"
              src={`${import.meta.env.BASE_URL}hero-portrait.webp`}
              alt="Portrait of Ambrose Mutisya wearing a cream jacket."
              width="1000"
              height="962"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
