import { projects } from '../data/content.js';
import { useReveal, useLive } from '../hooks.js';
import { GhMark, ArrowUpRight } from './Icons.jsx';
import { AshaVisual, PayVisual } from './Visuals.jsx';
import TechIcon from './TechIcons.jsx';

const pad = (n) => String(n).padStart(2, '0');

function Head({ p, n }) {
  return (
    <div className="case-head">
      <span className="case-no" aria-label={`Project ${n} of ${projects.length}`}><b>{pad(n)}</b> / {pad(projects.length)}</span>
      <h3 id={`card-${p.id}`}>{p.title}</h3>
      <p className="case-cat">{p.category}</p>
    </div>
  );
}

function Built({ p }) {
  return (
    <details className="project-details">
      <summary>Engineering details<span className="visually-hidden"> for {p.title}</span></summary>
      <ul className="built">{p.built.map(b => <li key={b}>{b}</li>)}</ul>
    </details>
  );
}

function Meta({ p }) {
  return (
    <>
      <ul className="stack" aria-label="Tech stack">
        {p.stack.map(t => <li key={t}><TechIcon name={t} labelled /></li>)}
      </ul>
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
    </>
  );
}

export default function Work() {
  const [ref, rv] = useReveal(0.05);
  const [ashaRef, ashaLive] = useLive();
  const [payRef, payLive] = useLive();
  const [asha, pay] = projects;
  return (
    <section className={`work ivory${rv}`} id="work" aria-labelledby="work-h" ref={ref}>
      <h2 id="work-h" className="section-title" data-r>Featured Projects</h2>
      <div className="cards">
        {/* diagram left, case study right */}
        <article className="card card-feature card-asha" aria-labelledby="card-asha" data-r style={{ '--r': 1 }}>
          <div className={`card-visual${ashaLive}`} ref={ashaRef}><AshaVisual /></div>
          <div className="card-body">
            <Head p={asha} n={1} />
            <p className="card-problem">{asha.problem}</p>
            <Built p={asha} />
            <Meta p={asha} />
          </div>
        </article>

        {/* 02: same composition as 01 */}
        <article className="card card-feature card-pay" aria-labelledby="card-pay" data-r style={{ '--r': 2 }}>
          <div className={`card-visual${payLive}`} ref={payRef}><PayVisual /></div>
          <div className="card-body">
            <Head p={pay} n={2} />
            <p className="card-problem">{pay.problem}</p>
            <Built p={pay} />
            <Meta p={pay} />
          </div>
        </article>
      </div>
    </section>
  );
}
