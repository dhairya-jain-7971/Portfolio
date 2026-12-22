import { useState } from 'react';
import { skills, fundamentals } from '../data/content.js';
import { useReveal } from '../hooks.js';
import TechIcon from './TechIcons.jsx';

// Bento placement per category (see .sk-* in styles.css)
const slot = { 'Languages': 'lang', 'Frontend': 'front', 'Backend': 'back', 'Databases & infra': 'data', 'AI / ML': 'ai', 'Tools': 'tools' };

const groups = [
  ['JavaScript', 'React', 'HTML5', 'CSS', 'Figma', 'Vercel'],
  ['React', 'PWA', 'IndexedDB', 'JavaScript'],
  ['Node.js', 'JavaScript', 'Express.js', 'MongoDB', 'Signed sessions', 'Vitest'],
  ['Python', 'FastAPI', 'SQLite', 'LlamaIndex', 'LLM agents'],
  ['Machine learning', 'Python', 'Speech-to-text', 'LLM agents', 'LlamaIndex'],
  ['Webhooks', 'Razorpay', 'FastAPI', 'Computer networks'],
  ['SQL', 'SQLite', 'DBMS', 'IndexedDB', 'MongoDB'],
  ['Docker', 'Render', 'Operating systems', 'Computer networks'],
  ['Git', 'GitHub', 'Vercel', 'Render'],
  ['Java', 'Python', 'DSA', 'OOP'],
];

export default function Skills() {
  const [ref, rv] = useReveal(0.1);
  const [hover, setHover] = useState(null);
  const [selected, setSelected] = useState(null);
  const active = hover || selected;
  const related = new Set(groups.filter(group => group.includes(active)).flat());
  const chip = name => (
    <li key={name}>
      <button type="button" className="skill-choice" aria-pressed={selected === name}
        data-match={active === name ? 'active' : related.has(name) ? 'related' : undefined}
        onPointerEnter={e => { if (e.pointerType !== 'touch') setHover(name); }}
        onPointerLeave={() => setHover(null)}
        onClick={() => setSelected(selected === name ? null : name)}
        onKeyDown={e => { if (e.key === 'Escape') setSelected(null); }}>
        <TechIcon name={name} labelled />
      </button>
    </li>
  );
  return (
    <section className={`skills ivory${rv}`} id="skills" aria-labelledby="skills-h" ref={ref}>
      <h2 id="skills-h" className="section-title" data-r>Skills</h2>
      <div className="skill-cards">
        {skills.map((s, i) => (
          <div className={`skill-card sk-${slot[s.k]}`} key={s.k} data-r style={{ '--r': i + 1 }}>
            <h3>{s.k}</h3>
            <ul className="tech-row" aria-label={s.k}>
              {s.items.map(chip)}
            </ul>
            {s.note && <p className="skill-note">{s.note}</p>}
          </div>
        ))}
        <div className="skill-card sk-fund" data-r style={{ '--r': skills.length + 1 }}>
          <h3>Fundamentals</h3>
          <ul className="tech-row" aria-label="Fundamentals">
            {fundamentals.map(chip)}
          </ul>
        </div>
      </div>
    </section>
  );
}
