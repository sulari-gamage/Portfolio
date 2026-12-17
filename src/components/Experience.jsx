import { activities, achievements, certifications } from "../data/profile";

function List({ title, items }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <ul className="plain-list">
        {items.map((item) => (
          <li key={item.title + item.place}>
            <strong>{item.title}</strong>
            <span className="muted">{item.place}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section alt">
      <div className="container">
        <h2 className="section-title">Leadership &amp; Achievements</h2>
        <div className="experience-grid">
          <List title="Leadership & Activities" items={activities} />
          <List title="Achievements" items={achievements} />
          <List title="Courses & Certifications" items={certifications} />
        </div>
      </div>
    </section>
  );
}
