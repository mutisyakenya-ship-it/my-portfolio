import BrandMark from '../ui/BrandMark/BrandMark'
import { socialLinks } from '../../data/socials'
import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="site-footer__container container">
        <div className="site-footer__main">
          <a className="site-footer__brand" href="#home" aria-label="Ambrose Mutisya — Back to top">
            <BrandMark />

            <span className="site-footer__name">Ambrose Mutisya</span>
          </a>

          <p className="site-footer__tagline">
            I BUILD. <span>I SOLVE.</span> I SHIP.
          </p>
        </div>

        <div className="site-footer__bottom">
          <p>© {currentYear} Ambrose Mutisya. All rights reserved.</p>

          <div className="site-footer__socials">
            {socialLinks.map((link) => (
              <a key={link.platform} href={link.url} target="_blank" rel="noreferrer">
                {link.platform}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
