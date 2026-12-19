import { facts } from '../data/content.js';

export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap split">
        <h2 className="section-title">About</h2>
        <div className="about-body">
          <p className="about-lead">
            I like problems where the interesting part is the edge case.
          </p>
          <p>
            I’m a third-year Computer Science student with hands-on experience building end-to-end web
            applications and machine learning systems: offline-first apps, multi-language voice input,
            secure backends and agent systems with real guardrails. I also run Discord and YouTube
            communities, which taught me about people.
          </p>
          <dl className="facts">
            {facts.map(f => (<div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>))}
          </dl>
        </div>
      </div>
    </section>
  );
}
