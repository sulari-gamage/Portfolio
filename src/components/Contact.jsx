import { profile } from "../data/profile";

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container contact-inner">
        <h2 className="section-title">Let's Connect</h2>
        <p>
          I'm looking for software engineering internship opportunities.
          Feel free to reach out!
        </p>
        <a href={`mailto:${profile.email}`} className="btn btn-primary">
          {profile.email}
        </a>
        <div className="socials">
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          )}
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          )}
        </div>
      </div>
    </section>
  );
}
