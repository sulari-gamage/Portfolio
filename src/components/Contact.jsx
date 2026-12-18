import { useState } from "react";
import { LuSend, LuCopy, LuCheck, LuMail } from "react-icons/lu";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import SectionHeader from "./SectionHeader";
import { profile } from "../data/profile";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  // Opens the visitor's email app with the message already filled in
  const handleSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.target);
    const subject = `Portfolio message from ${form.get("name")}`;
    const body = `${form.get("message")}\n\n${form.get("name")} (${form.get("email")})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="section">
      <div className="container narrow">
        <SectionHeader
          number="05"
          label="Contact"
          title="Let's work together"
          subtitle="I'm open to software engineering internships and collaborations. Send me a note and I'll get back to you."
        />

        <div className="card contact-card reveal">
          <div className="contact-top">
            <span className="status-pill">
              <span className="dot" /> Open to internships
            </span>
            <div className="contact-socials">
              <a href={`mailto:${profile.email}`} className="round-btn" aria-label="Email"><LuMail /></a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="round-btn" aria-label="GitHub"><FaGithub /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="round-btn" aria-label="LinkedIn"><FaLinkedin /></a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="contact-form">
            <label>
              Your name
              <input name="name" required placeholder="Nimal Perera" />
            </label>
            <label>
              Email address
              <input name="email" type="email" required placeholder="nimal@company.com" />
            </label>
            <label className="full">
              Message
              <textarea name="message" rows="5" required placeholder="Write your message..." />
            </label>
            <button type="submit" className="btn btn-primary full">
              Send message <LuSend />
            </button>
          </form>

          <div className="email-row">
            <span>{profile.email}</span>
            <button onClick={copyEmail} className="btn btn-ghost small">
              {copied ? <><LuCheck /> Copied</> : <><LuCopy /> Copy</>}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
