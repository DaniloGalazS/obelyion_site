import { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const scrollTo = (id) => {
    setMenuOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, menuOpen ? 300 : 0);
  };

  return (
    <header className={`navbar${scrolled ? ' scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}>
      <div className="navbar__inner">
        <button className="navbar__logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Obelyon
        </button>

        <nav className="navbar__links" aria-label="Main navigation">
          <button onClick={() => scrollTo('services')}>Services</button>
          <button onClick={() => scrollTo('about')}>About</button>
          <button onClick={() => scrollTo('contact')}>Contact</button>
        </nav>

        <button
          className="navbar__cta"
          onClick={() => scrollTo('contact')}
          aria-label="Let's Talk"
        >
          Let's Talk
        </button>

        <button
          className={`navbar__hamburger${menuOpen ? ' is-open' : ''}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Full-screen mobile overlay */}
      <div className={`navbar__overlay${menuOpen ? ' is-open' : ''}`} aria-hidden={!menuOpen}>
        <nav className="navbar__overlay-links">
          <button onClick={() => scrollTo('services')} tabIndex={menuOpen ? 0 : -1}>Services</button>
          <button onClick={() => scrollTo('about')} tabIndex={menuOpen ? 0 : -1}>About</button>
          <button onClick={() => scrollTo('contact')} tabIndex={menuOpen ? 0 : -1}>Contact</button>
          <button
            className="overlay-cta"
            onClick={() => scrollTo('contact')}
            tabIndex={menuOpen ? 0 : -1}
          >
            Let's Talk
          </button>
        </nav>
      </div>
    </header>
  );
}
