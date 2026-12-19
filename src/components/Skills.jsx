import { skills } from '../data/content.js';

export default function Skills() {
  return (
    <section className="section split" id="skills" aria-labelledby="skills-h">
      <h2 id="skills-h" className="h-md-title">Skills</h2>
      <dl className="rows-dl bordered">
        {skills.map(s => (
          <div className="dl-row" key={s.k}>
            <dt className="t-sm muted">{s.k}</dt>
            <dd>{s.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
