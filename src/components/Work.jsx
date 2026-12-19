import { projects } from '../data/content.js';
import { GhMark, ArrowUpRight } from './Icons.jsx';

export default function Work() {
  return (
    <section className="work ivory" id="work" aria-labelledby="work-h">
      <h2 id="work-h" className="section-title">Selected work</h2>
      <div className="cases">
        {projects.map(p => (
          <article className="case" key={p.id} aria-labelledby={`case-${p.id}`}>
            <div className="case-head">
              <h3 id={`case-${p.id}`}>{p.title}</h3>
              <p className="case-cat">{p.category}</p>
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
            <div className="case-body">
              <p className="case-problem">{p.problem}</p>
              <div className="case-block">
                <h4>What I built</h4>
                <ul className="built">{p.built.map(b => <li key={b}>{b}</li>)}</ul>
              </div>
              <div className="case-block">
                <h4>Stack</h4>
                <p className="stack">{p.stack.join(' · ')}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
