import { useEffect, useState } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

const DELAY = 3500; // how long each photo stays, in milliseconds

// One slide. Three kinds:
//   screen: a website screenshot inside a browser window
//   phones: 1 to 3 phone screenshots side by side
//   photo:  a real-life photo or poster, shown whole on a blurred copy of itself
function Slide({ slide, project }) {
  if (slide.type === "phones") {
    return (
      <div className="slide-phones" style={{ background: project.gradient }}>
        {slide.srcs.map((src) => (
          <img key={src} src={src} alt="" className="phone" loading="lazy" />
        ))}
      </div>
    );
  }

  if (slide.type === "photo") {
    return (
      <div className="slide-photo">
        <img src={slide.src} alt="" className="photo-blur" aria-hidden="true" loading="lazy" />
        <img src={slide.src} alt="" className="photo-main" loading="lazy" />
      </div>
    );
  }

  return (
    <div className="slide-screen">
      <div className="browser-bar">
        <span /><span /><span />
        <p>{slide.label || project.title.toLowerCase()}</p>
      </div>
      <div className="screen-area" style={{ background: project.screenBg || "#fff" }}>
        <img src={slide.src} alt="" loading="lazy" />
      </div>
    </div>
  );
}

export default function Slideshow({ project }) {
  const slides = project.slides;
  const [current, setCurrent] = useState(0);
  const count = slides.length;

  // Move to the next photo every few seconds, all the time
  useEffect(() => {
    if (count < 2) return;
    const timer = setTimeout(() => setCurrent((c) => (c + 1) % count), DELAY);
    return () => clearTimeout(timer);
  }, [current, count]);

  const go = (step) => setCurrent((current + step + count) % count);

  return (
    <div className="slideshow">
      <div className="slides">
        {slides.map((slide, i) => (
          <div
            key={i}
            className={i === current ? "slide active" : "slide"}
            aria-hidden={i !== current}
          >
            <Slide slide={slide} project={project} />
          </div>
        ))}
      </div>

      {count > 1 && (
        <>
          <button className="slide-arrow left" onClick={() => go(-1)} aria-label="Previous photo">
            <LuChevronLeft />
          </button>
          <button className="slide-arrow right" onClick={() => go(1)} aria-label="Next photo">
            <LuChevronRight />
          </button>
          <div className="slide-dots">
            {slides.map((_, i) => (
              <button
                key={i}
                className={i === current ? "slide-dot active" : "slide-dot"}
                onClick={() => setCurrent(i)}
                aria-label={`Photo ${i + 1} of ${count}`}
              >
                {/* The fill bar shows how long until the next photo */}
                {i === current && (
                  <span className="fill" style={{ animationDuration: `${DELAY}ms` }} />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
