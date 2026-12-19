import { achievements } from '../data/content.js';
import Reveal from './Reveal.jsx';

export default function Achievements() {
  return (
    <section className="section dark" id="achievements">
      <div className="wrap">
        <Reveal as="h2" className="section-title">Recognition</Reveal>
        <ol className="timeline">
          {achievements.map((a, i) => (
            <Reveal as="li" className="t-item" key={a.title}>
              <span className="t-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{a.title}</h3>
                <p>{a.detail}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
