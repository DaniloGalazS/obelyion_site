import { useRef, useEffect } from 'react';
import './Contact.css';

export default function Contact() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { el.classList.add('visible'); observer.unobserve(el); }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div ref={ref} className="contact__inner reveal">
          <span className="section-label contact__label">Let's Talk</span>

          <h2 className="contact__heading">
            Got a process that<br />
            should be better?
          </h2>

          <p className="contact__intro">
            A report nobody trusts? An idea you're not sure how to execute?
            <br />
            Tell me about it. The first conversation is always free.
          </p>

          <div className="contact__actions">
            <a
              href="mailto:[EMAIL_PLACEHOLDER]"
              className="contact__btn contact__btn--primary"
            >
              Send me an email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
