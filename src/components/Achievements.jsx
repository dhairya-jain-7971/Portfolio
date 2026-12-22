import { achievements, awayLine } from '../data/content.js';
import { useReveal } from '../hooks.js';

function Award({ index }) {
  return <svg className="ms-award" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    {index === 0 ? <path fillRule="evenodd" d="M5 2h14v2h4v6h-2v2h-4v2h-2v2h-2v3h4v2h2v2H5v-2h2v-2h4v-3H9v-2H7v-2H3v-2H1V4h4zm0 4H3v3h2zm14 0v3h2V6zM9 5H7v5h2z"/> :
    <path fillRule="evenodd" d="M2 1h5v2h2v2h2v2h2V5h2V3h2V1h5v3h-2v3h-2v3h1v2h2v7h-2v2h-2v2H7v-2H5v-2H3v-7h2v-2h1V7H4V4H2zm9 9v3H8v3h3v3h2v-3h3v-3h-3v-3z"/>}
  </svg>
}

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
            <Award index={i} />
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
