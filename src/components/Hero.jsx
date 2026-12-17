import { profile } from "../data/profile";

export default function Hero() {
  const initials = profile.name
    .split(" ")
    .map((word) => word[0])
    .join("");

  return (
    <section id="top" className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <p className="eyebrow">Hello, I'm</p>
          <h1>{profile.name}</h1>
          <h2>{profile.role}</h2>
          <p className="tagline">{profile.tagline}</p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View my work</a>
            <a href="#contact" className="btn btn-outline">Get in touch</a>
          </div>
          <p className="location">📍 {profile.location}</p>
        </div>
        {/* Replace this circle with <img src="/photo.jpg" className="avatar" /> to use your photo */}
        <div className="avatar" aria-hidden="true">{initials}</div>
      </div>
    </section>
  );
}
