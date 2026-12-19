import { projects } from '../data/content.js';

export default function Work() {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <h2 className="section-title">Selected work</h2>
        <div className="projects">
          {projects.map(p => (
            <article className="project" key={p.title}>
              <div className="project-text">
                <h3>{p.title}</h3>
                <p className="blurb">{p.blurb}</p>
                <ul>{p.points.map(pt => <li key={pt}>{pt}</li>)}</ul>
                <p className="stack"><span>Built with</span> {p.stack}</p>
                <a className="link-arrow" href={p.href} target="_blank" rel="noopener noreferrer">View source on GitHub</a>
              </div>
              <div className="project-visual">
                {p.image
                  ? <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
                  : (
                    <ul className="spec" aria-label={`${p.title} at a glance`}>
                      {p.spec.map(x => <li key={x}>{x}</li>)}
                    </ul>
                  )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
