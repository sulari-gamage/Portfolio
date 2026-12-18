import { useEffect, useState } from "react";
import { LuMenu, LuX, LuSun, LuMoon } from "react-icons/lu";
import { profile } from "../data/profile";
import useScrollProgress from "../hooks/useScrollProgress";

const links = [
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || "light");
  const [active, setActive] = useState("");
  const progress = useScrollProgress();

  // Apply the theme and remember it for the next visit
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Highlight the link of the section currently on screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((link) => {
      const section = document.getElementById(link.id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <header className="nav-wrap">
      <div className="nav">
        <a href="#top" className="logo">
          {profile.firstName}
          <span>.</span>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={active === link.id ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className={`theme-switch ${theme}`}
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            <span className="knob">{theme === "light" ? <LuSun /> : <LuMoon />}</span>
          </button>
          <button
            className="round-btn menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <LuX /> : <LuMenu />}
          </button>
        </div>

        {/* Scroll progress line along the bottom of the navbar */}
        <span className="nav-progress" style={{ transform: `scaleX(${progress})` }} />
      </div>
    </header>
  );
}
