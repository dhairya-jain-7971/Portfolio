import { skillGroups } from '../data/content.js';

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="wrap split">
        <h2 className="section-title">Skills</h2>
        <dl className="rows">
          {skillGroups.map(g => (<div key={g.title}><dt>{g.title}</dt><dd>{g.items}</dd></div>))}
        </dl>
      </div>
    </section>
  );
}
