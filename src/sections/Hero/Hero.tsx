import './Hero.css'

function Hero() {
  return (
    <section className="hero section" aria-labelledby="hero-title">
      <div className="hero__container container">
        <div className="hero__content">
          <p className="hero__eyebrow">Junior Software Engineer</p>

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

        <div className="hero__visual" aria-hidden="true">
          <div className="code-window">
            <div className="code-window__header">
              <div className="code-window__dots">
                <span />
                <span />
                <span />
              </div>

              <span className="code-window__filename">developer.ts</span>

              <span className="code-window__status">ONLINE</span>
            </div>

            <div className="code-window__editor">
              <div className="code-line">
                <span className="code-line__number">01</span>
                <span className="code-keyword">const</span>
                <span className="code-variable"> developer</span>
                <span> = {'{'}</span>
              </div>

              <div className="code-line">
                <span className="code-line__number">02</span>
                <span className="code-indent" />
                <span className="code-property">name</span>
                <span>: </span>
                <span className="code-string">'Ambrose Mutisya'</span>
                <span>,</span>
              </div>

              <div className="code-line">
                <span className="code-line__number">03</span>
                <span className="code-indent" />
                <span className="code-property">role</span>
                <span>: </span>
                <span className="code-string">'Software Engineer'</span>
                <span>,</span>
              </div>

              <div className="code-line">
                <span className="code-line__number">04</span>
                <span className="code-indent" />
                <span className="code-property">focus</span>
                <span>: </span>
                <span className="code-string">'Building solutions'</span>
                <span>,</span>
              </div>

              <div className="code-line">
                <span className="code-line__number">05</span>
                <span>{'}'}</span>
              </div>

              <div className="code-line code-line--spaced">
                <span className="code-line__number">06</span>
                <span className="code-comment">// Turning ideas into working software.</span>
              </div>
            </div>

            <div className="code-window__terminal">
              <div className="terminal__heading">
                <span>TERMINAL</span>
                <span>BUILD STATUS</span>
              </div>

              <p>
                <span className="terminal__prompt">$</span> npm run build
              </p>

              <div className="terminal__result">
                <span className="terminal__indicator" />
                READY TO SHIP
              </div>
            </div>

            <div className="code-window__footer">
              <span>AM / ENGINEERING</span>
              <span>I SHIP IT.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
