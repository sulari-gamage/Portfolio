import { LuTrophy, LuUsers, LuAward } from "react-icons/lu";
import SectionHeader from "./SectionHeader";
import { achievements, leadership, certifications } from "../data/profile";

function ListCard({ icon: Icon, title, items }) {
  return (
    <div className="card list-card reveal">
      <div className="list-head">
        <span className="icon-badge small"><Icon /></span>
        <h3>{title}</h3>
      </div>
      <ul>
        {items.map((item) => (
          <li key={item.title + item.org}>
            <strong>{item.title}</strong>
            <span className="muted">{item.org}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="section alt">
      <div className="container">
        <SectionHeader
          number="04"
          label="Achievements"
          title="Wins, roles & learning"
          subtitle="Competitions I've taken part in, communities I contribute to, and courses I've completed."
        />

        <div className="achievement-list">
          {achievements.map((item) => (
            <article key={item.title} className="card award-card reveal">
              <span className="icon-badge"><LuTrophy /></span>
              <div>
                <span className="award-badge">{item.badge}</span>
                <h3>{item.title}</h3>
                <p className="muted">{item.org}</p>
                <p className="award-type">{item.type}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="two-col">
          <ListCard icon={LuUsers} title="Leadership & Activities" items={leadership} />
          <ListCard icon={LuAward} title="Courses & Certifications" items={certifications} />
        </div>
      </div>
    </section>
  );
}
