import { useEffect, useRef } from "react";
import SectionHeader from "./SectionHeader";
import { education } from "../data/profile";

export default function Education() {
  const roadRef = useRef(null);

  // As you scroll, fill the timeline line, move the glowing dot along it,
  // and light up each round icon once the dot has reached it.
  // Scrolling back up moves the dot back and un-lights the icons.
  useEffect(() => {
    const road = roadRef.current;
    let frame = 0;

    const update = () => {
      frame = 0;
      const box = road.getBoundingClientRect();
      const lineTop = 10;
      const lineLength = box.height - 20;
      // The dot follows the middle of the screen
      const reached = window.innerHeight * 0.55 - box.top - lineTop;
      const position = Math.min(Math.max(reached, 0), lineLength);

      road.style.setProperty("--fill", `${position}px`);
      road.classList.toggle("moving", reached > 0 && reached < lineLength);

      road.querySelectorAll(".road-node").forEach((node) => {
        const nodeBox = node.getBoundingClientRect();
        const nodeCenter = nodeBox.top - box.top + nodeBox.height / 2 - lineTop;
        node.classList.toggle("passed", position >= nodeCenter);
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="education" className="section">
      <div className="container narrow">
        <SectionHeader
          number="01"
          label="Education"
          title="My learning journey"
          subtitle="From school to university. The latest step is at the top."
        />

        <div className="road" ref={roadRef}>
          {/* The blue line that fills up, and the dot that travels along it */}
          <span className="road-fill" aria-hidden="true" />
          <span className="road-dot" aria-hidden="true" />

          <div className="road-item">
            <div className="road-node small" />
            <div className="next-stop reveal">
              <span>Next step</span>
              <strong>Software Engineering Internship</strong>
            </div>
          </div>

          {education.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="road-item">
                <div className="road-node">
                  <Icon />
                </div>
                <article className="card edu-card reveal">
                  <div className="edu-top">
                    <div>
                      <p className="edu-level">{item.level}</p>
                      <p className="edu-period">{item.period}</p>
                    </div>
                    {item.now && (
                      <span className="now-pill">
                        <span className="dot" /> Now
                      </span>
                    )}
                  </div>
                  <h3>{item.title}</h3>
                  <p className="muted">{item.subtitle}</p>
                  {item.note && <p className="edu-note">▸ {item.note}</p>}
                  <p className="edu-big">
                    <strong className={item.now ? "gradient-text" : ""}>{item.big}</strong>
                    <span>{item.bigLabel}</span>
                  </p>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
