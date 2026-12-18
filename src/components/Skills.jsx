import SectionHeader from "./SectionHeader";
import { skills, softSkills, spokenLanguages } from "../data/profile";

export default function Skills() {
  const total = skills.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <section id="skills" className="section alt">
      <div className="container">
        <SectionHeader
          number="02"
          label="Skills"
          title="What I work with"
          subtitle="The languages, frameworks and tools I use to design and build software."
        />

        <div className="skill-count reveal">
          <div className="count-circle">
            <strong>{total}</strong>
            <span>technologies</span>
          </div>
        </div>

        <div className="skills-grid">
          {skills.map((group) => (
            <div key={group.group} className="card skill-card reveal">
              <h3>{group.group}</h3>
              <div className="skill-icons">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.name} className="skill">
                      <span className="skill-tile" style={{ color: item.color }}>
                        <Icon />
                      </span>
                      <span className="skill-name">{item.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="card skill-card reveal">
            <h3>Soft Skills</h3>
            <div className="chips">
              {softSkills.map((skill) => (
                <span key={skill} className="chip">{skill}</span>
              ))}
            </div>
            <h3 className="mt">Languages I speak</h3>
            <div className="chips">
              {spokenLanguages.map((lang) => (
                <span key={lang} className="chip">{lang}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
