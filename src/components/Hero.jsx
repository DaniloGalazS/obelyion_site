import './Hero.css';

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="hero">
      {/* Animated gradient mesh background */}
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__mesh" />
      </div>

      <div className="hero__content container">
        <div className="hero__text">
          <p className="hero__eyebrow">Obelyon Consulting</p>

          <h1 className="hero__headline">
            I turn factory floors<br />
            into technology&#8209;driven<br />
            operations.
          </h1>

          <p className="hero__sub">
            Process automation, business intelligence, and custom digital tools
            for manufacturing companies ready to stop running on spreadsheets.
          </p>

          <div className="hero__actions">
            <button
              className="hero__cta-primary"
              onClick={() => scrollTo('contact')}
            >
              Let's talk about your operation
            </button>
            <button
              className="hero__cta-secondary"
              onClick={() => scrollTo('services')}
            >
              See what I do ↓
            </button>
          </div>

          <p className="hero__credibility">
            14+ years in packaging manufacturing&nbsp;&nbsp;·&nbsp;&nbsp;
          </p>
        </div>

        {/* Decorative geometric element */}
        <div className="hero__geo" aria-hidden="true">
          <div className="hero__geo-ring hero__geo-ring--1" />
          <div className="hero__geo-ring hero__geo-ring--2" />
          <div className="hero__geo-ring hero__geo-ring--3" />
          <div className="hero__geo-dot" />
        </div>
      </div>
    </section>
  );
}
