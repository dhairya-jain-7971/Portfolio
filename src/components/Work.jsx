import { projects } from '../data/content.js';
import { useReveal } from '../hooks.js';
import { GhMark, ArrowUpRight } from './Icons.jsx';

function Links({ p }) {
  return (
    <div className="case-links">
      <a className="repo" href={p.href} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} source code on GitHub`}>
        <GhMark /> <span>Source</span>
      </a>
      {p.demo && (
        <a className="repo" href={p.demo} target="_blank" rel="noopener noreferrer">
          <span>Live demo</span> <ArrowUpRight />
        </a>
      )}
    </div>
  );
}

function Built({ p }) {
  return (
    <div className="case-block">
      <h4>What I built</h4>
      <ul className="built">{p.built.map(b => <li key={b}>{b}</li>)}</ul>
    </div>
  );
}

function Stack({ p }) {
  return (
    <div className="case-block">
      <h4>Stack</h4>
      <p className="stack">{p.stack.join(' · ')}</p>
    </div>
  );
}

// Asha Awaaz: phone screens on a teal field, text to the right.
function AshaCase({ p }) {
  const [ref, rv] = useReveal();
  return (
    <article className={`case case-asha${rv}`} ref={ref} aria-labelledby="case-asha">
      <figure className="asha-field">
        <div className="phones">
          {p.shots.map((s, i) => (
            <img key={s.src} className={`phone phone-${i}`} src={s.src} alt={s.alt} width="360" height="780" loading="lazy" />
          ))}
        </div>
        <figcaption>{p.shotNote}</figcaption>
      </figure>
      <div className="case-text">
        <p className="case-cat">{p.category}</p>
        <h3 id="case-asha">{p.title}</h3>
        <p className="case-problem">{p.problem}</p>
        <Built p={p} />
        <Stack p={p} />
        <Links p={p} />
      </div>
    </article>
  );
}

// Pay-pipeline: a wide app screen with the audit ledger layered over it, text in columns beneath.
function PayCase({ p }) {
  const [ref, rv] = useReveal();
  const [main, over] = p.shots;
  return (
    <article className={`case case-pay${rv}`} ref={ref} aria-labelledby="case-pay">
      <div className="pay-head">
        <p className="case-cat">{p.category}</p>
        <h3 id="case-pay">{p.title}</h3>
      </div>
      <figure className="pay-field">
        <img className="screen screen-main" src={main.src} alt={main.alt} width="1440" height="900" loading="lazy" />
        <img className="screen screen-over" src={over.src} alt={over.alt} width="1440" height="900" loading="lazy" />
        <figcaption>{p.shotNote}</figcaption>
      </figure>
      <div className="pay-cols">
        <p className="case-problem">{p.problem}</p>
        <Built p={p} />
        <div>
          <Stack p={p} />
          <Links p={p} />
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const asha = projects.find(p => p.id === 'asha');
  const pay = projects.find(p => p.id === 'pay');
  return (
    <section className="work ivory" id="work" aria-labelledby="work-h">
      <h2 id="work-h" className="section-title">Selected work</h2>
      <AshaCase p={asha} />
      <PayCase p={pay} />
    </section>
  );
}
