import { about } from '../data/content.js';
import { useReveal } from '../hooks.js';

export default function About() {
  const [ref, rv] = useReveal();
  return (
    <section className={`about ink${rv}`} id="about" aria-labelledby="about-h" ref={ref}>
      <h2 id="about-h" className="visually-hidden">About</h2>
      <blockquote className="about-quote" data-r>“{about.quote}”</blockquote>
      <div className="about-body" data-r style={{ '--r': 1 }}>
        <p className="about-text">{about.text}</p>
        <dl className="ledger">
          {about.facts.map(f => (
            <div key={f.k}>
              <dt>{f.k}</dt>
              <dd className={f.accent ? 'accent' : ''}>{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <ul className="pillars" aria-label="How I work">
        {about.pillars.map((p, i) => (
          <li key={p.k} data-r style={{ '--r': i + 2 }}>
            <h3>{p.k}</h3>
            <p>{p.v}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
