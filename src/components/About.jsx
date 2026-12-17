import { profile, education } from "../data/profile";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-grid">
          <p className="about-text">{profile.summary}</p>
          <div>
            <h3 className="sub-title">Education</h3>
            <ul className="timeline">
              {education.map((item) => (
                <li key={item.title}>
                  <span className="period">{item.period}</span>
                  <strong>{item.title}</strong>
                  {item.place && <span className="muted">{item.place}</span>}
                  <span className="muted">{item.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
