import { useId, useState } from 'react';
import { projects } from '../data/content.js';

const GhMark = () => (
  <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.5 7.5 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>
);

function RepoLink({ p }) {
  return (
    <a className="repo mono" href={p.href} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} source code on GitHub`}>
      <GhMark />
      <span>{p.href.replace('https://', '')}</span>
      <span aria-hidden="true" className="arr">→</span>
    </a>
  );
}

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
          <li className="repo-li"><RepoLink p={p} /></li>
        </ul>
      )}
      {view === 'screen' && (
        <div className="shot" id={`${uid}-p-screen`} role="tabpanel" aria-labelledby={`${uid}-t-screen`}>
          <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
          <RepoLink p={p} />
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
              {p.demo && <div className="links">
                <a className="link-arrow" href={p.demo} target="_blank" rel="noopener noreferrer">Live demo <span aria-hidden="true">→</span></a>
              </div>}
            </div>
            <Panel p={p} />
          </article>
        ))}
      </div>
    </section>
  );
}
