import { skills, fundamentals } from '../data/content.js';
import { useReveal } from '../hooks.js';
import TechIcon from './TechIcons.jsx';

// Bento placement per category (see .sk-* in styles.css)
const slot = { 'Languages': 'lang', 'Frontend': 'front', 'Backend': 'back', 'Databases & infra': 'data', 'AI / ML': 'ai', 'Tools': 'tools' };

export default function Skills() {
  const [ref, rv] = useReveal(0.1);
  return (
    <section className={`skills ivory${rv}`} id="skills" aria-labelledby="skills-h" ref={ref}>
      <h2 id="skills-h" className="section-title" data-r>Skills</h2>
      <div className="skill-cards">
        {skills.map((s, i) => (
          <div className={`skill-card sk-${slot[s.k]}`} key={s.k} data-r style={{ '--r': i + 1 }}>
            <h3>{s.k}</h3>
            <ul className="tech-row" aria-label={s.k}>
              {s.items.map(t => <li key={t}><TechIcon name={t} labelled /></li>)}
            </ul>
            {s.note && <p className="skill-note">{s.note}</p>}
          </div>
        ))}
        <div className="skill-card sk-fund" data-r style={{ '--r': skills.length + 1 }}>
          <h3>Fundamentals</h3>
          <ul className="tech-row" aria-label="Fundamentals">
            {fundamentals.map(f => <li key={f}><TechIcon name={f} labelled /></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
