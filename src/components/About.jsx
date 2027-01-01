import { useEffect, useRef, useState } from "react";
import about from "../data/about";
import "./About.css";

// Fades a block in once it scrolls into view
function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`about-reveal ${visible ? "about-reveal--visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}

export default function About() {
  const { heading, intro, lines, outro, handoff } = about;
  const outroParagraphs = Array.isArray(outro) ? outro : outro ? [outro] : [];

  return (
    <section className="about">
      {heading && (
        <Reveal>
          <p className="about__heading">{heading}</p>
        </Reveal>
      )}

      {intro && (
        <Reveal>
          <p className="about__intro">{intro}</p>
        </Reveal>
      )}

      {lines?.length > 0 && (
        <div className="about__lines">
          {lines.map((line, i) => (
            <Reveal key={i}>
              <p className="about__line">{line}</p>
            </Reveal>
          ))}
        </div>
      )}

      {outroParagraphs.length > 0 && (
        <div className="about__outro-block">
          {outroParagraphs.map((text, i) => (
            <Reveal key={i}>
              <p className="about__outro">{text}</p>
            </Reveal>
          ))}
        </div>
      )}

      {handoff && (
        <Reveal>
          <p className="about__handoff">{handoff}</p>
        </Reveal>
      )}
    </section>
  );
}
