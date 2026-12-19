import { achievements, awayLine } from '../data/content.js';

export default function Achievements() {
  return (
    <section className="section split" id="recognition" aria-labelledby="rec-h">
      <h2 id="rec-h" className="h-md-title">Recognition</h2>
      <div className="stack-24">
        <dl className="rows-dl bordered wide-key">
          {achievements.map(a => (
            <div className="dl-row" key={a.title}>
              <dt>{a.title}</dt>
              <dd className="muted">{a.detail}</dd>
            </div>
          ))}
        </dl>
        <p className="t-sm muted">{awayLine}</p>
      </div>
    </section>
  );
}
