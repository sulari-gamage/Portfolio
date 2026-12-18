import { useEffect, useRef, useState } from "react";
import { LuArrowRight, LuDownload, LuMapPin } from "react-icons/lu";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { profile, stats } from "../data/profile";
import TypingText from "./TypingText";

export default function Hero() {
  const initials = profile.name
    .split(" ")
    .map((word) => word[0])
    .join("");
  const [first, ...rest] = profile.name.split(" ");

  // The photo's entrance animation starts only once the photo has loaded,
  // so visitors never see it animate in as an empty circle
  const photoRef = useRef(null);
  const [loaded, setLoaded] = useState(!profile.photo);
  useEffect(() => {
    if (photoRef.current?.complete) setLoaded(true);
  }, []);

  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className={loaded ? "hero-visual loaded" : "hero-visual"}>
            <span className="ring ring-1" />
            <span className="ring ring-2" />
            <span className="photo-glow" aria-hidden="true" />
            {profile.photo ? (
              <img
                ref={photoRef}
                src={profile.photo}
                alt={profile.name}
                className="portrait"
                onLoad={() => setLoaded(true)}
              />
            ) : (
              <div className="portrait initials" aria-hidden="true">{initials}</div>
            )}
            <span className="portrait-shine" aria-hidden="true" />
          </div>

          <div className="hero-text reveal">
            <span className="status-pill">
              <span className="dot" /> Open to internships
            </span>
            <h1>
              {first} <span className="gradient-text">{rest.join(" ")}</span>
            </h1>
            <p className="hero-role">
              <span className="accent shimmer">Aspiring</span> <TypingText words={profile.roles} />
            </p>
            <p className="hero-focus">{profile.focus}</p>
            <p className="hero-intro">{profile.intro}</p>

            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                View projects <LuArrowRight />
              </a>
              {profile.resume ? (
                <a href={profile.resume} className="btn btn-ghost" download>
                  Resume <LuDownload />
                </a>
              ) : (
                <a href="#contact" className="btn btn-ghost">
                  Contact me
                </a>
              )}
            </div>

            <div className="hero-meta">
              <a href={profile.github} target="_blank" rel="noreferrer" className="round-btn" aria-label="GitHub">
                <FaGithub />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="round-btn" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
              <span className="location">
                <LuMapPin /> {profile.location}
              </span>
            </div>
          </div>
        </div>

        <div className="stats reveal">
          {stats.map((stat) => (
            <div key={stat.label} className="stat">
              <strong>{stat.value}</strong>
              <span className="stat-label">{stat.label}</span>
              <span className="stat-note">{stat.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
