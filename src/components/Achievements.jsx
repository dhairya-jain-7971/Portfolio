import { achievements, awayLine } from '../data/content.js';
import { useReveal } from '../hooks.js';

export default function Achievements() {
  const [ref, rv] = useReveal();
  return (
    <section className={`recognition ink${rv}`} id="recognition" aria-labelledby="rec-h" ref={ref}>
      <div className="rec-intro">
        <h2 id="rec-h" className="section-title" data-r>Recognition</h2>
        <p className="away" data-r style={{ '--r': 1 }}>{awayLine}</p>
      </div>
      <ol className="milestones">
        {achievements.map((a, i) => (
          <li className="milestone" key={a.title} data-r style={{ '--r': i + 1 }}>
            <span className="ms-node" aria-hidden="true" />
            <div className="ms-text">
              <h3>{a.title}</h3>
              <p>{a.detail}</p>
            </div>
            <span className="ms-tag">Hackathon</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
