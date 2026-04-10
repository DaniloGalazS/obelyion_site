import './Footer.css';

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__left">
          <span className="footer__copy">© 2026 Obelyon</span>
          <span className="footer__tagline">Built with coffee and code</span>
        </div>
        <nav className="footer__links" aria-label="Footer navigation">
          <button onClick={() => scrollTo('services')}>Services</button>
          <button onClick={() => scrollTo('about')}>About</button>
          <button onClick={() => scrollTo('contact')}>Contact</button>
          <a href="[LINKEDIN_PLACEHOLDER]" target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
        </nav>
      </div>
    </footer>
  );
}
