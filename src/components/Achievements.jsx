import { achievements, awayLine } from '../data/content.js';

export default function Achievements() {
  return (
    <section className="recognition ink" id="recognition" aria-labelledby="rec-h">
      <h2 id="rec-h" className="section-title">Recognition</h2>
      <ul className="rec-list">
        {achievements.map(a => (
          <li key={a.title}>
            <span className="rec-title">{a.title}</span>
            <span className="rec-detail">{a.detail}</span>
          </li>
        ))}
      </ul>
      <p className="away">{awayLine}</p>
    </section>
  );
}
