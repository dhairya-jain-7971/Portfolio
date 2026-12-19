import { useId, useState } from 'react';
import { projects } from '../data/content.js';

function Panel({ p }) {
  const uid = useId();
  const views = [{ id: 'spec', label: 'Spec sheet' }, ...(p.image ? [{ id: 'screen', label: 'Screenshot' }] : [])];
  const [view, setView] = useState(p.image ? 'screen' : 'spec');
  return (
    <div className="panel">
      <div className="panel-head mono">
        <span className="muted">{p.id === 'asha' ? 'asha-awaaz' : 'pay-pipeline'}</span>
        {views.length > 1 && (
          <div role="tablist" aria-label={`${p.title} panel view`} className="tabs">
            {views.map(v => (
              <button
                key={v.id} type="button" role="tab" id={`${uid}-t-${v.id}`}
                aria-selected={view === v.id} aria-controls={`${uid}-p-${v.id}`}
                className="tab" onClick={() => setView(v.id)}
              >{v.label}</button>
            ))}
          </div>
        )}
      </div>
      {view === 'spec' && (
        <ul className="spec mono" id={`${uid}-p-spec`} role={views.length > 1 ? 'tabpanel' : undefined} aria-labelledby={views.length > 1 ? `${uid}-t-spec` : undefined}>
          {p.spec.map((s, i) => <li key={s} className={i === 1 ? 'hl' : i === 3 ? 'dim' : ''}>{s}</li>)}
        </ul>
      )}
      {view === 'screen' && (
        <div className="shot" id={`${uid}-p-screen`} role="tabpanel" aria-labelledby={`${uid}-t-screen`}>
          <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
        </div>
      )}
    </div>
  );
}

export default function Work() {
  return (
    <section className="section" id="work" aria-labelledby="work-h">
      <h2 id="work-h" className="h-lg">Selected Work</h2>
      <div className="rows">
        {projects.map(p => (
          <article className="project" key={p.id}>
            <div className="project-text">
              <div className="stack-8">
                <h3 className="h-md">{p.title}</h3>
                <p className="t-lg prose">{p.blurb}</p>
              </div>
              <ul className="bullets muted prose">{p.built.map(b => <li key={b}>{b}</li>)}</ul>
              <p className="t-sm muted">Built with: <span className="fg">{p.stack}</span></p>
              <div className="links">
                <a className="link-arrow" href={p.href} target="_blank" rel="noopener noreferrer">View source on GitHub <span aria-hidden="true">→</span></a>
                {p.demo && <a className="link-arrow" href={p.demo} target="_blank" rel="noopener noreferrer">Live demo <span aria-hidden="true">→</span></a>}
              </div>
            </div>
            <Panel p={p} />
          </article>
        ))}
      </div>
    </section>
  );
}
