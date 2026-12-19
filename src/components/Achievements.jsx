import { achievements, awayLine } from '../data/content.js';

export default function Achievements() {
  return (
    <section className="recognition ink" id="recognition" aria-labelledby="rec-h">
      <h2 id="rec-h" className="section-title">Recognition</h2>
      <ul className="rec-cards">
        {achievements.map(a => (
          <li className="rec-card" key={a.title}>
            <svg className="rec-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
              <path d="M8 4h8v5a4 4 0 0 1-8 0z" /><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7M10 17h4v3h-4z" />
            </svg>
            <h3>{a.title}</h3>
            <p>{a.detail}</p>
          </li>
        ))}
      </ul>
      <p className="away">{awayLine}</p>
    </section>
  );
}
