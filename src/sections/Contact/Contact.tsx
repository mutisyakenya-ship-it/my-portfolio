import { contactEmail } from '../../data/contact'
import { socialLinks } from '../../data/socials'
import './Contact.css'

function Contact() {
  return (
    <section className="contact section" id="contact" aria-labelledby="contact-title">
      <div className="contact__container container">
        <div className="contact__content">
          <p className="section-label">05 / GET IN TOUCH</p>

          <h2 className="contact__title" id="contact-title">
            Have a problem
            <br />
            worth <span>solving?</span>
          </h2>

          <p className="contact__description">
            I'm open to software engineering opportunities, collaborations and projects where I can
            contribute, learn and build useful solutions.
          </p>

          <a className="contact__email" href={`mailto:${contactEmail}`}>
            {contactEmail}
            <span aria-hidden="true">↗</span>
          </a>

          <a className="contact__button" href={`mailto:${contactEmail}`}>
            Start a conversation
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="contact__footer">
          <span className="contact__footer-label">FIND ME ONLINE</span>

          <div className="contact__socials">
            {socialLinks.map((link) => (
              <a key={link.platform} href={link.url} target="_blank" rel="noreferrer">
                {link.platform}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
