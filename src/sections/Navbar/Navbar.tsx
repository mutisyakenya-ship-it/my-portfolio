
import BrandMark from '../../components/ui/BrandMark/BrandMark'
import { navigationLinks } from '../../data/navigation'
import './Navbar.css'

function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <a className="navbar__brand" href="#home" aria-label="Ambrose Mutisya — Home">
          <BrandMark />
          <span className="navbar__name">Ambrose Mutisya</span>
        </a>

        <ul className="navbar__links">
          {navigationLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>

        <a className="navbar__contact" href="#contact">
          Work With Me
        </a>
      </nav>
    </header>
  )
}

export default Navbar
