import { skillGroups } from '../data/content.js';
import Reveal from './Reveal.jsx';

export default function Skills() {
  return (
    <section className="section light" id="skills">
      <div className="wrap">
        <Reveal as="h2" className="section-title">Skills</Reveal>
        <dl className="skill-list">
          {skillGroups.map(g => (
            <Reveal className="skill-row" key={g.title}>
              <dt>{g.title}</dt>
              <dd>{g.items.map((it, i) => <span key={it}>{it}{i < g.items.length - 1 && <i aria-hidden="true"> / </i>}</span>)}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
