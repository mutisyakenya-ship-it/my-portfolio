import { useEffect, useState } from 'react'
import BrandMark from '../../components/ui/BrandMark/BrandMark'
import { navigationLinks } from '../../data/navigation'
import './Navbar.css'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)
 useEffect(() => {
  if (!isMenuOpen) return

  const handleEscape = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      closeMenu()
    }
  }

  document.addEventListener('keydown', handleEscape)

  return () => {
    document.removeEventListener('keydown', handleEscape)
  }
}, [isMenuOpen])


  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <a className="navbar__brand" href="#home" aria-label="Ambrose Mutisya — Home">
          <BrandMark />
          <span className="navbar__name">Ambrose Mutisya</span>
        </a>

        <ul
          className={`navbar__links${isMenuOpen ? ' navbar__links--open' : ''}`}
          id="primary-navigation"
        >
          {navigationLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a className="navbar__contact" href="#contact">
          Work With Me
        </a>

        <button
          className="navbar__menu-toggle"
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
    </header>
  )
}

export default Navbar
