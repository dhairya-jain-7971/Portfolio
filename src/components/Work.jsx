import { projects } from '../data/content.js';
import { GhMark, ArrowUpRight } from './Icons.jsx';
import { AshaVisual, PayVisual } from './Visuals.jsx';
import TechIcon from './TechIcons.jsx';

const visuals = { asha: AshaVisual, pay: PayVisual };

export default function Work() {
  return (
    <section className="work ivory" id="work" aria-labelledby="work-h">
      <h2 id="work-h" className="section-title">Featured Projects</h2>
      <div className="cards">
        {projects.map(p => {
          const Visual = visuals[p.id];
          return (
            <article className={`card card-${p.id}`} key={p.id} aria-labelledby={`card-${p.id}`}>
              <div className="card-visual"><Visual /></div>
              <div className="card-body">
                <h3 id={`card-${p.id}`}>{p.title}</h3>
                <p className="case-cat">{p.category}</p>
                <p className="card-problem">{p.problem}</p>
                <ul className="built">{p.built.map(b => <li key={b}>{b}</li>)}</ul>
                <ul className="stack" aria-label="Tech stack">
                  {p.stack.map(t => <li key={t}><TechIcon name={t} /></li>)}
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
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
