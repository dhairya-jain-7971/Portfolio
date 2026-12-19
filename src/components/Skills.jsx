import { skills } from '../data/content.js';

export default function Skills() {
  return (
    <section className="skills ivory" id="skills" aria-labelledby="skills-h">
      <h2 id="skills-h" className="section-title">Skills</h2>
      <div className="skill-grid">
        {skills.map(s => (
          <div className="skill-col" key={s.k}>
            <h3>{s.k}</h3>
            <ul>{s.items.map(i => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
