import { useEffect, useState } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

const DELAY = 3500; // how long each photo stays, in milliseconds
const PHONE_DELAY = 2200; // how long each phone stays in the spotlight

// One slide. Three kinds:
//   screen: a website screenshot inside a browser window
//   phones: 1 to 3 phone screenshots side by side; one at a time is in the spotlight
//   photo:  a real-life photo or poster, shown whole on a blurred copy of itself
function Slide({ slide, project, focus, onFocus }) {
  if (slide.type === "phones") {
    return (
      <div className="slide-phones" style={{ background: project.gradient }}>
        {slide.srcs.map((src, j) => (
          <img
            key={src}
            src={src}
            alt=""
            loading="lazy"
            className={j === focus ? "phone focus" : "phone"}
            onClick={() => onFocus(j)}
          />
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

  // Every phone screen is its own step, so the slideshow spotlights them one by one.
  // Other slides are one step each.
  const steps = slides.flatMap((slide, i) =>
    slide.type === "phones"
      ? slide.srcs.map((_, j) => ({ slide: i, focus: j }))
      : [{ slide: i, focus: null }]
  );
  const [current, setCurrent] = useState(0);
  const count = steps.length;
  const step = steps[current];
  const delay = step.focus === null ? DELAY : PHONE_DELAY;

  // Move to the next step after a few seconds, all the time
  useEffect(() => {
    if (count < 2) return;
    const timer = setTimeout(() => setCurrent((c) => (c + 1) % count), delay);
    return () => clearTimeout(timer);
  }, [current, count, delay]);

  const go = (by) => setCurrent((current + by + count) % count);
  const focusPhone = (slideIndex, phoneIndex) =>
    setCurrent(steps.findIndex((s) => s.slide === slideIndex && s.focus === phoneIndex));

  return (
    <div className="slideshow">
      <div className="slides">
        {slides.map((slide, i) => (
          <div
            key={i}
            className={i === step.slide ? "slide active" : "slide"}
            aria-hidden={i !== step.slide}
          >
            <Slide
              slide={slide}
              project={project}
              focus={i === step.slide ? step.focus : null}
              onFocus={(j) => focusPhone(i, j)}
            />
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
            {steps.map((_, i) => (
              <button
                key={i}
                className={i === current ? "slide-dot active" : "slide-dot"}
                onClick={() => setCurrent(i)}
                aria-label={`Photo ${i + 1} of ${count}`}
              >
                {/* The fill bar shows how long until the next photo */}
                {i === current && (
                  <span key={current} className="fill" style={{ animationDuration: `${delay}ms` }} />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
