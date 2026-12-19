import { achievements, beyond } from '../data/content.js';

export default function Achievements() {
  return (
    <section className="section" id="achievements">
      <div className="wrap split">
        <h2 className="section-title">Recognition</h2>
        <div>
          <dl className="rows">
            {achievements.map(a => (<div key={a.title}><dt>{a.title}</dt><dd>{a.detail}</dd></div>))}
          </dl>
          <p className="beyond">Away from the keyboard: {beyond.charAt(0).toLowerCase() + beyond.slice(1)}</p>
        </div>
      </div>
    </section>
  );
}
