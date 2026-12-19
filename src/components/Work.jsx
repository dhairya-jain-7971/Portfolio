import { projects } from '../data/content.js';
import { AshaDiagram, PayDiagram } from './Diagrams.jsx';
import Reveal from './Reveal.jsx';

const diagrams = { asha: AshaDiagram, pay: PayDiagram };

export default function Work() {
  return (
    <section className="section light" id="work">
      <div className="wrap">
        <Reveal as="h2" className="section-title big">Selected work</Reveal>
        <div className="projects">
          {projects.map((p, i) => {
            const Diagram = diagrams[p.id];
            return (
              <Reveal as="article" className={`project ${i % 2 ? 'flip' : ''}`} key={p.id}>
                <div className="project-visual">
                  {p.image
                    ? <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
                    : <Diagram />}
                  {!p.image && <p className="caption">Architecture sketch, not a screenshot.</p>}
                </div>
                <div className="project-text">
                  <h3>{p.title}</h3>
                  <p className="blurb">{p.blurb}</p>
                  <h4>What I built</h4>
                  <ul>{p.built.map(b => <li key={b}>{b}</li>)}</ul>
                  <p className="stack">{p.stack.join(' · ')}</p>
                  <div className="links">
                    <a className="link-arrow" href={p.href} target="_blank" rel="noopener noreferrer">Source on GitHub</a>
                    {p.demo && <a className="link-arrow" href={p.demo} target="_blank" rel="noopener noreferrer">Live demo</a>}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
