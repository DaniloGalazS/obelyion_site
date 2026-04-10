import { useRef, useEffect } from 'react';
import './About.css';

const metrics = [
  { value: '14+', label: 'years in manufacturing' },
  { value: '10+', label: 'plants visited' },
  //{ value: '50+', label: 'automations delivered' },
  //{ value: '3', label: 'countries' },
];

export default function About() {
  const textRef = useRef(null);
  const metricsRef = useRef(null);

  useEffect(() => {
    const els = [textRef.current, metricsRef.current].filter(Boolean);
    const observers = els.map((el) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) { el.classList.add('visible'); observer.unobserve(el); }
        },
        { threshold: 0.15 }
      );
      observer.observe(el);
      return observer;
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about__grid">
          {/* Text column */}
          <div ref={textRef} className="about__text reveal-left">
            <span className="section-label">About</span>
            <h2 className="about__heading">
              An engineer who's been on the floor.
            </h2>
            <div className="about__body">
              <p>
                I'm Danilo — an engineer with 14+ years working from inside
                manufacturing plants.
              </p>
              <p>
                I'm not a consultant who shows up with generic frameworks. I know the
                reality of a production floor: the shifts, the changeovers, the
                spreadsheets nobody updates, and the reports that arrive too late.
              </p>
              <p>
                My approach is practical: find where technology creates real impact,
                then build solutions people actually use. I've shipped everything from
                executive dashboards to RPA bots that eliminate hours of daily manual work.
              </p>
              <p>
                I work across, but not exclusively, the Microsoft ecosystem (Power Platform, Dynamics AX,
                Dynamics 365) and industrial automation tools — but the tool is always
                secondary to the problem we're solving.
              </p>
            </div>
          </div>

          {/* Metrics column */}
          <div ref={metricsRef} className="about__metrics reveal-right">
            {metrics.map((m, i) => (
              <div key={m.label} className="metric" style={{ transitionDelay: `${i * 0.08}s` }}>
                <span className="metric__value">{m.value}</span>
                <span className="metric__label">{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
