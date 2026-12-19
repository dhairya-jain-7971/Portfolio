import { skills, fundamentals } from '../data/content.js';
import TechIcon from './TechIcons.jsx';

export default function Skills() {
  return (
    <section className="skills ivory" id="skills" aria-labelledby="skills-h">
      <h2 id="skills-h" className="section-title">Skills</h2>
      <div className="skill-cards">
        {skills.map(s => (
          <div className="skill-card" key={s.k}>
            <h3>{s.k}</h3>
            <ul className="tech-row" aria-label={s.k}>
              {s.items.map(t => <li key={t}><TechIcon name={t} /></li>)}
            </ul>
            {s.note && <p className="skill-note">{s.note}</p>}
          </div>
        ))}
        <div className="skill-card">
          <h3>Fundamentals</h3>
          <ul className="fund-row">{fundamentals.map(f => <li key={f}>{f}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
