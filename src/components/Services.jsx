import { useEffect, useRef } from 'react';
import './Services.css';

const services = [
  {
    num: '01',
    title: 'Process Automation',
    short: 'Kill the manual work.',
    detail:
      'I eliminate repetitive tasks with RPA solutions, Power Automate, and intelligent workflows. From automated data extraction to end-to-end pipelines connecting your ERP to the real agile world.',
    stack: ['UiPath', 'Power Automate', 'Dynamics 365', 'Python'],
  },
  {
    num: '02',
    title: 'Business Intelligence',
    short: 'Dashboards people actually use.',
    detail:
      'I build Power BI reports connected to your real data sources — ERP, SharePoint, SQL — with KPIs that matter: OEE, waste rates, costs, forecasts. Not vanity metrics.',
    stack: ['Power BI', 'DAX', 'Power Query', 'SQL', 'SSAS'],
  },
  {
    num: '03',
    title: 'Custom Applications',
    short: 'Replace the spreadsheet.',
    detail:
      'Internal apps built with Power Apps, React, and SharePoint that replace paper forms and Excel chaos. Digital quality control, logistics guides, approval workflows.',
    stack: ['Power Apps', 'React', 'SharePoint', 'PCF Components'],
  },
  {
    num: '04',
    title: 'Technology Strategy',
    short: 'Know what to build first.',
    detail:
      'I help you define what to automate, evaluate tools, and build a technology roadmap that pays for itself. No hype, no buzzwords — measurable ROI.',
    stack: ['Digital Roadmap', 'Tech Assessment', 'Change Management'],
  },
];

function ServiceBlock({ service, index }) {
  const isReversed = index % 2 !== 0;
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`service-block reveal${isReversed ? ' service-block--reversed' : ''}`}
    >
      <div className="service-block__number" aria-hidden="true">
        {service.num}
      </div>
      <div className="service-block__content">
        <h3 className="service-block__title">{service.title}</h3>
        <p className="service-block__short">{service.short}</p>
        <p className="service-block__detail">{service.detail}</p>
        <div className="service-block__stack">
          {service.stack.map((tag) => (
            <span key={tag} className="stack-tag">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  const headingRef = useRef(null);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { el.classList.add('visible'); observer.unobserve(el); }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="services" id="services">
      <div className="container">
        <div ref={headingRef} className="services__heading reveal">
          <span className="section-label">What I Do</span>
          <h2 className="services__title">
            Where technology<br />meets the factory floor.
          </h2>
        </div>

        <div className="services__list">
          {services.map((s, i) => (
            <ServiceBlock key={s.num} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
