import { about } from '../data/content.js';

export default function About() {
  return (
    <section className="section split" id="about" aria-labelledby="about-h">
      <h2 id="about-h" className="h-md-title">About</h2>
      <div className="stack-32">
        <blockquote className="quote prose">“{about.quote}”</blockquote>
        <p className="t-lg muted prose">{about.text}</p>
        <dl className="rows-dl">
          {about.facts.map(f => (
            <div className="dl-row" key={f.k}>
              <dt className="t-sm muted">{f.k}</dt>
              <dd className={f.accent ? 'accent tnum' : ''}>{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
